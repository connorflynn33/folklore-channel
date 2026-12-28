import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("The town would not listen to him.|So he walked down to the sea,|and preached to the fish.",.9),
("Rimini,|Italy.|Around the year twelve twenty-three.",.7),
("He was born Fernando,|in Lisbon.|We know him|as Saint Anthony of Padua.",.6),
("He dreamed of dying for Christ in Morocco.|Instead,|a fever and a storm|carried his ship to Sicily.",.7),
("There,|the friars of Saint Francis found|their quiet brother could preach like fire.",.7),
("They sent him to Rimini,|where many had turned from the Church.",.6),
("He preached in the square.|They walked away.|He preached in the streets.|They shut their doors.|Some of them laughed.",.8),
("So,|the old story says,|he went down to where the river meets the sea.",.7),
("And he called out:|fish of the river,|fish of the sea,|come and hear the word of God,|since the people will not.",.9),
("For a moment,|nothing.|Only the waves.",1.0),
("Then,|the water began to move.",.8),
("Fish came,|more than anyone could count.|They raised their heads out of the water,|in perfect rows:|the smallest near the shore,|the greatest out in the deep.",.8),
("He told them to thank their Maker,|for clean water,|for shelter from storms,|for the fins that carry them.",.6),
("It was a fish,|he reminded them,|that carried Jonah home alive.",.7),
("And as he spoke,|the fish opened their mouths,|and bowed their heads.",.9),
("The town came running to the shore.|And the ones who had laughed|fell silent.",.7),
("They knelt in the sand,|and this time,|they listened.",.9),
("This is a legend,|from the Little Flowers of Saint Francis,|written down a century later.",.7),
("Anthony died at thirty-five.|Within a year,|he was declared a saint.",.7),
("The town closed its doors to him.|The sea did not.|And when the fish came to listen,|so,|at last,|did the people.",2.5)]
GAP={(0,1):.3,(9,1):.45,(19,1):.35,(19,3):.25,(19,4):.25}
SUB=[('Rimini','Rimmeenee'),('Padua','Padjua'),('Fernando','Fernando'),('Adriatic','Ayдriatic'.replace('д','d'))]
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
