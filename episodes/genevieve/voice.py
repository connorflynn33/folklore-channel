import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("An army of Huns was coming.|Paris was packing to run.|And one woman told them:|stay,|and pray.",.8),
("Paris.|The year four hundred and fifty-one.",.7),
("Attila the Hun|was burning his way across Gaul.|Word came that Paris was next.",.7),
("Men loaded their carts,|ready to flee|with everything they owned.",.7),
("But a woman named Genevieve|stood in their way.|Since she was a girl,|she had given her life to God.",.8),
("Do not run, she said.|Fast.|Pray.|God will spare this city.",.8),
("She gathered the women of Paris|in the baptistery,|and they prayed|through the nights and days.",.8),
("But the men were afraid,|and fear turned ugly.|They called her a false prophet.|Some began to talk|of killing her.",.9),
("Then a traveller came up the road|from Auxerre.|He was the archdeacon|of the great bishop Germanus.",.7),
("Years before,|Germanus had blessed her|when she was a little girl.|Now the old bishop was dead,|and he had sent her|blessed bread.",.8),
("Leave her alone, he told them.|Germanus knew her.|She belongs to God.",.9),
("The anger broke.|The carts stood still.|And Paris stayed,|and prayed.",.9),
("And Attila|turned away.|His army never came to Paris.|It marched south,|on Orleans.",.9),
("So says her Life,|written, its author tells us,|eighteen years after her death.|Historians still argue|why Attila turned.",.8),
("Another story says|that once, on a dark night,|the wind blew out her candle.|She took it in her hand,|and it lit again.",.9),
("Paris made her its patron,|and keeps her feast|on the third of January.",.8),
("Fear told Paris to run.|A woman told it to pray.|Paris still remembers|which one was right.",1.8)]
GAP={(0,3):.3,(0,4):.3,(5,0):.35,(5,1):.35,(5,2):.35,(11,1):.35,(12,0):.3,(16,0):.4,(16,1):.45}
SUB=[('Genevieve','Jenneveev'),('Auxerre','Oh-sair'),('Germanus','Jer-maynus'),('Orleans','Orlay-on'),('Attila','Attilla')]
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
