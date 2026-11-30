# python3 uiwork/engine/compare.py a.json b.json : where two runs of ab.js differ (a scene's first differing frame and how many differ)
import json,sys
a,b=json.load(open(sys.argv[1])),json.load(open(sys.argv[2]));bad=0
for k in a:
    x,y=a[k]['frames'],b.get(k,{}).get('frames',[]);n=min(len(x),len(y));d=[i for i in range(n) if x[i]!=y[i]]
    if d or len(x)!=len(y):bad+=1
    print('%-16s %3d frames  %s%s'%(k,n,'the same' if not d and len(x)==len(y) else '%d differ, first at %d'%(len(d),d[0]) if d else 'lengths %d and %d'%(len(x),len(y)),'  errors: '+str(a[k]['errs'][:1]+b[k]['errs'][:1]) if a[k]['errs'] or b.get(k,{}).get('errs') else ''))
print('all the same' if not bad else '%d scenes differ'%bad);sys.exit(1 if bad else 0)
