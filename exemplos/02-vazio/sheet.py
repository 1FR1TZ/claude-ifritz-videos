import sys,glob,cv2,numpy as np
fs=sorted(glob.glob(sys.argv[1]+'/*.jpg')); cols=int(sys.argv[3]) if len(sys.argv)>3 else 6
ims=[]
for f in fs:
    im=cv2.resize(cv2.imread(f),(270,480)); cv2.putText(im,f.split('/')[-1][1:5],(6,22),0,0.6,(255,255,255),2); ims.append(im)
while len(ims)%cols: ims.append(np.zeros_like(ims[0]))
rows=[np.hstack(ims[i:i+cols]) for i in range(0,len(ims),cols)]
cv2.imwrite(sys.argv[2],np.vstack(rows),[cv2.IMWRITE_JPEG_QUALITY,88])
