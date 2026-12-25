import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("Hundreds of mice marched across a convent garden.|And at the front walked a friar with a broom.",1.0),
("Lima, Peru,|in the sixteen hundreds.",.8),
("Martin de Porres was the son of a Spanish nobleman|and a freed woman of African descent.|At first, he was allowed only to serve the friars.",.8),
("He swept the floors,|cut hair,|and nursed the sick at the convent of the Holy Rosary,|until at last they made him a brother.",.8),
("He kept the linen room,|the clean shirts and sheets for the sick.",.7),
("And one morning,|every sheet he unfolded|was full of holes.",.7),
("Mice.|Dozens of them.|Chewing through the cloth|meant for the sick.",.8),
("The head nurse had a simple answer.|Poison.|Put it down tonight.",.7),
("But Martin shook his head.|The poor little things, he said.|They only want to live.",.8),
("That night,|he caught one mouse in his hands.",.6),
("Little brother, he said,|the sick need these sheets more than you do.",.6),
("I will not hurt you.|Gather your family,|and take them to the far end of the garden.|Every day, I will bring you food.",.8),
("He opened his hands.|And the mouse ran off into the dark.",.9),
("The next morning,|the friars saw them coming.|Out of the walls.|A long grey line of mice.",.7),
("Marching across the cloister,|behind a brother with a broom,|to the corner of the garden.",.9),
("Martin kept his promise.|Every day, after feeding the sick and the poor,|he carried a meal to the mice.",.8),
("And the story says,|not one of them|came back to his linen room.",.9),
("His brothers told this story,|and his biographers wrote it down.|Martin died in Lima in 1639,|and was declared a saint in 1962.",.6),
("They called him Martin of Charity.|Because his charity|had room in it|even for a mouse.",2.5)]
GAP={(0,0):.35,(6,0):.4,(6,1):.35,(7,1):.35,(13,2):.3,(18,1):.3,(18,2):.3}
SUB=[('1639','sixteen thirty-nine'),('1962','nineteen sixty-two'),('Porres','Porress')]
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
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.1,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
