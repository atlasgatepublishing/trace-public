import json, os, urllib.parse, concurrent.futures, subprocess, sys
manifest=json.load(open('manifest.json'))
kind_want=sys.argv[1]; outdir=sys.argv[2]
items=[(u,k) for u,k in manifest.items() if k==kind_want]
os.makedirs(outdir, exist_ok=True)
def name_for(u):
    return urllib.parse.unquote(urllib.parse.urlparse(u).path).strip('/').replace('/','__')
def fetch(args):
    u,k=args; fn=os.path.join(outdir, name_for(u))
    if os.path.exists(fn) and os.path.getsize(fn)>200: return (u,'cached')
    r=subprocess.run(['curl','-sL','--max-time','90','-A','Mozilla/5.0','-o',fn+'.tmp','-w','%{http_code}',u],capture_output=True,text=True)
    if os.path.exists(fn+'.tmp') and os.path.getsize(fn+'.tmp')>0:
        os.rename(fn+'.tmp',fn); return (u,r.stdout.strip())
    return (u,'FAIL')
fails=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
    for u,s in ex.map(fetch, items):
        if s=='FAIL' or s.startswith('4') or s.startswith('5'): fails.append((u,s))
print("total",len(items),"fails",len(fails))
for u,s in fails: print("FAIL",s,u)
