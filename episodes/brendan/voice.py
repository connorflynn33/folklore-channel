import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("A boat full of monks lit a fire on an island.|Then the island began to move.",1.0),
("Ireland.|The sixth century.",.8),
("An abbot named Brendan|set out across the open ocean,|to find the land God promised to the saints.",.8),
("His boat was wicker,|covered in oxhide tanned with oak bark,|its seams sealed with tar.",.8),
("For weeks, Brendan and his brothers|went where the wind took them,|singing the hours of prayer|on the empty sea.",.9),
("On Holy Saturday,|they reached a strange black island.|No grass.|No sand.|Hardly a stick of wood.",.8),
("The brothers climbed out,|and prayed all night on the stones.|But Brendan stayed in the boat.",.8),
("At dawn he sang Mass.|Then the monks hung a cauldron over a fire,|to cook their Easter meal.",.8),
("The water began to boil.|And the ground beneath them|rose like a wave.",.6),
("The island was moving!",.6),
("They ran for the boat.|Brendan pulled them in, one by one.|And they pushed off.",.8),
("Behind them, the island swam away,|with their fire still burning on its back,|two miles out to sea.",.9),
("The brothers were shaking.|But Brendan only smiled.",.7),
("That was no island, he told them.|It is a fish,|the greatest that swims in the ocean.",.7),
("Its name is Jasconius.|Day and night it tries to bring its tail to its head.|And it never can,|because it is so long.",.9),
("And the story says,|every Easter after,|the great fish came back,|so the monks could sing Mass on its back.",.9),
("This is a legend,|written down centuries after Brendan died.|No one knows how far he truly sailed.",.6),
("Because Brendan's ocean was never empty.|Even the ground beneath his feet|was alive,|and carrying him on.",2.6)]
GAP={(0,0):.4,(1,0):.4,(5,0):.3,(5,1):.35,(5,2):.3,(5,3):.3,(8,0):.35,(10,0):.25,(10,1):.3,(12,0):.4,(13,0):.3,(14,0):.35,(14,1):.3,(16,0):.3,(17,0):.4,(17,2):.3}
SUB=[]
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
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.08,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
