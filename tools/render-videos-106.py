"""Render original, silent motion explainers using existing BiTFORGE concept art.
Run from project root with Python/Pillow and ffmpeg (only required for re-rendering)."""
from PIL import Image,ImageDraw,ImageFont,ImageOps
import json,math,subprocess,os
from pathlib import Path
from functools import lru_cache
W,H,FPS=960,540,24
root=Path(__file__).resolve().parents[1]
films=json.loads((root/'src/experiences/resources/videos/films.json').read_text())
dest=root/'public/resources/videos';dest.mkdir(exist_ok=True)
fontroot=Path(os.environ.get('BF_FONT_DIR','/usr/share/fonts/truetype/artifacts/inter'))
@lru_cache(None)
def font(n,bold=False):return ImageFont.truetype(str(fontroot/('Inter_700Bold.ttf' if bold else 'Inter_400Regular.ttf')),n)
def color(hex):return tuple(bytes.fromhex(hex.strip('#')))
def lerp(a,b,t):return tuple(round(x+(y-x)*t) for x,y in zip(a,b))
def txt(d,xy,s,n,c=(239,244,255),b=False,anchor=None):d.text(xy,s,font=font(n,b),fill=c,anchor=anchor)
def background(f):
    # Fixed cinematic grade; no external assets or video.
    art=ImageOps.fit(Image.open(root/'public'/f['image'].lstrip('/')).convert('RGB'),(650,H))
    im=Image.new('RGB',(W,H),(8,12,23));im.paste(art,(310,0))
    mask=Image.new('L',(W,H));mask.putdata([int(max(.34,1-((x-290)/440)) * 255) if x>=290 else 255 for y in range(H) for x in range(W)])
    return Image.composite(Image.new('RGB',(W,H),(8,12,23)),im,mask)
def node(d,x,y,name,accent,active,typ):
    edge=accent if active else (66,83,110)
    d.rounded_rectangle((x-47,y-32,x+47,y+32),radius=9,fill=(13,22,38),outline=edge,width=2)
    y-=9
    if typ==0:
        d.rounded_rectangle((x-14,y-14,x+14,y+12),3,outline=edge,width=2)
        d.line((x-8,y-5,x+7,y-5),fill=edge,width=2);d.line((x-8,y+2,x+7,y+2),fill=edge,width=2)
    elif typ==1:
        d.ellipse((x-13,y-13,x+13,y+13),outline=edge,width=2);d.line((x-6,y,x-1,y+6,x+8,y-6),fill=edge,width=2)
    elif typ==2:
        d.polygon([(x,y-15),(x+15,y),(x,y+15),(x-15,y)],outline=edge,width=2);d.ellipse((x-3,y-3,x+3,y+3),fill=edge)
    else:
        d.arc((x-14,y-16,x+14,y+12),200,340,fill=edge,width=2);d.ellipse((x-4,y-10,x+4,y-2),outline=edge,width=2);d.line((x-11,y+9,x+11,y+9),fill=edge,width=2)
    txt(d,(x,y+26),name,14,(237,244,253) if active else (170,183,205),active,'mt')
def frame(f,bg,t):
    im=bg.copy();d=ImageDraw.Draw(im);a=color(f['color']);j=min(3,int(t//6));u=(t-j*6)/6;ch=f['chapters'][j]
    # Title plate + progress; stable readable typography on a dark field.
    txt(d,(39,32),'BiTFORGE',22,(230,240,255),True);txt(d,(W-40,38),'DIGITAL THEATRE  /  '+f['topic'].upper(),13,a,True,'ra')
    d.line((40,70,W-40,70),fill=(75,88,115),width=1)
    txt(d,(40,103),f'SCENE 0{j+1} / 04',15,a,True)
    words=ch['title'].split();lines=[];row=''
    for word in words:
        test=(row+' '+word).strip()
        if d.textlength(test,font=font(39,True))>400 and row:lines.append(row);row=word
        else:row=test
    lines.append(row)
    for k,line in enumerate(lines):txt(d,(40,144+k*48),line,39,(244,248,255),True)
    y=154+len(lines)*48+15
    for k,line in enumerate(ch['lines']):txt(d,(40,y+k*31),line,23,(189,204,226))
    # Four-node diagram, with explicit directional flow and sequential focus.
    coords=[(560,188),(795,188),(795,369),(560,369)]
    d.rounded_rectangle((490,111,880,451),radius=14,fill=(10,17,31),outline=(66,85,113),width=1)
    for k in range(3):
        x,y1=coords[k];xx,yy=coords[k+1]
        dx,dy=xx-x,yy-y1;length=math.hypot(dx,dy);sx=x+dx/length*49;sy=y1+dy/length*39;ex=xx-dx/length*54;ey=yy-dy/length*42
        col=a if k<j else (59,75,100)
        d.line((sx,sy,ex,ey),fill=col,width=2)
        ux,uy=dx/length,dy/length
        d.polygon([(ex,ey),(ex-9*ux+5*uy,ey-9*uy-5*ux),(ex-9*ux-5*uy,ey-9*uy+5*ux)],fill=col)
        if k==min(j,2):
            for n in range(3):
                p=(u*2+n/3)%1;px=sx+(ex-sx)*p;py=sy+(ey-sy)*p
                d.ellipse((px-3,py-3,px+3,py+3),fill=a)
    for k,((x,y1),label) in enumerate(zip(coords,ch['nodes'])):node(d,x,y1,label,a,k==j,k)
    txt(d,(40,456),'CONCEPTUAL EXPLAINER  •  NOT A LIVE SYSTEM',12,(165,177,199),True)
    for k in range(4):
        x=40+k*222;d.rounded_rectangle((x,498,x+211,502),2,fill=(62,75,99))
        progress=max(0,min(1,(t-k*6)/6))
        if progress>0:d.rounded_rectangle((x,498,x+211*progress,502),2,fill=a)
    txt(d,(40,514),f['title'],13,(202,215,234));txt(d,(920,514),f'00:{int(t):02d} / 00:24',13,(202,215,234),anchor='ra')
    return im
for f in films:
    bg=background(f);name=f['slug']
    # Poster uses the existing art, with a deliberately clean cinematic crop.
    poster=ImageOps.fit(Image.open(root/'public'/f['image'].lstrip('/')).convert('RGB'),(W,H));poster.save(dest/(name+'.webp'),quality=88)
    cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','medium','-crf','21','-pix_fmt','yuv420p','-threads','2','-movflags','+faststart',str(dest/(name+'.mp4'))]
    proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    try:
        for i in range(FPS*f['duration']):proc.stdin.write(frame(f,bg,i/FPS).tobytes())
        proc.stdin.close()
        if proc.wait():raise RuntimeError(name+' encoding failed')
    finally:
        if proc.poll() is None:proc.kill()
    print(name,flush=True)
