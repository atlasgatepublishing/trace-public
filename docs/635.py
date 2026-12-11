import os, subprocess, sys, re
terms=['henton','lipskis','sommer','sommers']
dirs=sys.argv[1:]
for d in dirs:
    for fn in sorted(os.listdir(d)):
        if not fn.endswith('.pdf'): continue
        p=os.path.join(d,fn)
        r=subprocess.run(['pdftotext','-layout',p,'-'],capture_output=True,text=True)
        txt=r.stdout
        if not txt.strip(): 
            print(f"NOSTEXT\t{d}/{fn}")
            continue
        pages=txt.split('\f')
        for i,pg in enumerate(pages,1):
            low=pg.lower()
            for t in terms:
                if t in low:
                    # context lines
                    lines=pg.splitlines()
                    for li,line in enumerate(lines):
                        if t in line.lower():
                            ctx=" | ".join(x.strip() for x in lines[max(0,li-2):li+3] if x.strip())
                            print(f"HIT\t{t}\t{d}/{fn}\tpage {i}\t{ctx[:600]}")
