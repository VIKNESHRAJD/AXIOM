import hashlib
from pathlib import Path
base=Path(__file__).resolve().parents[1]
print('# Embedded inputs\n\nThese are the binary inputs to the standalone build. See [notices](../THIRD_PARTY_NOTICES.md) for origins, versions and review gaps.\n\n| File | Bytes | SHA-256 |\n|---|---:|---|')
for p in sorted((base/'assets/embedded').iterdir()):
    data=p.read_bytes()
    print(f'| {p.name} | {len(data)} | {hashlib.sha256(data).hexdigest()} |')
