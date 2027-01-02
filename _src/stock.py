"""紹介中の商品を確かめ直す：売り切れは外し、価格を更新する。stock.py <shop.json> [もう1つ…]
店に負担をかけないよう1件ずつ間隔を空け、断られた店はその回の確認をやめる（前の内容と日付を残す）。"""
import datetime
import json
import re
import sys
import time
import urllib.error
import urllib.request

UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/140 Safari/537.36'


def get(u):
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA, 'Accept-Language': 'en-US'}), timeout=25)
        return r.status, r.read().decode('utf8', 'ignore')
    except urllib.error.HTTPError as e:
        return e.code, ''
    except Exception:
        return 0, ''


_P = []


def page():
    if not _P:
        from playwright.sync_api import sync_playwright
        _P.append(sync_playwright().start())
        _P.append(_P[0].chromium.launch(channel='chrome'))
        g = _P[1].new_context(locale='en-US').new_page()
        g.route('**/*', lambda q: q.abort() if q.request.resource_type in ('image', 'media', 'font', 'stylesheet', 'script') else q.continue_())
        _P.append(g)
    return _P[2]


def look(u):
    """(状態, 注文できるか, ドル価格)"""
    if 'thebecos.com' in u:  # 機械的な読み取りは断られるので、画面を出さないブラウザで見る
        try:
            r = page().goto(u + '&country=US', wait_until='domcontentloaded', timeout=30000)
            if r.status != 200:
                return r.status, None, None
            t = page().content()
        except Exception:
            return 0, None, None
        m = re.search(r'og:price:amount" content="([\d.,]+)', t)
        usd = 'og:price:currency" content="USD' in t
        av = re.search(r'schema\.org/(InStock|OutOfStock|BackOrder|PreOrder|SoldOut)', t)
        return 200, (av[1] in ('InStock', 'BackOrder', 'PreOrder') if av else None), (m[1] if m and usd else None)
    s, t = get(u)
    if s != 200:
        return s, None, None
    m = re.search(r'product:price:amount" content="([\d.,]+)', t)
    return s, bool(re.search(r'id="form-action-addToCart"(?![^>]*disabled)', t)), m and m[1]


def main():
    stop = set()
    seen = {}
    for f in sys.argv[1:]:
        d = json.load(open(f))
        items = [x for v in (d.get('p') or d['s']).values() for x in (v if isinstance(v, list) else v['p'])]
        miss = ok = out = 0
        for x in items:
            h = x['u'].split('/')[2]
            if x['u'] not in seen and h not in stop:
                seen[x['u']] = look(x['u'])
                time.sleep(4 if 'becos' in h else 1.5)
                if seen[x['u']][0] in (0, 403, 429, 503):
                    stop.add(h)
                    print('店が確認を拒否：', h, seen[x['u']][0])
            s, av, pr = seen.get(x['u'], (0, None, None))
            if s in (404, 410) or (s == 200 and av is False):
                x['out'] = 1
                out += 1
                print('注文できない：', x['n'], x['u'])
            elif s == 200 and av and pr:
                x.pop('out', None)
                x['c'] = pr
                ok += 1
            else:
                miss += 1
        if not miss:  # 全部確かめられた時だけ「確認した日」を進める
            d['date'] = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()
        json.dump(d, open(f, 'w'), ensure_ascii=False, indent=1)
        print(f, '注文できる', ok, '外した', out, '未確認', miss)


main()
if _P:
    _P[1].close()
    _P[0].stop()
