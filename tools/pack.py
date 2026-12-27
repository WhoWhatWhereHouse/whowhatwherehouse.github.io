"""Build a static release for the Wherehouse site. Run from the site root with Python 3."""
from pathlib import Path
import re,zipfile,sys
root=Path.cwd()
dest=Path(sys.argv[1]).resolve()
dest.mkdir(exist_ok=True,parents=True)
files={}
def collect(name,ext):
 parts=[]
 for src in name.split():
  s=Path(src+'.'+ext).read_text()
  if ext=='css':
   s=s.replace('url(media/','url(../media/').replace('url(quick/','url(')
  parts.append('/* '+src+' */\n'+s)
 return ('\n;\n' if ext=='js' else '\n').join(parts).encode()
files['quick/site.css']=collect('hub prints poster imaginatorium experience','css')
files['quick/site.js']=collect('hub prints imaginatorium experience','js')
for asset in ['swag.css','swag.js','party-bubbles.webp','party-max.webp','robots.txt','sitemap.xml','wherehouse-share.jpg']:
 files[asset]=Path(asset).read_bytes()
for folder in ['media','quick']:
 for p in Path(folder).iterdir():
  if p.is_file() and p.suffix in ('.jpg','.png','.woff2','.txt','.svg','.webp','.mp4'):
   files[str(p)]=p.read_bytes()
for f in ['index','what','where','who']:
 p=Path(f+'.html')
 text=p.read_text().replace('whowhatwherehouse.github.io','whowhatwherehouse.com')
 text=re.sub(r'<link rel="stylesheet".*?(?=<link rel="stylesheet" href="swag\.css|</head>)','<link rel="stylesheet" href="quick/site.css?v=snowpups">\n<script defer src="quick/site.js?v=nav1"></script>\n',text,count=1,flags=re.S)
 files[str(p)]=text.encode()
 for ref in re.findall('(?:src|href|poster|data-src|data-poster|data-full)="((?:media|quick)/[^"?]+)',text):
  assert ref in files,ref
for k,v in files.items():
 p=dest/k
 p.parent.mkdir(exist_ok=True,parents=True)
 p.write_bytes(v)
for mode in ('full','update'):
 with zipfile.ZipFile(dest.parent/('Wherehouse-'+mode+'.zip'),'w') as z:
  for k in sorted(files):
   if mode=='update' and k.startswith('media/'):continue
   info=zipfile.ZipInfo.from_file(dest/k,k)
   info.external_attr=0o100644<<16
   z.writestr(info,files[k],compress_type=zipfile.ZIP_DEFLATED,compresslevel=3)
