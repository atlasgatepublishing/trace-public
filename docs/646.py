import os, sys, subprocess
import pymupdf, numpy as np
from rapidocr_onnxruntime import RapidOCR
eng = RapidOCR()
srcdir = sys.argv[1]
os.makedirs('ocr-text', exist_ok=True)
files = sorted(f for f in os.listdir(srcdir) if f.endswith('.pdf'))
done = 0
for fn in files:
    out = os.path.join('ocr-text', srcdir.replace('/', '_') + '__' + fn + '.txt')
    if os.path.exists(out):
        done += 1
        continue
    p = os.path.join(srcdir, fn)
    r = subprocess.run(['pdftotext', '-layout', p, '-'], capture_output=True, text=True)
    if len(r.stdout.strip()) > 50:
        with open(out, 'w') as fh:
            fh.write('TEXTLAYER\n' + r.stdout)
        done += 1
        continue
    try:
        doc = pymupdf.open(p)
    except Exception as e:
        with open(out, 'w') as fh:
            fh.write('OPENERROR ' + str(e))
        done += 1
        continue
    alltxt = []
    for page in doc:
        pix = page.get_pixmap(dpi=200)
        img = np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.height, pix.width, pix.n)
        if pix.n == 4:
            img = img[:, :, :3]
        res, _ = eng(img)
        alltxt.append(' '.join(x[1] for x in res) if res else '')
    with open(out, 'w') as fh:
        fh.write('OCR\n' + '\n\f\n'.join(alltxt))
    done += 1
    if done % 20 == 0:
        print(done, 'of', len(files), flush=True)
print('DONE', done, 'of', len(files), flush=True)
