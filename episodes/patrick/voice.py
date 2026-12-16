import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("One fire.|On one hill.|And the king's law said|whoever lit it|would die.",1.2),
("Ireland.|The fifth century.|The night before Easter.",.7),
("At Tara,|the High King Lóegaire|held a pagan feast.|No fire in the land|could burn before his own.",.8),
("But across the plain,|on the Hill of Slane,|a bishop named Patrick|struck a flame.",.8),
("It was the Easter fire.|Christ,|the light,|risen from the dark.",.9),
("From Tara,|the king saw it burning.|Who has done this?|He shall die.",.8),
("His druids gave a warning.|If that fire is not put out tonight,|it will never be put out|in Ireland.",1.0),
("The king yoked nine chariots|and drove through the night.",.7),
("Patrick came to meet him|on foot,|unarmed,|singing a psalm.",.6),
("Some trust in chariots,|and some in horses.|But we will walk|in the name of the Lord.",1.0),
("The king had ordered|that no one rise to greet him.|But one man stood.|Erc.|He believed,|and became a bishop himself.",.9),
("Then, the story says,|darkness fell,|the earth shook,|and the king's company scattered.",.9),
("Lóegaire knelt,|with murder in his heart.|He invited Patrick to Tara,|meaning to kill him on the road.",.9),
("Patrick blessed his companions.|Eight men,|and a boy.",.7),
("The king watched the road.|No bishop passed.|Only eight deer,|and a fawn,|running into the wild.",1.0),
("Later tradition named his prayer|for that night.|The Deer's Cry.",.9),
("It is a legend,|written down two centuries later|by the monk Muirchú.|But the fire it tells of|did spread.",.8),
("The druids were right.",.6),
("It was never put out.",2.2)]
GAP={(0,1):.35,(0,2):.2,(0,3):.15,(1,0):.3,(1,1):.3,(4,0):.35,(4,1):.15,(4,2):.15,(5,2):.3,(8,0):.2,(10,2):.3,(10,3):.35,(13,0):.35,(13,1):.25,(14,1):.35,(14,2):.2,(16,2):.35}
SUB=[('Lóegaire','Leary'),('Muirchú','Moor-hoo'),('Erc.','Erk.'),('Tara','Tarra')]
pit=.97;sr=24000;LEAD=.5
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.04,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
