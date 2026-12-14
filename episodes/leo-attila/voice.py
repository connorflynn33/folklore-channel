import json,numpy as np,soundfile as sf
# Note: in the published vo.wav, "close to Mantua." was re-recorded with the plain spelling and spliced into the same slot (rerunning this may shift timings slightly).
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("The most feared man in the world|was riding for Rome.|And Rome sent out|an old man.",1.4),
("Italy,|the year 452.",.7),
("Attila, king of the Huns,|had stormed Aquileia.|The cities of the north|were falling before him.",.8),
("The Western emperor|had no army that could stop him.|So he sent an embassy instead.",.7),
("Two Roman officials.|And at their head,|Leo,|the Bishop of Rome.",.8),
("No sword.|No soldiers.|Only his vestments,|and his faith.",1.0),
("They found the Huns|by the river Mincio,|close to Mantua.",.6),
("Thousands of horsemen|watched the old man come.",.9),
("What the two men said|was never written down.",.9),
("But Prosper of Aquitaine,|writing a few years later,|says Attila was so struck|by the presence of the pope|that he ordered his army|to end the war.",.8),
("He promised peace.|And he rode away,|back beyond the Danube.",1.1),
("Later,|a legend told|what Attila saw that day.",.8),
("Two men in bishops' robes,|standing at Leo's side,|swords drawn above his head.",.9),
("Saint Peter.|And Saint Paul.",1.1),
("Historians point to plainer reasons too:|sickness in his army,|and a campaign stretched too far.",.8),
("Whatever the cause,|Attila never came back.|He died the following year.",1.1),
("Rome had no army left to send.|So it sent a shepherd.",2.4)]
GAP={(0,1):.4,(0,2):.3,(4,1):.15,(5,0):.35,(5,1):.4,(9,3):.15,(13,0):.5,(16,0):.6}
SUB=[('Aquileia','Akwi-laya'),('Mincio','Meen-cho'),('Aquitaine','Akwi-tain'),('452','four fifty-two')]
pit=.97;sr=24000;LEAD=.9
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.0,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
