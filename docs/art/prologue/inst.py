import re
s=open('/home/claude/ilyas/uiwork/qa_test.html').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
rep("E.S.tunnel={","E.S.tunnel={made:()=>({WT,VT,RT,ST,PS}),deck,q,")
rep("E.S.highway={","E.S.highway={made:()=>({strips:strips(),pieces:pieces()}),BAND,GAR,SP,paintSky,paintCity,paintFar,paintRoad,paintNear,paintDrop,paintGarage,paintRamp,paintFly,paintPost,")
rep("E.S.gondola={","E.S.gondola={face,night,cradleBack,cradleFront,REFL,")
rep("E.S.shaft={","E.S.shaft={backWall,leftWall,section,carBody,carFront,machine,")
open('qa_inst.html','w').write(s)
