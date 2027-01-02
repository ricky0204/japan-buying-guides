"""毎週の点検：全ページ・写真・店のリンク・商品の有無を見る。--ping で検索エンジン（IndexNow：Bingなど）へ通知"""
import re,sys,time,json,urllib.request,urllib.error,urllib.parse,concurrent.futures as C,collections,os
B='https://ricky0204.github.io/japan-buying-guides/'; U='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/140 Safari/537.36'
def get(u):
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':U}),timeout=20); return r.status,r.read().decode('utf8','ignore')
    except urllib.error.HTTPError as e: return e.code,''
    except Exception as e: return 0,repr(e)[:80]
urls=re.findall(r'<loc>(.*?)</loc>',get(B+'sitemap.xml')[1]); bad=[]; warn=[]; shops=collections.defaultdict(dict); imgs=set()
with C.ThreadPoolExecutor(8) as ex:
    for u,(s,t) in zip(urls,ex.map(get,urls)):
        if s!=200: bad.append(f'ページ {s} {u}')
        for x in re.findall(r'class="go" rel="[^"]*" href="([^"]+)"',t): x=x.replace('&amp;','&'); shops[x.split('/')[2]][x]=u
        for x in re.findall(r'src="([^"]+\.jpg)"',t): imgs.add(urllib.parse.urljoin(u,x))
    for u,(s,_) in zip(sorted(imgs),ex.map(get,sorted(imgs))):
        if s!=200: bad.append(f'写真 {s} {u}')
    def shop(d):
        # 店に負荷をかけない：1店につき週12件まで順番に見て、断られたらその週はやめる
        o=[]; L=list(d); w=int(time.time()//604800)*12%len(L); L=(L[w:]+L[:w])[:12]
        for u in L:
            s,t=get(u)
            if s in(403,429,503): o.append(('w',f'店が自動確認を拒否 {s} {u}（残りは次回）')); break
            elif s!=200: o.append(('b',f'店のリンク {s} {u}'))
            elif re.search(r'There are no products listed|\b0 results found|No results found for',t): o.append(('b',f'商品が0件 {u}'))
            time.sleep(6)
        return o
    for o in ex.map(shop,shops.values()):
        for k,m in o: (bad if k=='b' else warn).append(m)
print(f'ページ{len(urls)} 写真{len(imgs)} 店のリンク{sum(map(len,shops.values()))} 問題{len(bad)} 保留{len(warn)}'); print('\n'.join(bad+warn))
if '--ping' in sys.argv:
    k=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'indexnow.key')).read().strip()
    d=json.dumps({'host':'ricky0204.github.io','key':k,'keyLocation':B+k+'.txt','urlList':urls}).encode()
    try: print('IndexNow',urllib.request.urlopen(urllib.request.Request('https://api.indexnow.org/indexnow',d,{'Content-Type':'application/json; charset=utf-8'}),timeout=20).status)
    except urllib.error.HTTPError as e: print('IndexNow',e.code,e.read()[:200])
sys.exit(bool(bad))
