import json, os, urllib.parse, concurrent.futures, subprocess, re
manifest=json.load(open('manifest.json'))
def year_of(u):
    p=urllib.parse.unquote(urllib.parse.urlparse(u).path)
    ys=[int(y) for y in re.findall(r'(20\d\d|19\d\d)', p)]
    return ys[-1] if ys else 0
def prio(item):
    u,k=item; y=year_of(u)
    return (0 if k=='minutes' else 1, 0 if y>=2010 else 1, -y)
items=sorted(manifest.items(), key=prio)
os.makedirs('pdfs', exist_ok=True)
def name_for(u):
    return urllib.parse.unquote(urllib.parse.urlparse(u).path).strip('/').replace('/','__')
def fetch(args):
    u,k=args; fn=os.path.join('pdfs', name_for(u))
    if os.path.exists(fn) and os.path.getsize(fn)>200: return (u,'cached')
    r=subprocess.run(['curl','-sL','--max-time','60','-A','Mozilla/5.0','-o',fn+'.tmp','-w','%{http_code}',u],capture_output=True,text=True)
    if os.path.exists(fn+'.tmp') and os.path.getsize(fn+'.tmp')>0:
        os.rename(fn+'.tmp',fn); return (u,r.stdout.strip())
    return (u,'FAIL')
done=0; fails=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=24) as ex:
    for u,s in ex.map(fetch, items):
        done+=1
        if s=='FAIL' or (len(s)==3 and s[0] in '45'): fails.append((u,s))
        if done%250==0: print(done,'fails',len(fails),flush=True)
print('DONE',done,'fails',len(fails),flush=True)
with open('download-failures.txt','w') as f:
    for u,s in fails: f.write(s+'\t'+u+'\n')
