import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("One monk.|One axe.|And the holiest tree|in all of Hesse.",1.1),
("Germany.|Around the year 723.",.7),
("At Geismar stood a giant oak,|sacred to Donar,|the god of thunder.",.8),
("People brought it offerings.|Even some who had been baptized|still came back to it,|by torchlight.",.8),
("Then came a monk from England.|Winfrid of Wessex.|The Pope had given him a new name.|Boniface.",.9),
("The converts gave him their advice.|Cut down the oak.|Show them it has no power.",.8),
("The whole countryside came to watch.",.5),
("They cursed him under their breath.|They waited|for the thunder to strike him down.",.9),
("Boniface lifted the axe.|One stroke.|Another.|Only a small notch in the trunk.",.9),
("And then,|says his biographer,|a wind came down from heaven.",.9),
("The great crown snapped.|The whole oak came crashing down,|and burst apart|into four pieces,|all of equal length.",1.0),
("No one else had touched it.",.8),
("The men who had been cursing|fell silent.|They believed,|and blessed God.",1.0),
("From its timber,|Boniface built a little wooden chapel,|and gave it to Saint Peter.",.8),
("The story comes from Willibald,|a priest who wrote it down|from those who knew Boniface.|A miracle story,|handed on by the Church.",.8),
("Thirty years later,|Boniface died a martyr in Frisia,|still preaching.",.9),
("They had waited for the thunder god to answer.",.7),
("Heaven answered instead.",2.2)]
GAP={(0,1):.3,(0,2):.2,(1,0):.3,(4,1):.3,(4,2):.4,(5,0):.3,(7,1):.15,(8,0):.45,(8,1):.45,(8,2):.35,(9,0):.15,(9,1):.25,(10,0):.35,(10,2):.15,(12,1):.35,(12,2):.2,(14,2):.35}
SUB=[('Geismar','Guys-mar'),('Donar','Doe-nar'),('Winfrid','Win-frid'),('Hesse','Hess'),('Willibald','Willy-bald')]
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
