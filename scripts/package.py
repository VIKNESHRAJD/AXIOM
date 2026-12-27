"""Package only a clean committed tree; never include untracked local files."""
import hashlib
import os
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[1]
STEM = 'AXIOM-V4.5.0'
PREFIXES = ('docs/', 'src/', 'examples/', 'tests/', 'scripts/', 'assets/embedded/', '.github/')
ROOT_FILES = {'index.html', 'LICENSE', '.gitignore', '.editorconfig',
              '.gitattributes', 'CITATION.cff', 'download-images.sh', 'assets/CREDITS.md'}

def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)

def selected(path):
    return path in ROOT_FILES or path.startswith(PREFIXES) or ('/' not in path and path.endswith('.md'))

def safe_path(path):
    parts = PurePosixPath(path).parts
    return (not path.startswith('/') and '\\' not in path and '..' not in parts
            and not any(p.startswith('.env') or p.lower().endswith(('.pem', '.key', '.sqlite', '.sqlite3', '.db', '.jks'))
                        for p in parts))

def entries():
    for entry in git('ls-tree', '-rz', 'HEAD').split(b'\0'):
        if not entry:
            continue
        meta, name = entry.split(b'\t', 1)
        mode, kind, oid = meta.decode().split()
        path = name.decode('utf8')
        if not selected(path):
            continue
        if mode not in ('100644', '100755') or kind != 'blob' or not safe_path(path):
            raise SystemExit('Unsafe release entry: ' + path)
        yield path, mode, oid

def package():
    # Staged and unstaged changes must not silently enter (or be missing from) releases.
    if subprocess.run(['git', 'diff', '--quiet', 'HEAD', '--'], cwd=ROOT).returncode:
        raise SystemExit('Commit the reviewed tracked changes before packaging; unrelated untracked files are not included.')
    subprocess.run([sys.executable, str(ROOT/'scripts/build.py'), '--check'], check=True, cwd=ROOT)
    out = ROOT/'dist'
    out.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='.package-', dir=out) as tmp:
        temp = Path(tmp)
        html = temp/(STEM+'.html')
        archive = temp/(STEM+'-OPEN.zip')
        html.write_bytes(git('show', 'HEAD:index.html'))
        with zipfile.ZipFile(archive, 'w') as z:
            for path, mode, oid in sorted(entries()):
                info = zipfile.ZipInfo(STEM+'-OPEN/'+path)
                info.create_system = 3
                info.external_attr = int(mode, 8) << 16
                z.writestr(info, git('cat-file', 'blob', oid), zipfile.ZIP_DEFLATED)
        sums = temp/'SHA256SUMS.txt'
        sums.write_text(''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+p.name+'\n'
                                for p in (archive, html)))
        for item in (archive, html, sums):
            os.replace(item, out/item.name)
    print('Verified committed artifacts in', out)

if __name__ == '__main__':
    package()
