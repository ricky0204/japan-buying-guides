"""raw/ の写真を公開用に切り出す（できている分だけ）"""
from PIL import Image
import glob,os
D=os.path.dirname(os.path.abspath(__file__)); O=D+'/../img/'
n=0
for f in [x for x in glob.glob(D+'/raw/*__*.png') if not os.path.basename(x).startswith('fail')]:
    s,k=os.path.basename(f)[:-4].split('__')
    if os.path.exists(O+(s+'-h.jpg' if k=='h' else s+'-4.jpg')): continue
    im=Image.open(f).convert('RGB'); n+=1
    if k=='h': im.resize((1536,1024)).save(O+s+'-h.jpg',quality=80,optimize=True,progressive=True)
    else:
        im=im.resize((1536,1024))
        for i in range(4):
            x,y=i%2*768,i//2*512; im.crop((x+8,y+6,x+758,y+506)).resize((600,400),Image.LANCZOS).save(O+f'{s}-{i+1}.jpg',quality=80,optimize=True,progressive=True)
print('切り出し',n)
# 一覧用の小さい正方形（商品がある右側だけを使う）
m=0
for f in glob.glob(O+'*-h.jpg'):
    t=f[:-6]+'-t.jpg'
    if os.path.exists(t): continue
    im=Image.open(f).convert('RGB'); w,h=im.size; im.crop((w-h,0,w,h)).resize((560,560),Image.LANCZOS).save(t,quality=78,optimize=True,progressive=True); m+=1
print('一覧用',m)
