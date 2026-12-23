import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("A lion walked into a monastery.|And every monk ran for his life.",1.0),
("Bethlehem.|At the end of the fourth century.",.8),
("Beside the cave where Christ was born,|an old scholar named Jerome|was turning the Bible into Latin.",.8),
("One evening, as the brothers sat reading,|a lion came limping through the gate.",.7),
("The monks scattered.|But Jerome stood up,|and walked toward it,|as if to welcome a guest.",.8),
("The lion held up its paw.|A thorn was driven deep into it.",.7),
("Jerome had the brothers wash the foot.|He drew out the thorn,|And the lion never left.",.9),
("They gave it a job.|To guard the donkey|that hauled the monastery's firewood.",.8),
("But one hot day,|the lion fell asleep in the pasture.|And merchants with camels|led the donkey away.",.8),
("The lion searched everywhere.|Then it came home alone,|and waited at the gate,|ashamed.",.9),
("The brothers were certain.|It had eaten the donkey!",.8),
("So Jerome said,|let the lion do the donkey's work.|And it carried the firewood,|without a growl.",.9),
("Then one day, on the road,|it saw a caravan of camels.|And at the front, on a rope,|its donkey.",.9),
("The lion roared.|The merchants ran.|And it drove the whole caravan,|right to the monastery door.",.9),
("It went from brother to brother,|bowing its great head.",.7),
("The merchants knelt and begged forgiveness.|And Jerome forgave them,|and fed them as his guests.",1.0),
("This is a legend,|written down in the twelve hundreds.|An older story tells it|of Saint Gerasimus, by the Jordan.",.7),
("But ever since,|painters have put a lion at Jerome's feet.",.8),
("Because in Bethlehem, of all places,|even the wild things learn to kneel.",2.6)]
GAP={(0,0):.4,(1,0):.4,(4,0):.4,(4,2):.25,(5,0):.35,(6,1):.4,(7,0):.35,(8,0):.2,(8,2):.2,(9,2):.25,(10,0):.35,(11,0):.2,(12,1):.3,(12,2):.3,(13,0):.3,(13,1):.35,(16,0):.25,(16,1):.3,(17,0):.2,(18,0):.2}
SUB=[]
# phoneme fixes: Jerome stressed on the second syllable, Gerasimus as jeh-RASS-ih-mus
PH=[('dʒˈɛɹəʊm','dʒəɹˈəʊm'),('dʒˈɛɹɐsˌɪməs','dʒɪɹˈasɪməs')]
pit=.97;sr=24000;LEAD=.5
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        for x,y in PH:ph=ph.replace(x,y)
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.08,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
