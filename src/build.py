import os,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from pathlib import Path as P
import base64,re
def get(path):return P(path).read_text()
def base(path):return base64.b64encode(P(path).read_bytes()).decode()
three,ex=get("assets/three.module.min.js").rsplit("export{",1)
exp=','.join(':'.join(re.split(r' as ',s)[::-1]) for s in ex.strip().rstrip('};').split(','))
out=get('template').replace('@@font',base('assets/nunito.ttf')).replace('@@bg',base('assets/kitchen.webp')).replace('@@three','const T=(()=>{'+three+';return {'+exp+'}})();').replace('@@license',get("assets/Three-LICENSE.txt")+'\n'+get('assets/Nunito-LICENSE.txt')).replace('@@code','\n'.join(get(x+'.js') for x in ['shared','state','model','raster','gpu','parallel','head','hair','wear','motion','stage','app'])).replace('@@css',get('new.css'))
P('../index.html').write_text(out)
if '--worker' in sys.argv:
    P('../worker.mjs').write_text(get('shared.js')+'\n'+get('api.js'))

