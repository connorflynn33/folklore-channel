import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("Four armed knights|walked into a cathedral at dusk.|The monks ran to bar the doors.|The archbishop told them:|open them.",.9),
("Canterbury,|England.|The twenty-ninth of December,|eleven seventy.",.7),
("His name was Thomas Becket.|Once,|he was the king's chancellor,|and his best friend.",.6),
("Then King Henry the Second made him Archbishop of Canterbury,|sure that Thomas would do as he was told.",.7),
("He didn't.|Under his robes,|he wore a rough hair shirt.|He stood up for the Church,|even against the king,|and spent six years in exile.",.7),
("When he came home,|the people cheered.|The king,|in France,|flew into a rage.",.6),
("The story says he cried:|will no one rid me|of this turbulent priest?|No one knows|if he really said it.",.7),
("Four of his knights|crossed the sea.",.6),
("That evening,|the monks were singing vespers.|Then they heard armour|in the cloister.",.7),
("They begged Thomas to hide.|They tried to bolt the doors.|He told them:|a house of prayer|must not become a fortress.",.8),
("The knights burst in.|Where is Thomas Becket,|traitor to the king?",.6),
("And he stepped out of the shadows.|Here I am.|No traitor.|A priest.",.9),
("They ordered him|to give in to the king.|He would not.",.7),
("A clerk named Edward Grim|stood at his side,|and was wounded trying to shield him.",.6),
("Thomas bowed his head|and said:|for the name of Jesus,|and the protection of the Church,|I am ready to embrace death.",1.0),
("And there,|on the cathedral floor,|the knights struck him down.",1.0),
("Within three years,|the Pope declared him a saint.",.6),
("And King Henry himself|walked barefoot through Canterbury|to do penance at his tomb.",.8),
("The king had four swords.|The priest had only a door|he would not lock.|And it is the priest|the world remembers.",2.5)]
GAP={(0,4):.3,(11,1):.35,(11,2):.3,(14,2):.3,(18,1):.3,(18,3):.3}
SUB=[('eleven seventy','eleven seventy'),('Becket','Beckit'),('vespers','vespuz'),('armour','armor')]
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
