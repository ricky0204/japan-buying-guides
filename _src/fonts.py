"""見出し用の書体（すべてOFL）をGoogle Fontsの公式配布から取り込む"""
import re,os,subprocess,concurrent.futures as C
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../font/')
F={'youngserif':('Young Serif','400'),'dmserif':('DM Serif Display','400'),'unbounded':('Unbounded','700'),'syne':('Syne','800'),'rubik':('Rubik','800'),'zilla':('Zilla Slab','700'),'spacegrotesk':('Space Grotesk','700'),'fraunces':('Fraunces','800'),'alfaslab':('Alfa Slab One','400'),'josefin':('Josefin Sans','700'),'caprasimo':('Caprasimo','400'),'familjen':('Familjen Grotesk','700'),'instrument':('Instrument Serif','400'),'bigshoulders':('Big Shoulders Display','800'),'gabarito':('Gabarito','800'),'bitter':('Bitter','800'),'lilita':('Lilita One','400'),'poppins':('Poppins','700'),'lora':('Lora','700')}
def c(u): return subprocess.run(['curl','-sL','-m','25','-A','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',u],capture_output=True).stdout
def g(kv):
    k,(n,w)=kv; css=c(f'https://fonts.googleapis.com/css2?family={n.replace(" ","+")}:wght@{w}&display=swap').decode()
    u=re.findall(r'/\* latin \*/.*?url\((https://[^)]+woff2)\)',css,re.S); d=c(u[0]) if u else b''
    if d[:4]==b'wOF2': open(O+k+'.woff2','wb').write(d)
    lic=c('https://raw.githubusercontent.com/google/fonts/main/ofl/'+n.lower().replace(' ','')+'/OFL.txt').decode('utf8','ignore')
    return k,n,len(d),lic.split('\n')[0][:160]
with C.ThreadPoolExecutor(6) as ex: R=list(ex.map(g,F.items()))
for r in R: print(*r)
t=open(O+'OFL.txt').read(); m='\n\nAlso included, each under the SIL Open Font License 1.1:\n'
open(O+'OFL.txt','w').write(t.split(m)[0]+m+'\n'.join(f'{n}: {l}' for _,n,_,l in R)+'\n')
