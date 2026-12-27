"""Create deterministic artifacts from a clean Git tree."""
import hashlib, subprocess, zipfile, os
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1])
out=Path('dist')
out.mkdir(exist_ok=True)
stem='AXIOM-V4.3.0'
html=out/(stem+'.html')
archive=out/(stem+'-OPEN.zip')
html.write_bytes(Path('index.html').read_bytes())
files=subprocess.check_output(['git','ls-files','-z']).decode().split('\0')
with zipfile.ZipFile(archive,'w') as z:
    for p in sorted(filter(None,files)):
        if p.startswith(('docs/','src/','examples/','tests/','scripts/','assets/','.github/')) or p in ['index.html','LICENSE','.gitignore','.editorconfig','.gitattributes','CITATION.cff','download-images.sh'] or ('/' not in p and p.endswith('.md')):
            assert not Path(p).is_symlink()
            info=zipfile.ZipInfo(stem+'-OPEN/'+p)
            info.external_attr=0o100644<<16
            z.writestr(info,Path(p).read_bytes(),zipfile.ZIP_DEFLATED)
(out/'SHA256SUMS.txt').write_text(''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+p.name+'\n' for p in [archive,html]))
