"""Extract deterministic extrusion outlines from the existing transparent brand PNG.

Development-only: python3 -m pip install Pillow
Run from the repository root: python3 tools/generate-forging-contours.py
No image is modified. The output is compact, vector contour data.
"""
from collections import defaultdict
from pathlib import Path
import json
import math
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public/brand/forge-symbol.png"
OUTPUT = ROOT / "src/three/studio/forgeContours.json"
image = Image.open(SOURCE).convert("RGBA")
W, H = image.size
mask = {(x, y) for y in range(H) for x in range(W) if image.getpixel((x, y))[3] >= 128}


def components(pixels):
    remaining = set(pixels)
    result = []
    while remaining:
        seed = min(remaining)
        remaining.remove(seed)
        todo = [seed]
        for x, y in todo:
            for n in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                if n in remaining:
                    remaining.remove(n)
                    todo.append(n)
        result.append(set(todo))
    return sorted(result, key=lambda c: (-len(c), min(c)))


def area(points):
    return sum(x*y2-x2*y for (x,y),(x2,y2) in zip(points,points[1:]+points[:1]))/2


def simplify(points, epsilon=.75):
    def dist(p, a, b):
        dx,dy=b[0]-a[0],b[1]-a[1]
        t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy))) if a!=b else 0
        return math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
    def rdp(path):
        if len(path)<=2:return path
        ds=[dist(p,path[0],path[-1]) for p in path[1:-1]]
        i=max(range(len(ds)),key=ds.__getitem__)+1
        if ds[i-1]<=epsilon:return [path[0],path[-1]]
        return rdp(path[:i+1])[:-1]+rdp(path[i:])
    start=min(range(len(points)),key=points.__getitem__)
    points=points[start:]+points[:start]
    opposite=max(range(1,len(points)),key=lambda i:math.dist(points[i],points[0]))
    return rdp(points[:opposite+1])[:-1]+rdp(points[opposite:]+[points[0]])[:-1]


def loops(pixels, epsilon=.75):
    # Clockwise directed edges in image coordinates; interior on the right.
    exits=defaultdict(set)
    for x,y in pixels:
        for n,a,b in [((x,y-1),(x,y),(x+1,y)),
                      ((x+1,y),(x+1,y),(x+1,y+1)),
                      ((x,y+1),(x+1,y+1),(x,y+1)),
                      ((x-1,y),(x,y+1),(x,y))]:
            if n not in pixels:exits[a].add(b)
    rings=[]
    directions=[(1,0),(0,1),(-1,0),(0,-1)]
    while exits:
        start=min(exits); cur=start; path=[]; prior=None
        while True:
            path.append(cur)
            options=exits[cur]
            if prior is None:nxt=min(options)
            else:
                direction=directions.index((cur[0]-prior[0],cur[1]-prior[1]))
                # At a touching corner, keep the interior on the right.
                nxt=min(options,key=lambda p: [1,0,3,2].index((directions.index((p[0]-cur[0],p[1]-cur[1]))-direction)%4))
            options.remove(nxt)
            if not options:del exits[cur]
            if nxt==start:break
            prior,cur=cur,nxt
        if len(path)>=4:
            reduced=simplify(path, epsilon)
            if len(reduced)>=3 and abs(area(reduced))>=1:rings.append(reduced)
    return sorted(rings,key=lambda r:-abs(area(r)))


groups=components(mask)
ribbon=groups[0]
# Angled cutting planes create separate mechanical sections, without changing
# the mark's external silhouette. Circuit branches and nodes stay intact.
cuts=[35,57,79,102,126]
bands=defaultdict(set)
for x,y in ribbon:
    key=sum(y+.16*x>=cut for cut in cuts)
    bands[key].add((x,y))
pieces=[]
for band,pixels in sorted(bands.items()):
    for component in components(pixels):
        if len(component)>=4:pieces.append(("ribbon", band, component))
for i,component in enumerate(groups[1:]):
    if len(component)>=4:pieces.append(("circuit", i, component))

out=[]
for kind,band,pixels in pieces:
    rings=loops(pixels)
    if not rings:continue
    # The primary contour is outer; any additional negative loops are holes.
    if area(rings[0])<0:raise ValueError("Unexpected contour winding")
    cx=sum(x+.5 for x,y in pixels)/len(pixels)
    cy=sum(y+.5 for x,y in pixels)/len(pixels)
    out.append({"kind":kind,"band":band,"center":[round(cx,3),round(cy,3)],
                "rings":rings,"pixels":len(pixels)})
# The finished mark is triangulated independently from the uncut source
# components. It has no internal ribbon cut planes or overlapping seam faces.
whole=[]
for i,component in enumerate(groups):
    if len(component)<4:continue
    rings=loops(component,1.35 if i==0 else .95)
    if not rings:continue
    cx=sum(x+.5 for x,y in component)/len(component)
    cy=sum(y+.5 for x,y in component)/len(component)
    whole.append({"kind":"ribbon" if i==0 else "circuit","band":i,
                  "center":[round(cx,3),round(cy,3)],"rings":rings,"pixels":len(component)})
OUTPUT.write_text(json.dumps({"width":W,"height":H,"pieces":out,"whole":whole},separators=(",",":"))+"\n")
print(f"{len(whole)} continuous components; {len(out)} segments; {sum(s['pixels'] for s in out)}/{len(mask)} opaque pixels represented")
for i,p in enumerate(out): print(i,p['kind'],p['band'],p['pixels'],len(p['rings']),len(p['rings'][0]),p['center'])
