"""Quick package policy checks (no release archive needed)."""
import importlib.util
from pathlib import Path
p = Path(__file__).resolve().parents[1]/'scripts/package.py'
spec = importlib.util.spec_from_file_location('package',p)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)
for name in ('index.html','assets/embedded/deep.jpg','assets/CREDITS.md','.github/workflows/ci.yml','tests/check.cjs'):
    assert m.selected(name) and m.safe_path(name), name
for name in ('assets/cliffs-original.jpg','assets/unused.png','dist/AXIOM.zip','private.txt','node_modules/foo'):
    assert not m.selected(name), name
for name in ('scripts/.env','docs/secret.pem','tests/../data','assets/embedded/private.db','/docs/secret'):
    assert not m.safe_path(name), name
print('Package policy checks passed')
