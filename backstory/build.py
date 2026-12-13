import base64,pathlib
# dl/ = unpacked `npm pack @fontsource/big-shoulders-display @fontsource/instrument-sans`
B=pathlib.Path('src');F=pathlib.Path('dl')
def f64(p):return base64.b64encode(p.read_bytes()).decode()
fonts=''
for fam,path,w in [('Big Shoulders Display',F/'fontsource-big-shoulders-display-5.3.1/package/files/big-shoulders-display-latin-900-normal.woff2',900),
  ('Instrument Sans',F/'fontsource-instrument-sans-5.3.1/package/files/instrument-sans-latin-400-normal.woff2',400),
  ('Instrument Sans',F/'fontsource-instrument-sans-5.3.1/package/files/instrument-sans-latin-500-normal.woff2',500),
  ('Instrument Sans',F/'fontsource-instrument-sans-5.3.1/package/files/instrument-sans-latin-600-normal.woff2',600)]:
  fonts+=f'@font-face{{font-family:"{fam}";font-weight:{w};font-style:normal;font-display:swap;src:url(data:font/woff2;base64,{f64(path)}) format("woff2")}}\n'
land=(B/'land.b64').read_text().strip()
V='0.170.0'
html=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Backstory</title>
<meta name="claude:search" content="Backstory: upload a photo of an object and get a 3D film tracing it back to its raw materials, mines, forests, factories and ships.">
<style>{fonts}{(B/'style.css').read_text()}</style>
<script type="importmap">{{"imports":{{"three":"https://cdn.jsdelivr.net/npm/three@{V}/build/three.module.min.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@{V}/examples/jsm/"}}}}</script>
</head><body>
{(B/'body.html').read_text()}
<script type="module">
import * as THREE from 'three';
import {{RoomEnvironment}} from 'three/addons/environments/RoomEnvironment.js';
import {{RoundedBoxGeometry}} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {{MeshSurfaceSampler}} from 'three/addons/math/MeshSurfaceSampler.js';
const LAND_B64="{land}";
{(B/'data.js').read_text()}
{(B/'film.js').read_text()}
{(B/'sound.js').read_text()}
{(B/'app.js').read_text()}
</script>
</body></html>'''
pathlib.Path('index.html').write_text(html)
print(len(html))
