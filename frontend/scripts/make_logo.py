from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
F=TTFont('node_modules/@fontsource/bodoni-moda/files/bodoni-moda-latin-400-normal.woff2')
gs=F.getGlyphSet();cm=F.getBestCmap();U=F['head'].unitsPerEm
def path(ch,x,y,s):
    p=SVGPathPen(gs);gs[cm[ord(ch)]].draw(TransformPen(p,(s,0,0,-s,x,y)));return p.getCommands()
def bounds(ch):
    b=BoundsPen(gs);gs[cm[ord(ch)]].draw(b);return b.bounds
def word(t,track):
    x=0;out=''
    for c in t:
        g=cm[ord(c)]
        if c!=' ':out+=path(c,x,0,1)
        x+=gs[g].width+track
    return out,x-track
sb=bounds('S');pb=bounds('P');H=sb[3]-sb[1]
s=100/H
# S raised, P lowered, interlocked
S=path('S',-sb[0]*s,sb[3]*s,s)
sw=(sb[2]-sb[0])*s;px=sw*0.56
P=path('P',px-pb[0]*s,38+pb[3]*s,s)
w=px+(pb[2]-pb[0])*s;h=38+100
vb=f'{-(h-w)/2-6:.1f} -6 {h+12:.1f} {h+12:.1f}'
def svg(c,v=vb,d=S+P,extra=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{v}" fill="{c}"><path d="{d}"/>{extra}</svg>'
o='src/assets/logos/'
for n,c in [('sp-monogram','#C6A15B'),('sp-white','#FFFFFF'),('sp-gold','#C6A15B'),('sp-black','#080808')]:
    open(o+n+'.svg','w').write(svg(c))
open('public/favicon.svg','w').write(svg('#C6A15B').replace('<path d=','<path stroke="#C6A15B" stroke-width="4" d='))
open('public/logo.svg','w').write(svg('#C6A15B'))
d,wd=word('SURESH PALLIYAGURUGE',180)
cap=F['OS/2'].sCapHeight
for n,c in [('wordmark-white','#FFFFFF'),('wordmark-gold','#C6A15B'),('wordmark-black','#080808')]:
    open(o+n+'.svg','w').write(svg(c,f'0 {-cap*1.08:.0f} {wd:.0f} {cap*1.16:.0f}',d))
open('src/assets/logos/paths.ts','w').write(f'export const monogram={{viewBox:"{vb}",d:"{S+P}"}}\n')
