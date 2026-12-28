import re
def rw(p,f):
    s=open(p,encoding='utf-8',newline='').read(); nl='\r\n' if '\r\n' in s else '\n'
    n=f(s.replace('\r\n','\n')); assert n!=s.replace('\r\n','\n'),p
    open(p,'w',encoding='utf-8',newline='').write(n.replace('\n',nl))
from PIL import Image
def img(name,cls,extra=''):
    w,h=Image.open(f'assets/images/truck/{name}.webp').size
    return f'<img class="{cls}" src="assets/images/truck/{name}.webp" width="{w}" height="{h}" alt="{extra}">',w,h
packs=['thumsup','sprite','limca','thumsup','combo']
labels={'thumsup':'Thums Up pack','sprite':'Sprite pack','limca':'Limca pack','combo':'Mixed crates of DBPL beverages'}
pk=[]
for n in packs:
    tag,w,h=img(n,'truck-pack',labels[n])
    pk.append('            '+tag.replace('class="truck-pack"',f'class="truck-pack" style="--w: {w}; --h: {h}"'))
section=f'''    <!-- Truck Loading Section -->
    <section id="delivery" class="truck-loading">
      <header class="mx-auto max-w-5xl px-4 text-center space-y-4">
        <h2
          class="font-heading bg-gradient-to-b from-gray-500 to-primary bg-clip-text text-4xl font-semibold uppercase text-transparent sm:text-5xl lg:text-6xl">
          On The Move
        </h2>
        <h3 class="text-lg font-bold uppercase text-slate-900 sm:text-xl">Loaded with refreshment</h3>
        <p class="text-xl font-light">From our plant to your neighbourhood, every DBPL delivery carries the brands you love.</p>
      </header>

      <div class="truck-stage">
        <div class="truck-rig">
          {img('conveyor','truck-conveyor')[0].replace('alt=""','alt="" aria-hidden="true"')}
          <!-- Mask: packs vanish when they cross the rear edge of the truck -->
          <div class="truck-load-zone">
{chr(10).join(pk)}
          </div>
          {img('truck','truck-vehicle','Coca-Cola delivery truck')[0]}
        </div>
      </div>
    </section>
    <!-- // Truck Loading Section -->
'''
def html(s):
    s,n=re.subn(r'    <!-- Timeline -->.*?<!-- // Timeline -->\n',lambda m:section,s,count=1,flags=re.S); assert n==1
    old='  <script src="assets/js/main.js" defer></script>\n'; assert old in s
    return s.replace(old,old+'''  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js" defer></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js" defer></script>
  <script src="assets/js/truck-loading.js" defer></script>
''')
rw('index.html',html)
css='''
/* ---------- Truck loading section (scroll animation) ---------- */
.truck-loading {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 100vh;
    height: 100svh;
    padding-top: 3rem;
    background: #fff;
}

.truck-stage {
    position: relative;
    flex: 1;
    min-height: 0;
    container-type: size;
}

/* --u is one pixel of the 1920px artwork, scaled to fit the stage */
.truck-rig {
    --u: min(calc(100cqw / 1920), calc(100cqh / 640));
    position: absolute;
    top: 50%;
    left: 50%;
    width: calc(1219 * var(--u));
    height: calc(584 * var(--u));
    translate: -50% -50%;
}

.truck-rig img {
    position: absolute;
    display: block;
    max-width: none;
}

.truck-vehicle {
    z-index: 3;
    bottom: 0;
    left: 0;
    width: 100%;
    will-change: transform;
}

.truck-conveyor {
    z-index: 1;
    top: calc(423 * var(--u));
    left: 100%;
    width: calc(2526 * var(--u));
    height: calc(149 * var(--u));
    will-change: transform;
}

.truck-load-zone {
    position: absolute;
    z-index: 2;
    overflow: hidden;
    top: 0;
    bottom: 0;
    left: 100%;
    width: 100vw;
}

.truck-pack {
    bottom: calc(149 * var(--u));
    left: 0;
    width: calc(var(--w) * var(--u));
    height: calc(var(--h) * var(--u));
    will-change: transform;
}

@media (max-width: 767px) {
    .truck-loading {
        padding-top: 2rem;
    }

    .truck-rig {
        --u: min(calc(62cqw / 1219), calc(100cqh / 640));
    }
}
'''
rw('assets/css/styles.css',lambda s:s.rstrip('\n')+'\n'+css)
