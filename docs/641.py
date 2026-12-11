import time, sys
import pymupdf
from rapidocr_onnxruntime import RapidOCR
eng=RapidOCR()
fn=sys.argv[1]
doc=pymupdf.open(fn)
t0=time.time()
for i,page in enumerate(doc):
    pix=page.get_pixmap(dpi=200)
    import numpy as np
    img=np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.height, pix.width, pix.n)
    if pix.n==4: img=img[:,:,:3]
    res,_=eng(img)
    txt=" ".join(r[1] for r in res) if res else ""
    print(f"page {i+1}: {txt[:300]}")
print("secs", round(time.time()-t0,1), "pages", len(doc))
