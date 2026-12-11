import datetime, concurrent.futures, subprocess
base="https://sangamonil.gov/Portals/0/Departments/County%20Board/Docs/Meetings/SC_Jail/"
dates=[]
d=datetime.date(2016,1,1)
while d<=datetime.date(2026,12,9):
    if d.weekday()==1:  # Tuesday
        dates.append(d)
    d+=datetime.timedelta(days=1)
def check(d):
    fn=d.strftime("%Y%m%d")+"_JL_Minutes.pdf"
    r=subprocess.run(['curl','-s','-o','/dev/null','-w','%{http_code}','-A','Mozilla/5.0', base+fn],capture_output=True,text=True)
    return (fn, r.stdout.strip())
found=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
    for fn,code in ex.map(check, dates):
        if code=='200': found.append(fn)
print("tuesdays checked", len(dates), "found", len(found))
for f in sorted(found): print(f)
with open('jail-minutes-found.txt','w') as fh: fh.write("\n".join(sorted(found)))
