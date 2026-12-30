from PIL import Image
U='originals/';D='src/assets/images/'  # run from the project root; put source photos in originals/
def save(im,path,widths,q=84):
    for w in widths:
        r=im if im.width<=w else im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
        r.save(f'{D}{path}-{w}.webp',quality=q,method=6)
for src,dst in [('images_3_jpeg_eea79917_2K','portfolio/red-suit'),('images_2_jpeg_78aa590b_2K','portfolio/naabhi'),('images_jpeg_e4dffdfb_2K','achievements/sash'),('images_1_jpeg_93449f1b_2K','portfolio/newsprint'),('images_red_jpeg_d6051620_2K','portfolio/red-studio')]:
    save(Image.open(U+src+'.jpg').convert('RGB'),dst,[640,1280,2048])
from rembg import remove,new_session
cut=remove(Image.open(U+'images_red_jpeg_d6051620_2K.jpg').convert('RGB'),session=new_session('isnet-general-use'),post_process_mask=False)
save(cut,'hero/suresh-cutout',[800,1400,2048],88)
bg=Image.new('RGBA',cut.size,(200,16,46,255));bg.alpha_composite(cut);bg.convert('RGB').resize((1200,1200)).save('/tmp/comp.jpg')

# clear leftover backdrop enclosed between arm and torso
import numpy as np
from scipy import ndimage
orig=np.array(Image.open(U+'images_red_jpeg_d6051620_2K.jpg').convert('RGB')).astype(int)
a=np.array(cut.convert('RGBA'))
r,g,b=orig[...,0],orig[...,1],orig[...,2]
back=(g<22)&(b<28)&(r>50)&(r<150)
reg=np.zeros(back.shape,bool);reg[1450:2048,560:1000]=True
m=ndimage.binary_opening(back&reg,iterations=2); lb,n=ndimage.label(m); m=lb==(1+np.argmax(ndimage.sum(m,lb,range(1,n+1))))
al=ndimage.gaussian_filter(np.where(m,0,255).astype(float),1.2)
a[...,3]=np.minimum(a[...,3],al.astype('uint8'))
cut=Image.fromarray(a);save(cut,'hero/suresh-cutout',[800,1400,2048],88)
bg=Image.new('RGBA',cut.size,(200,16,46,255));bg.alpha_composite(cut);bg.convert('RGB').crop((300,1100,1400,2048)).save('/tmp/comp.jpg')
