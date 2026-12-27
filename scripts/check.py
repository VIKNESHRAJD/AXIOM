from pathlib import Path
import subprocess, re, os, sys
from html.parser import HTMLParser
root = Path(__file__).resolve().parents[1]
os.chdir(root)
def run(*args):
    subprocess.run(args,check=True)
run(sys.executable,'scripts/build.py','--check')
run(sys.executable,'tests/package_policy.py')
class Inspect(HTMLParser):
    ids=set()
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:
            assert a['id'] not in self.ids,a
            self.ids.add(a['id'])
        if tag=='img':
            assert 'alt' in a
        if tag=='html':
            assert a.get('lang')=='en'
        if tag in ('script','link'):
            assert 'src' not in a and 'href' not in a
page=Path('index.html').read_text()
parser=Inspect()
parser.feed(page)
parser.close()
assert {'app','routeOpen','webb-deep'}<=parser.ids
for p in Path('.').rglob('*.md'):
    if any(t in p.parts for t in ['node_modules','.git','dist']):continue
    for target in re.findall(r'\]\(([^ )]+)\)',p.read_text()):
        if not target.startswith(('https:','http:','#','mailto:')):
            assert (p.parent/target.split('#')[0]).is_file(),(p,target)
js=page.split('<script>')[1].split('</script>')[0]
subprocess.run(['node','--check'],input=js,text=True,check=True)
for p in sorted(Path('tests').glob('*.cjs')):
    print(p,flush=True)
    run('node',str(p))
assert subprocess.check_output([sys.executable,'scripts/inventory.py'])==Path('docs/DEPENDENCIES.md').read_bytes()
