import numpy as np, wave, re, json, sys
script = open(sys.argv[1]).read() if len(sys.argv)>1 else open('script.txt').read()
w=wave.open('voice.wav');sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
h=sr//100;n=len(a)//h;db=20*np.log10(np.sqrt((a[:n*h].reshape(n,h)**2).mean(1))+1e-9)
sil=db<-38
# speech segments separated by silences >= 0.15s
segs=[];i=0
while i<n:
    if not sil[i]:
        j=i
        while j<n:
            if sil[j]:
                k=j
                while k<n and sil[k]: k+=1
                if k-j>=15 or k==n: break
                j=k
            else: j+=1
        segs.append([i/100,j/100]); i=j
    else: i+=1
segs=[s for s in segs if s[1]-s[0]>0.08]
print(len(segs),'segs'); print([(round(a,2),round(b,2)) for a,b in segs])
phr=[p.strip() for p in re.split(r'(?<=[,.?!:])\s+|(?<=\.\.\.)\s+',script.replace('\n',' ')) if p.strip()]
def syl(t):
    t=t.lower(); return max(1,len(re.findall(r'[aeiouáéíóúâêôãõày]+',t)))
S=[syl(p) for p in phr]; endS=[p.endswith(('.','?','!','...',':')) for p in phr]
tot=sum(b-a for a,b in segs); rate=tot/sum(S)
P=len(phr); G=len(segs); INF=1e9
D=np.full((G+1,P+1),INF); B={}
D[0,0]=0
for g in range(G):
  for p in range(P):
    if D[g,p]>=INF: continue
    for dg in range(1,5):
      if g+dg>G: break
      dur=segs[g+dg-1][1]-segs[g][0]
      gap=sum(segs[k+1][0]-segs[k][1] for k in range(g,g+dg-1))
      for dp in range(1,7):
        if p+dp>P: break
        sy=sum(S[p:p+dp]); c=(np.log((dur-gap*0.5)/(sy*rate)))**2*sy
        c+=3*sum(endS[p:p+dp-1])  # sentence end inside a segment
        c+=4*(dg-1)               # pause inside a phrase group
        if D[g,p]+c<D[g+dg,p+dp]: D[g+dg,p+dp]=D[g,p]+c; B[(g+dg,p+dp)]=(g,p)
g,p=G,P; groups=[]
while (g,p)!=(0,0):
  g0,p0=B[(g,p)]; groups.append((g0,g,p0,p)); g,p=g0,p0
groups.reverse()
out=[];words=[]
for g0,g1,p0,p1 in groups:
  t0,t1=segs[g0][0],segs[g1-1][1]
  sy=sum(S[p0:p1]); t=t0
  # inside a group: distribute by syllables, with the inner silences placed at phrase ends where possible
  for k in range(p0,p1):
    d=(t1-t0)*S[k]/sy; out.append({'text':phr[k],'start':round(t,3),'end':round(t+d,3)})
    ws=phr[k].split(); wsy=[syl(x) for x in ws]; tt=t
    for x,s in zip(ws,wsy):
      dd=d*s/sum(wsy); words.append({'w':x,'start':round(tt,3),'end':round(tt+dd,3)}); tt+=dd
    t+=d
for o in out: print('%6.2f %6.2f  %s'%(o['start'],o['end'],o['text']))
json.dump(out,open('work/phrases.json','w'),ensure_ascii=False,indent=1)
json.dump(words,open('work/words.json','w'),ensure_ascii=False,indent=1)
print('cost',D[G,P],'frames',round(len(a)/sr*30))
