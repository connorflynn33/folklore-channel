import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("He broke the dishes.|He forgot his prayers.|He failed at everything.|And then,|he began to fly.",.8),
("Copertino, in the south of Italy.|Sixteen hundred and three.",.7),
("Giuseppe Desa|was the boy the village laughed at.|They called him the Gaper,|for staring at nothing,|mouth wide open.",.8),
("The friars sent him away.|Too clumsy.|Too slow.|He begged to stay,|even as a servant.",.8),
("He longed to be a priest,|but he could barely read.|In the whole Gospel,|he knew one verse well:|Blessed is the womb that bore you.",.8),
("On the day of his exam,|the bishop opened the book at random,|and read out|that very verse.",.9),
("At the last exam,|the first men answered so well|that the bishop passed them all,|Joseph too.",.8),
("And in sixteen twenty-eight,|the boy they called the Gaper|became a priest.",.9),
("Then the wonders began.|At the name of Jesus,|at a hymn,|at a picture of Our Lady,|he would cry out,|and rise into the air.",.9),
("Witnesses swore to it,|again and again.|Even Pope Urban the Eighth|said he would testify himself.",.8),
("At Assisi, it was said,|he flew over the heads of the crowd|to a statue of Our Lady,|and hung there,|lost in joy.",.9),
("The crowds grew too big.|The Inquisition questioned him,|and did not condemn him.|But he was hidden away,|from friary to friary.",.8),
("He did not complain.|He prayed,|and he kept on rising.",.9),
("He died at Osimo|in sixteen sixty-three.|These wonders come from sworn testimony|for his cause.|Some doubt them.|The Church made him a saint.",.8),
("Today he is the patron|of students who fear their exams,|and of all who fly.",.9),
("The village called him the Gaper.|But he was only looking up.|And in the end,|heaven looked down,|and lifted him.",1.8)]
GAP={(0,3):.3,(0,4):.3,(3,1):.3,(3,2):.3,(12,1):.3,(15,1):.35,(15,2):.35,(15,3):.35}
SUB=[('Giuseppe Desa','Joo-seppay Dayza'),('Copertino','Coppair-teeno'),('Osimo','Ozzy-mo'),('Assisi','Ah-seezy')]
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
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.2,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
