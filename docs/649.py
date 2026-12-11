import os, subprocess, sys
term=sys.argv[1].lower()
for d in sys.argv[2:]:
    for fn in sorted(os.listdir(d)):
        if not fn.endswith('.pdf'): continue
        p=os.path.join(d,fn)
        r=subprocess.run(['pdftotext','-layout',p,'-'],capture_output=True,text=True)
        for i,pg in enumerate(r.stdout.split('\f'),1):
            if term in pg.lower():
                for line in pg.splitlines():
                    if term in line.lower(): print(f"{d}/{fn} p{i}: {line.strip()[:200]}")
