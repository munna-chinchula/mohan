"""Create deduplicated WebP delivery assets without changing original artwork."""
from pathlib import Path
from PIL import Image, ImageOps
import hashlib, json

root=Path(__file__).resolve().parent.parent
output=root/'assets/shared/optimized'
output.mkdir(parents=True,exist_ok=True)
mapping={}; originals=0; optimized=0; seen={}
for folder in ('sections','case-studies'):
 for source in (root/folder).rglob('*'):
  if source.suffix.lower() not in ('.png','.jpg','.jpeg') or source.stat().st_size<12000:
   continue
  digest=hashlib.sha256(source.read_bytes()).hexdigest()[:20]
  name=digest+'.webp'
  dest=output/name
  if digest not in seen:
   if not dest.exists() or dest.stat().st_size == 0:
    with Image.open(source) as original:
     image=ImageOps.exif_transpose(original)
     image.thumbnail((1600,2400),Image.Resampling.LANCZOS)
     if image.mode not in ('RGB','RGBA'):image=image.convert('RGBA' if 'transparency' in image.info else 'RGB')
     image.save(dest,'WEBP',quality=86,method=4)
   seen[digest]=dest.stat().st_size
   originals+=source.stat().st_size;optimized+=dest.stat().st_size
   if len(seen)%20==0:print('Optimized '+str(len(seen))+' unique images',flush=True)
  with Image.open(source) as image:width,height=image.size
  if dest.stat().st_size<source.stat().st_size:
   mapping[source.relative_to(root).as_posix()]={'file':dest.relative_to(root).as_posix(),'width':width,'height':height}
(output/'manifest.json').write_text(json.dumps(mapping,indent=2)+'\n',encoding='utf8')
print(json.dumps({'uniqueImages':len(seen),'originalBytes':originals,'optimizedBytes':optimized,'references':len(mapping)}))
