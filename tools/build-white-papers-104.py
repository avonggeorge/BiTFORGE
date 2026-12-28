"""Regenerate the static publications and their cover previews from the shared JSON."""
from pathlib import Path
import json
from io import BytesIO
from xml.sax.saxutils import escape
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader
from PIL import Image, ImageOps
import fitz

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"public/resources/white-papers"
OUT.mkdir(parents=True,exist_ok=True)
PAPERS=json.loads((ROOT/"src/experiences/resources/whitepapers/papers.json").read_text())
W,H=A4
M=53
WIDTH=W-2*M
FONT_PATH=Path("/usr/share/fonts/truetype/dejavu")
pdfmetrics.registerFont(TTFont("ForgeSans",str(FONT_PATH/"DejaVuSans.ttf")))
pdfmetrics.registerFont(TTFont("ForgeBold",str(FONT_PATH/"DejaVuSans-Bold.ttf")))
def color(v):return HexColor(v)
def rect(c,x,y,w,h,fill):
    c.setFillColor(color(fill));c.rect(x,y,w,h,stroke=0,fill=1)
def text(c,s,x,y,size=10,fill="#142135",font="ForgeSans"):
    c.setFillColor(color(fill));c.setFont(font,size);c.drawString(x,y,s)
def paragraph(c,s,x,top,width,size,leading,fill="#142135",font="ForgeSans"):
    sty=ParagraphStyle("p",fontName=font,fontSize=size,leading=leading,textColor=color(fill),splitLongWords=False)
    p=Paragraph(escape(s),sty)
    _,h=p.wrap(width,H)
    p.drawOn(c,x,top-h)
    return top-h
def line(c,x1,y,x2,stroke):
    c.setStrokeColor(color(stroke));c.setLineWidth(.7);c.line(x1,y,x2,y)
def footer(c,p,page,dark=False):
    shade="#b1c4dd" if dark else "#50637a"
    line(c,M,49,W-M,"#405472" if dark else "#b3c0d0")
    text(c,"BiTFORGE / Technology perspectives",M,31,9,shade)
    c.setFont("ForgeSans",9);c.setFillColor(color(shade));c.drawRightString(W-M,31,f"{page:02d} / 04")
def make(p):
    file=OUT/(p["slug"]+".pdf")
    c=canvas.Canvas(str(file),pagesize=A4,pageCompression=1,invariant=1)
    c.setTitle(p["title"]);c.setAuthor("BiTFORGE");c.setSubject("Conceptual technology white paper: 2036 design horizon")
    # Cover
    rect(c,0,0,W,H,"#0b1423")
    rect(c,0,H-4,W,4,p["color"])
    text(c,"BiTFORGE",M,H-50,19,"#e6f1ff","ForgeBold")
    text(c,"WHITE PAPER / 2036 DESIGN HORIZON",M,H-83,10,p["color"],"ForgeBold")
    y=paragraph(c,p["title"],M,H-111,WIDTH,32,38,"#f3f7ff","ForgeBold")
    y=paragraph(c,p["subtitle"],M,y-15,WIDTH,13,19,"#c4d3e8")
    y-=25
    # Preserve the original art; a cropped presentation is embedded in the PDF.
    with Image.open(ROOT/"public"/p["art"].lstrip("/")) as src:
        im=ImageOps.fit(src.convert("RGB"),(1200,570),method=Image.Resampling.LANCZOS)
        buffer=BytesIO();im.save(buffer,format="JPEG",quality=87,optimize=True);buffer.seek(0)
        c.drawImage(ImageReader(buffer),M,y-233,width=WIDTH,height=233)
    y-=258
    text(c,"EXECUTIVE SUMMARY",M,y,10,p["color"],"ForgeBold")
    y=paragraph(c,p["abstract"],M,y-13,WIDTH,11,17,"#e2e9f5")
    y-=16
    y=paragraph(c,p["thesis"],M,y,WIDTH,13,19,p["color"],"ForgeBold")
    y=paragraph(c,"Conceptual design perspective. Not peer-reviewed research, a verified project outcome or a prediction. Artwork is illustrative.",M,y-14,WIDTH,9,13,"#a8bad3")
    assert y>65,(p["slug"],"cover overflow",y)
    footer(c,p,1,True);c.showPage()
    for number,s in enumerate(p["sections"],2):
        rect(c,0,0,W,H,"#f4f7fb")
        rect(c,0,H-7,W,7,"#233751")
        text(c,"BiTFORGE",M,H-49,15,"#203750","ForgeBold")
        text(c,p["topic"].upper()+" / CONCEPTUAL DESIGN",M,H-75,9,"#536781","ForgeBold")
        y=paragraph(c,s["heading"].split(" / ",1)[-1],M,H-99,WIDTH,25,30,"#101e32","ForgeBold")
        y-=16
        line(c,M,y,W-M,"#b3c0d0");y-=20
        for body in s["paragraphs"]:
            y=paragraph(c,body,M,y,WIDTH,11.25,18.2,"#24344a")-18
        sty=ParagraphStyle("callout",fontName="ForgeBold",fontSize=10.7,leading=16,textColor=color("#142135"),splitLongWords=False)
        block=Paragraph(escape(s["callout"]),sty);_,bh=block.wrap(WIDTH-32,H)
        y-=5
        rect(c,M,y-bh-26,WIDTH,bh+26,"#e3eaf4")
        rect(c,M,y-bh-26,3,bh+26,p["color"])
        block.drawOn(c,M+16,y-bh-13)
        y-=bh+26
        assert y>65,(p["slug"],number,"section overflow",y)
        footer(c,p,number);c.showPage()
    c.save()
    with fitz.open(file) as doc:
        assert len(doc)==4
        pix=doc[0].get_pixmap(matrix=fitz.Matrix(1.35,1.35),alpha=False)
        Image.frombytes("RGB",[pix.width,pix.height],pix.samples).save(OUT/(p["slug"]+"-cover.webp"),quality=86)
        for pg in doc:
            assert pg.get_text().strip()
    print(file.name, file.stat().st_size, "bytes; 4 pages")
for p in PAPERS:make(p)
