import concurrent.futures, subprocess, os
base="https://sangamonil.gov/Portals/0/Departments/County%20Board/Docs/Meetings/SC_Jail/"
files=[l.strip() for l in open('jail-minutes-found.txt') if l.strip()]
os.makedirs('committee-jail', exist_ok=True)
def fetch(fn):
    out=os.path.join('committee-jail', fn)
    if os.path.exists(out) and os.path.getsize(out)>200: return (fn,'cached')
    r=subprocess.run(['curl','-sL','--max-time','90','-A','Mozilla/5.0','-o',out+'.tmp','-w','%{http_code}', base+fn],capture_output=True,text=True)
    if os.path.exists(out+'.tmp') and os.path.getsize(out+'.tmp')>0:
        os.rename(out+'.tmp', out); return (fn, r.stdout.strip())
    return (fn,'FAIL')
done=0; fails=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
    for fn,s in ex.map(fetch, files):
        done+=1
        if s=='FAIL' or (len(s)==3 and s[0] in '45'): fails.append((fn,s))
print('DONE', done, 'fails', len(fails), fails, flush=True)
