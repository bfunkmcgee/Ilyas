# the test page with the Pit's painters open to the reference taker
s=open('/home/claude/ilyas/uiwork/qa_test.html').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
open('/home/claude/work/qa_pit.html','w').write(s)
