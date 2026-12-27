"""Render the ordered classic script without a network connection or bundler."""
import base64, hashlib, re, sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = root / 'src'
read = lambda path: path.read_text(encoding='utf8')
parts = read(src/'order.txt').split()
assert set(parts) == {p.stem for p in src.glob('*.js')} and len(set(parts)) == len(parts)
js = ''.join(read(src / (part+'.js')) for part in parts)
page = read(src/'page.html').replace('@@CSS@@',read(src/'style.css')).replace('@@JS@@',js)

def embed(match):
    path = root/'assets/embedded'/match[1]
    return base64.b64encode(path.read_bytes()).decode('ascii')

output = re.sub(r'@@ASSET:([a-z.]+)@@',embed,page).encode('utf8')
assert b'@@ASSET:' not in output and output.endswith(b'</html>\n')
target = root/'index.html'
if '--check' in sys.argv:
    if target.read_bytes()!=output:
        sys.exit('Stale index.html. Run python3 scripts/build.py')
else:
    target.write_bytes(output)
print('index.html',len(output),'bytes',hashlib.sha256(output).hexdigest())
