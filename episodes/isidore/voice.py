import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("His master hid by the road|to catch him slacking.|What he saw instead|changed everything.",1.0),
("Madrid.|Nine hundred years ago,|when it was a small walled town|above wide brown fields.",.8),
("Isidore was a farm laborer,|plowing another man's land.",.8),
("But every morning,|before he touched the plow,|he went to church to pray.",.8),
("The other workers grumbled.|He comes late, they said.|He prays,|while we work.",.9),
("So the landowner,|a knight of Madrid,|hid beside the road at dawn.",.8),
("Sure enough,|Isidore came late again.|The knight stood up,|ready to shout.",.6),
("Then he froze.",.9),
("Beside Isidore,|two teams of oxen were plowing.|White oxen.|Not his own.|Furrow after furrow.",.9),
("The knight looked away,|then looked again.|Now there was only Isidore,|and his one plow.",.9),
("Who were your helpers? he asked.|Isidore answered,|I saw no one helping me,|but God alone.",1.0),
("The knight was silent.|Then he said,|Everything I own on this farm,|I put in your hands.",.9),
("One winter day,|on the road to the mill,|Isidore saw doves in the snow,|starving.",.8),
("He scraped the snow away,|and poured out grain|meant for his own family.",.7),
("A man laughed at the waste.|But at the mill,|his sack was still full.",.9),
("These stories come from a Life|written by a deacon named John,|long after Isidore died.|They are the Church's memory,|not proven history.",.8),
("In 1622,|he was declared a saint.|Today he is the patron of farmers,|and of Madrid.",.9),
("He went to God first.|And somehow,|the field was never behind.",2.2)]
GAP={(0,1):.3,(0,2):.25,(1,0):.35,(4,1):.3,(6,1):.3,(8,1):.35,(8,2):.3,(8,3):.4,(9,1):.35,(10,0):.35,(10,1):.25,(11,0):.4,(11,1):.25,(12,2):.15,(14,0):.35,(15,2):.3,(16,1):.4,(17,0):.5,(17,1):.3}
SUB=[('Isidore','Izzidor'),('Avila','Ah-vila'),('Xavier','Zay-veeyur'),('slacking','slakking')]
pit=.97;sr=24000;LEAD=.5
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        q=q.replace('1622','sixteen twenty-two')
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
