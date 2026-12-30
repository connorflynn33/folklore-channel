import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("The crowd was roaring for blood.|And one small monk|climbed down into the arena.",.9),
("Rome.|New Year's Day,|in the year four hundred and four.",.7),
("The emperors were Christian now.|But one old cruelty|had never ended.",.7),
("In the arena,|men still fought each other to the death,|while the crowd cheered.",.8),
("Emperors had tried to ban it.|The crowds would not let it go.",.8),
("Far away in the East,|there lived a monk named Telemachus.|He prayed,|he fasted,|and owned almost nothing.",.8),
("He came west to Rome,|a stranger in a plain robe.",.6),
("The whole city was going to the games.|So he went with them.",.7),
("He sat high in the stands,|and watched two men walk out|to kill each other.",.8),
("Swords flashed.|The crowd roared.|And Telemachus stood up.",.8),
("He climbed down over the wall,|onto the sand,|and ran between the swords.",.6),
("Stop!|In the name of Christ,|stop!",1.0),
("The two fighters froze.|For a moment,|the whole arena went quiet.",1.0),
("Then the crowd turned on him.|Furious that their show was spoiled,|they threw stones,|until the peacemaker lay still.",1.1),
("When the emperor Honorius heard of it,|he counted Telemachus among the martyrs,|and he ended the gladiator fights.",.8),
("A bishop, Theodoret,|wrote this down a few decades later.|Historians still argue over the details.|But the Church keeps his feast|on the first of January.",.8),
("He carried no sword.|He only stepped between two.|And Rome|put its swords away.",2.5)]
GAP={(0,0):.35,(9,0):.4,(9,1):.45,(11,0):.35,(11,1):.3,(12,0):.4,(16,0):.35,(16,1):.45,(16,2):.25}
SUB=[('Telemachus','Telemmakus'),('Honorius','Honnorius'),('Theodoret','Thee-oddorett')]
PH=[('tˈɛlɪmˌakəs','təlˈɛməkəs'),('hənˈɔːɹɪəs','hɒnˈɔːɹɪəs'),('ðiːˈɒdɔːɹɪt','θiːˈɒdəɹɪt')]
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
