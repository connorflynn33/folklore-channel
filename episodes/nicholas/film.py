# film.py stills out.jpg t t t ... | film.py render outdir scene scene ... | film.py info
import sys,base64,subprocess,os,io,threading,http.server,functools,json,time
from playwright.sync_api import sync_playwright
from PIL import Image
root=os.path.abspath('../..');here=os.path.relpath('.',root)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=root));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page();pg.set_default_timeout(0);pg.on('console',lambda m:'GPU stall' in m.text or print('>',m.text[:400]));pg.on('pageerror',lambda e:print('ERR',str(e)[:900]))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/{here}/index.html');pg.wait_for_function('window.ready',timeout=60000)
    sc=pg.evaluate('scenes');F=30;fr=lambda t:round(t*F);m=sys.argv[1]
    if m=='info':print([(i,round(a,2),round(b,2)) for i,(a,b) in enumerate(sc)]);json.dump(dict(scenes=sc,knocks=pg.evaluate('KN'),total=pg.evaluate('total')),open('cues.json','w'))
    if m=='stills':
        I=[]
        for t in sys.argv[3:]:
            z=time.time();I.append(Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f'jpg({t})')))));print(t,round(time.time()-z,2),end=' ',flush=True)
        n=min(5,len(I));w,h=(432,768) if len(I)>3 else (720,1280);S=Image.new('RGB',(w*n,h*((len(I)+n-1)//n)))
        for i,im in enumerate(I):S.paste(im.resize((w,h)),(i%n*w,i//n*h))
        S.save(sys.argv[2],quality=90)
    if m=='render':
        os.makedirs(sys.argv[2],exist_ok=True)
        for i in map(int,sys.argv[3:]):
            o=f'{sys.argv[2]}/s{i:02d}.mp4'
            if os.path.exists(o):continue
            a,c=fr(sc[i][0]),fr(sc[i][1]);z=time.time()
            f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-g','30','-video_track_timescale','15360',f'{sys.argv[2]}/tmp{i}.mp4'],stdin=subprocess.PIPE)
            for n in range(a,c):f.stdin.write(base64.b64decode(pg.evaluate(f'jpg({(n+.01)/F})')))
            f.stdin.close()
            if f.wait()==0:os.rename(f'{sys.argv[2]}/tmp{i}.mp4',o)
            print('scene',i,c-a,'frames',round(time.time()-z),'s',flush=True)
    b.close()
