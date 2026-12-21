import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("He had been robbed of everything.|Then he chased the robbers down,|to give them more.",1.0),
("Kraków, Poland.|The fourteen hundreds.",.8),
("John of Kanty|was a priest, and a professor at the university.|And he could not hold on to anything.",.8),
("Once, he met a beggar with no shoes.|So John gave him his own.|Then he let his cloak trail on the ground,|so no one would see him|walking home barefoot.",.9),
("Four times, he made the journey to Rome.|On foot.|Carrying his own pack.",.8),
("And on one of those journeys,|robbers stepped out of the trees.",.8),
("They took his purse.|Then they asked,|have you anything more?|No, said John.|Nothing.",.9),
("So they let him go.|And he walked on, with empty hands.",.9),
("Then he remembered.|Gold coins,|sewn inside his cloak.|He had forgotten them.|What he had told the robbers|was not true.",1.0),
("Any other man|would have kept walking.|John turned around,|and ran.",.8),
("Wait! he shouted.|There is more!|And he held out the gold.",.9),
("The robbers stared at the coins.|Then at the priest,|out of breath.",1.0),
("And they gave it back.|Not only the gold.|Everything.|They asked him to forgive them,|and to pray for them.",1.0),
("This story was written into the decree|that made him a saint, in 1767.|It is a tradition,|not proven history.",.8),
("The decree tells another.|One Christmas Day, in the snow,|he gave his coat to a shivering beggar.|And when he came home,|the coat was already there.",1.0),
("John died on Christmas Eve, 1473.|He had given away|all that he had.",1.0),
("You cannot rob a man|who is already giving everything away.",2.6)]
GAP={(0,0):.3,(0,1):.3,(1,0):.35,(4,0):.3,(4,1):.3,(6,0):.35,(6,1):.2,(6,2):.45,(6,3):.35,(8,0):.45,(8,1):.2,(8,2):.4,(8,3):.35,(8,4):.12,(9,1):.45,(9,2):.35,(10,0):.25,(10,1):.45,(11,0):.35,(12,0):.4,(12,1):.35,(12,2):.45,(13,2):.15,(14,0):.35,(14,2):.4,(14,3):.35,(15,0):.35,(15,1):.12,(16,0):.3}
SUB=[('Kanty','Canty'),('Kraków','Krackoof'),('1767','seventeen sixty-seven'),('1473','fourteen seventy-three')]
pit=.97;sr=24000;LEAD=.5
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.08,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
