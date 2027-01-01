"""ChatGPTの画面で画像を作る。gen.py 依頼.json 保存先  （依頼.json = {名前: 依頼文}）"""
import sys,os,json,time,base64,re
sys.path[:0]=[os.path.expanduser('~/chokudori-x/video/manga')]
import gpt
from playwright.sync_api import sync_playwright
J=json.load(open(sys.argv[1])); O=sys.argv[2]; os.makedirs(O,exist_ok=True)
todo=[k for k in J if not os.path.exists(f'{O}/{k}.png')]; tries={}; run={}; hold=0
with sync_playwright() as p:
    b,ctx=gpt.gptimg.open_browser(p)
    try:
        while todo or run:
            if todo and len(run)<2 and time.time()>hold:
                k=todo.pop(0); tries[k]=tries.get(k,0)+1; pg=ctx.new_page(); run[k]=dict(pg=pg,ok=0,t=time.time())
                try:
                    pg.goto('https://chatgpt.com/',wait_until='domcontentloaded'); run[k]['base']=gpt.count(pg); gpt.send(pg,J[k]); run[k]['t']=time.time()
                except Exception as e:
                    print(k,'NG',repr(e)[:160],flush=True); pg.close(); del run[k]; tries[k]<2 and todo.append(k)
                continue
            time.sleep(2)
            for k,r in list(run.items()):
                pg=r['pg']
                try:
                    r['ok']=r['ok']+1 if gpt.count(pg)>r['base'] else 0
                    if r['ok'] and (not gpt.busy(pg) or r['ok']>10):
                        time.sleep(1.5)
                        d=pg.evaluate("()=>{const a=%s,i=a[a.length-1],c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);return c.toDataURL('image/png')}"%gpt.JS)
                        open(f'{O}/{k}.png','wb').write(base64.b64decode(d.split(',',1)[1])); print(k,'OK',round(time.time()-r['t']),flush=True); pg.close(); del run[k]
                    elif time.time()-r['t']>12 and (m:=re.search(r'wait (\d+) (minute|hour)',pg.inner_text('main'))) or 'rate limit' in pg.inner_text('main'):
                        mi=(int(m[1])*(60 if m[2]=='hour' else 1) if m else 15)+1; hold=max(hold,time.time()+mi*60); print(time.strftime('%H:%M'),k,'上限',mi,'分待つ',flush=True); pg.close(); del run[k]; todo.insert(0,k); tries[k]=0
                    elif time.time()-r['t']>240: raise RuntimeError('時間切れ')
                except Exception as e:
                    print(k,'NG',repr(e)[:160],flush=True)
                    try: pg.screenshot(path=os.path.expanduser(f'~/Library/Logs/japan-guides-fail.png'))
                    except Exception: pass
                    pg.close(); del run[k]; tries[k]<2 and todo.append(k)
    finally: b.close(); print('終了',flush=True)
