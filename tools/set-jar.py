"""Point every page at another monobank jar and redraw its QR code.

    pip install segno
    python3 tools/set-jar.py https://send.monobank.ua/jar/XXXXXXXXXX
"""
import pathlib
import re
import sys

import segno

root = pathlib.Path(__file__).resolve().parent.parent
found = re.fullmatch(r'https://send\.monobank\.ua/jar/(\w+)(?:\?.*)?', sys.argv[1] if len(sys.argv) == 2 else '')
if not found:
    sys.exit(__doc__)
jar = found[1]

# the id after ?v= makes browsers drop the old QR code
for page in sorted(root.glob('**/*.html')):
    old = page.read_text(encoding='utf-8')
    new = re.sub(r'(send\.monobank\.ua/jar/)\w+', rf'\g<1>{jar}', old)
    new = re.sub(r'(img/qr-monobank\.svg)(\?v=\w+)?', rf'\g<1>?v={jar}', new)
    if new != old:
        page.write_text(new, encoding='utf-8')
        print('updated', page.relative_to(root))

segno.make(f'https://send.monobank.ua/jar/{jar}', error='m').save(
    root / 'img/qr-monobank.svg', border=0, dark='#0b0d12', omitsize=True, xmldecl=False)
print('QR code redrawn')
