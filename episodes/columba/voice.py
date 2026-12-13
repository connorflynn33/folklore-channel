import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line. Line 10 is Columba's own voice.
L=[
("Something lived|in the River Ness.|And it had already taken one man.",1.5),
("Scotland,|the sixth century.",.7),
("The Irish abbot Columba|had come to the land of the Picts|to preach the Gospel.",.7),
("At the river,|he found the local people burying a man.|A beast in the water|had seized him as he swam.",.9),
("Columba needed the boat|moored on the far bank.|So he asked one of his monks,|Lugne,|to swim across for it.",.7),
("Lugne did not argue.|He threw off his cloak|and dived into the dark water.",.8),
("On the riverbed,|something felt him coming.",.9),
("It burst from the river|with a roar,|jaws wide open,|straight at the swimmer.",.8),
("The Picts on the bank|froze in terror.|The monks could not breathe.",.9),
("But Columba raised his hand,|and traced the sign of the cross|in the air.",.6),
("Go no further.|Do not touch the man.|Go back.|Now.",1.0),
("The beast stopped,|a spear's length from Lugne.|Then it fled,|faster than if ropes had dragged it back.",.9),
("Lugne brought the boat across,|without a scratch.",.7),
("And the pagans on the bank|gave glory|to the God of the Christians.",1.1),
("Adomnan, abbot of Iona,|wrote this down|about a century later.|It is a saint's life,|not a history book.",.8),
("Today,|some call it the first sighting|of the Loch Ness Monster.",.8),
("But for Adomnan,|the wonder was never the beast.|It was the voice|that told it,|no further.",2.4)]
GAP={(0,1):.35,(3,1):.3,(4,3):.15,(6,0):.3,(7,0):.15,(9,1):.2,(10,0):.55,(10,1):.6,(10,2):.5,(11,1):.4,(14,2):.4,(16,1):.45,(16,3):.35}
SUB=[('Lugne','Loonya'),('Adomnan','Adomnawn'),('Iona','Eye-ohna'),('Columba','Collumba')]
pit=.97;sr=24000;LEAD=.9
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[];d=n==10
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        a,_=k.create(ph,is_phonemes=True,voice='bm_george' if d else 'bm_lewis',speed=.9 if d else 1.02,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/(.93 if d else pit)))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
