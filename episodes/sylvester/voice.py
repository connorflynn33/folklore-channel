import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("Under the city of Rome,|there was a pit.|And something down there|was breathing.",.9),
("Rome,|in the days of Constantine.",.7),
("Its bishop was an old man,|Pope Saint Sylvester the First.",.7),
("The old story says|a dragon lived in a pit under the city.|Its breath rose like smoke,|and killed three hundred people a day.",.8),
("The priests of the old gods|blamed the Christians.|Let your bishop stop it,|they told the emperor.",.8),
("Sylvester prayed.|And that night,|Saint Peter came to him in a dream.",.6),
("Go down to the dragon.|Take two priests with you.|Bind its mouth with a thread,|and seal it|with the sign of the cross.",.9),
("So the old pope took two lanterns,|and went down.|One hundred and fifty steps,|into the dark.",.8),
("Two sorcerers crept after them,|to watch.",.7),
("At the bottom,|something moved.",1.0),
("Two eyes opened in the dark.|The stench was so thick|the sorcerers fell down,|half dead.",.8),
("Sylvester did not run.|In the name of Christ,|who will come to judge the living and the dead,|he said:|stay here,|and wait for him.",.9),
("Then he took a single thread,|and tied the dragon's jaws.|And he pressed his seal,|with its cross,|into the knot.",.9),
("The dragon never moved again.",1.0),
("He climbed back into the light,|carrying the sorcerers,|alive.|That day,|they asked to be baptized,|and a great crowd with them.",.8),
("Rome was saved from two deaths:|the dragon's poison,|and the worship of false gods.",.8),
("This is a legend,|retold in the Golden Legend.|But Sylvester was real.|He led the Church for twenty-one years,|and died on New Year's Eve,|three thirty-five.",.8),
("Some monsters are not slain.|They are bound,|with a single thread,|by an old man|who is not afraid.",2.5)]
GAP={(0,1):.3,(9,0):.45,(17,1):.35,(17,3):.25}
SUB=[('Sylvester','Silvester'),('Constantine','Konstanteyen')]
PH=[]
pit=.97;sr=24000;LEAD=.5
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        for x,y in PH:ph=ph.replace(x,y)
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.17,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
