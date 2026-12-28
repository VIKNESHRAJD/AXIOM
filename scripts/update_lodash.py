"""Reproduce the narrowly scoped downstream JSCPP module replacement.

Inputs: original JSCPP dist bundle and official Lodash 4.18.1 dist/lodash.min.js.
Both inputs must match recorded SHA-256 values. No network or version guessing.
"""
import argparse
import hashlib
from pathlib import Path

ORIGINAL = 'e73047b962bd8fa92faf493873b38990b63df876e67dc0a7dfc7c0fc046e7fdd'
LODASH = '85674f5fe0380341034b3967c1fd2c5e20a77d20e7555428e99e0e4ee699dd4d'
START = b'361:[function(e,U,B){'
END = b'},{}],362:[function(e,n,r){'
def replace(original, lodash):
    if hashlib.sha256(original).hexdigest() != ORIGINAL or hashlib.sha256(lodash).hexdigest() != LODASH:
        raise ValueError('Input identity mismatch')
    if original.count(START) != 1 or original.count(END) != 1:
        raise ValueError('Unexpected browserify module boundary')
    start = original.index(START)
    end = original.index(END,start)
    if b'VERSION="4.17.20"' not in original[start:end]:
        raise ValueError('Original Lodash version not found')
    return original[:start] + b'361:[function(require,module,exports){\n' + lodash + b'\n' + original[end:]
if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ('original','lodash','output'):
        parser.add_argument(name,type=Path)
    args=parser.parse_args()
    args.output.write_bytes(replace(args.original.read_bytes(),args.lodash.read_bytes()))
