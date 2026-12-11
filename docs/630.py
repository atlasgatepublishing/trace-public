import json, os, re, urllib.parse, hashlib, concurrent.futures, subprocess, sys
manifest=json.load(open('manifest.json'))
items=sorted(manifest.items())
os.makedirs('pdfs', exist_ok=True)
def name_for(u):
    p=urllib.parse.unquote(urllib.parse.urlparse(u).path)
    base=p.strip('/').replace('/','__')
    return base
def fetch(args):
    u,kind=args
    fn=os.path.join('pdfs', name_for(u))
    if os.path.exists(fn) and os.path.getsize(fn)>200:
        return (u, 'cached', os.path.getsize(fn))
    r=subprocess.run(['curl','-sL','--max-time','60','-A','Mozilla/5.0','-o',fn+'.tmp','-w','%{http_code} %{size_download}', u], capture_output=True, text=True)
    out=r.stdout.strip()
    if os.path.exists(fn+'.tmp') and os.path.getsize(fn+'.tmp')>0:
        os.rename(fn+'.tmp', fn)
        return (u, out, os.path.getsize(fn))
    return (u, 'FAIL '+out+' '+r.stderr[:100], 0)
limit=int(sys.argv[1]) if len(sys.argv)>1 else len(items)
sel=items[:limit]
print(f"downloading {len(sel)}", flush=True)
done=0; fails=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=16) as ex:
    for u,status,size in ex.map(fetch, sel):
        done+=1
        if 'FAIL' in status or status.startswith('4') or status.startswith('5'):
            fails.append((u,status))
        if done%200==0: print(done, "fails", len(fails), flush=True)
print("done",done,"fails",len(fails))
with open('download-failures.txt','w') as f:
    for u,s in fails: f.write(s+"\t"+u+"\n")
