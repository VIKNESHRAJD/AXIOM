"""Verify an actual clean-commit release, not just its outer ZIP checksum."""
import hashlib
import json
import zipfile
from pathlib import Path
import package as pack

MAX_HTML = 18 * 1024 * 1024

def digest(data):
    return hashlib.sha256(data).hexdigest()

def verify(out=None):
    out = out or pack.ROOT/'dist'
    stem = pack.STEM
    html = stem+'.html'
    archive = stem+'-OPEN.zip'
    expected = {html,archive}
    checks = {}
    for line in (out/'SHA256SUMS.txt').read_text().splitlines():
        checksum,name = line.split('  ',1)
        if name not in expected or name in checks or len(checksum)!=64:
            raise ValueError('Unexpected checksum entry: '+name)
        checks[name]=checksum
    if set(checks)!=expected:
        raise ValueError('Missing artifact checksum')
    data = {name:(out/name).read_bytes() for name in expected}
    for name in expected:
        if digest(data[name]) != checks[name]:
            raise ValueError('Checksum mismatch: '+name)
    if len(data[html])>MAX_HTML:
        raise ValueError('Standalone size budget exceeded')
    baseline = pack.git('show','HEAD:index.html')
    if data[html]!=baseline:
        raise ValueError('Standalone HTML differs from reviewed commit')
    prefix=stem+'-OPEN/'
    entries={prefix+p:(mode,oid) for p,mode,oid in pack.entries()}
    with zipfile.ZipFile(out/archive) as z:
        if len(z.namelist())!=len(entries) or set(z.namelist())!=set(entries):
            raise ValueError('Archive entries do not match selected committed paths')
        for item in z.infolist():
            mode,oid=entries[item.filename]
            if item.external_attr>>16!=int(mode,8):
                raise ValueError('File mode differs: '+item.filename)
            if z.read(item)!=pack.git('cat-file','blob',oid):
                raise ValueError('File bytes differ: '+item.filename)
        total=sum(i.file_size for i in z.infolist())
    result={'version':stem.removeprefix('AXIOM-V'),'commit':pack.git('rev-parse','HEAD').decode().strip(),
            'html_bytes':len(data[html]),'html_budget_bytes':MAX_HTML,'zip_bytes':len(data[archive]),
            'archive_files':len(entries),'archive_uncompressed_bytes':total,'sha256':checks,
            'verified_against_commit':True}
    (out/'EVIDENCE.json').write_text(json.dumps(result,sort_keys=True,indent=2)+'\n')
    return result

if __name__=='__main__':
    print(json.dumps(verify(),indent=2,sort_keys=True))
