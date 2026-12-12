import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line
L=[
("A cloak full of roses,|in December.|And on it,|an image|believers say|no human hand painted.",1.8),
("Mexico,|December, 1531.",.7),
("Juan Diego, a poor Indigenous farmer,|was walking to Mass at dawn,|past the hill of Tepeyac.",.7),
("A voice called him by name.|Juanito.",.8),
("On the hilltop stood a young woman,|shining like the sun.|She said she was the Virgin Mary,|and asked for a church on that hill.",.8),
("The bishop, Juan de Zumarraga,|did not believe him.|Bring me a sign,|he said.",.9),
("Then Juan Diego's uncle fell gravely ill.|Rushing for a priest,|Juan Diego went around the hill|to slip past the Lady.",.6),
("She came down|and met him anyway.",.8),
("Am I not here,|I, who am your mother?|Your uncle is already well.|Go up the hill,|and pick the flowers.",.8),
("On frozen rock,|in December,|he found roses.|Wet with dew.",.8),
("He carried them in his tilma,|a rough cloak of agave fiber,|to the bishop.",.7),
("He opened the cloak.|The roses spilled to the floor.",.6),
("But the bishop was not looking at the roses.|On the cloak|was the Lady herself.|And he fell to his knees.",1.3),
("The story comes from the Nican Mopohua,|published in Nahuatl in 1649.|Historians still debate it.",.7),
("But the cloak is real.|It hangs in Mexico City,|and millions come to see it every year.",.8),
("And to each of them,|she still says the same thing.",.8),
("Am I not here,|I, who am your mother?",2.4)]
GAP={(0,0):.3,(0,2):.2,(0,3):.12,(3,0):.5,(9,2):.4,(11,0):.45,(12,2):.6,(15,1):.6}
SUB=[('Juanito','Wahneeto'),('Juan Diego','Wahn Deeaygo'),('Juan de','Wahn day'),('Tepeyac','Teh-peh-yahk'),('Zumarraga','Soomahrahgah'),('1531','fifteen thirty-one'),('1649','sixteen forty-nine'),('Nican Mopohua','Neekahn Mohpohwah'),('Nahuatl','Nahwatl'),('tilma','teelma')]
pit=.97;sr=24000;LEAD=1.0
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for s,g in L:
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        a,_=k.create(ph,is_phonemes=True,voice='bm_george',speed=1.1,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
