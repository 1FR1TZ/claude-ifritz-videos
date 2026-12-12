import sys, numpy as np, wave, subprocess
SR=48000
def load(p):
    d=subprocess.run(['ffmpeg','-v','error','-i',p,'-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(d,np.float32).astype(np.float64)
def grms(x):
    b=int(0.05*SR); m=len(x)//b; r=np.sqrt((x[:m*b].reshape(m,b)**2).mean(1)); db=20*np.log10(r+1e-12)
    g=r[db>db.max()-40]; return np.sqrt((g**2).mean())
v,mu,sf=(load(p) for p in sys.argv[1:4])
n=len(v); mu=np.pad(mu,(0,max(0,n-len(mu))))[:n]; sf=np.pad(sf,(0,max(0,n-len(sf))))[:n]
rv=grms(v); mu*=0.5*rv/grms(mu); sf*=0.5*rv/grms(sf)
cap=0.7*np.abs(v).max()
if np.abs(sf).max()>cap: sf*=cap/np.abs(sf).max()
db=lambda a,b:20*np.log10(a/b)
print('music vs voice %.1f dB | sfx vs voice %.1f dB | sfx peak/voice peak %.2f'%(db(grms(mu),rv),db(grms(sf),rv),np.abs(sf).max()/np.abs(v).max()))
m=v+mu+sf
w=wave.open('mix.wav','wb');w.setnchannels(1);w.setsampwidth(4);w.setframerate(SR)
w.writeframes((np.clip(m/ max(1,np.abs(m).max()),-1,1)*2147483647).astype(np.int32).tobytes());w.close()
