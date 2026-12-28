from PIL import Image, ImageChops
def frame(i):
    f=Image.new('RGBA',(1920,768),'white'); f.alpha_composite(Image.open(f'assets/images/screen/Slide 16_9 - {i}.png').convert('RGBA')); return f.convert('RGB')
def bbox(im,region):
    c=im.crop(region); d=ImageChops.difference(c,Image.new('RGB',c.size,'white')).convert('L').point(lambda v:255 if v>8 else 0)
    b=d.getbbox(); return (b[0]+region[0],b[1]+region[1],b[2]+region[0],b[3]+region[1])
def save(i,name,region):
    im=frame(i); b=bbox(im,region); im.crop(b).save(f'assets/images/truck/{name}.webp',lossless=True); print(name,i,b,b[2]-b[0],b[3]-b[1])
save(8,'truck',(0,0,1455,768))
save(15,'thumsup',(1450,250,1920,568))
save(19,'sprite',(1450,250,1800,568))
save(21,'limca',(1450,250,1780,568))
save(25,'combo',(1450,250,1920,568))
save(13,'conveyor',(1442,560,1920,768))

save(17,'thumsup',(1450,250,1800,568))
c=Image.open('assets/images/truck/conveyor.webp').convert('RGB')
head,tile=c.crop((0,0,222,149)),c.crop((222,0,350,149))
out=Image.new('RGB',(222+128*18,149),'white'); out.paste(head,(0,0))
for k in range(18): out.paste(tile,(222+128*k,0))
out.save('assets/images/truck/conveyor.webp',lossless=True); print('conveyor',out.size)
