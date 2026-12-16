"""Run from sem-gallery root with NumPy, SciPy and Pillow. No key used."""
from pathlib import Path
import numpy as np
from scipy import ndimage as ndi
from PIL import Image
import base64,json,csv,io

def features(g,m,offsets):
    tissue=m==2
    jumps=[]
    for t,a,b in [(tissue,m,g),(tissue.T,m.T,g.T)]:
        y,x=np.nonzero(t[:,3:-4]!=t[:,4:-3])
        x+=3
        keep=(a[y,x-3]==a[y,x])&(a[y,x+4]==a[y,x+1])
        x,y=x[keep],y[keep]
        jumps.extend(abs(b[y,x]-b[y,x+1]))
    align=float(np.mean(jumps)) if jumps else -1.
    specimen=(m>0)&(m<4)
    y,x=np.nonzero(ndi.binary_dilation(specimen)&~specimen)
    smooth=ndi.gaussian_filter(specimen.astype(float),4)
    dy,dx=(d[y,x] for d in np.gradient(smooth))
    norm=np.maximum(np.hypot(dx,dy),1e-9)
    def jump(distance):
        yy=np.rint(distance*dy/norm).astype(int)
        xx=np.rint(distance*dx/norm).astype(int)
        ok=(y>=abs(yy))&(y+abs(yy)<m.shape[0])&(x>=abs(xx))&(x+abs(xx)<m.shape[1])
        a,b=(y+yy)[ok],(x+xx)[ok]
        c,d=(y-yy)[ok],(x-xx)[ok]
        valid=specimen[a,b]&~specimen[c,d]
        return float(np.median(abs(g[a,b]-g[c,d])[valid])) if valid.any() else 0.
    return [align,*[jump(i) for i in [5,13,*offsets]]]

def run():
    meta=json.loads(Path('gallery/pixels.js').read_text().split('=',1)[1])
    scores={(r['image_id'],r['label']):r for r in csv.DictReader(open('gallery/scores.csv'))}
    pitch=float(np.median([v[0] for v in meta.values()]))
    with open('scale.csv','w',newline='') as f:
        w=csv.writer(f)
        w.writerow('image slot nm near far x y alignment fixedNear fixedFar scaledNear scaledFar fixedB scaledB vacuum peer fixedScore scaledScore'.split())
        for j,(k,(nm,_,_rows)) in enumerate(meta.items()):
            im=np.array(Image.open('native/'+k+'.png'))
            lo,hi=np.percentile(im,[1,99])
            g=np.clip((im.astype(float)-lo)/max(hi-lo,1),0,1)
            enc=json.loads(Path('layers',k+'.js').read_text().split(',',1)[1].strip().rstrip(';)'))
            masks=np.stack([np.asarray(Image.open(io.BytesIO(base64.b64decode(enc[s])))) for s in 'ABCD'])
            hot=(masks.min(0)!=masks.max(0)).reshape(16,64,24,64).sum((1,3))
            y,x=np.unravel_index(hot.argmax(),hot.shape)
            offsets=[max(1,round(i*pitch/nm)) for i in (5,13)]
            v=np.array([features(g,m,offsets) for m in masks])
            b=v[:,1:].reshape(4,2,2).mean(2)
            b=np.where(v[:,0:1]>=0,(b+v[:,0:1])/2,b)
            b=50*(b-b.min(0))/np.where(np.ptp(b,axis=0)>0,np.ptp(b,axis=0),1)
            for i,s in enumerate('ABCD'):
                r=scores[k,s]
                u,p=float(r['vacuum']),float(r['peer'])
                if abs(b[i,0]-float(r['boundary']))>1e-5:print('diff',k,s,b[i,0],r['boundary'],flush=True)
                w.writerow([k,s,nm,*offsets,x*64+32,y*64+32,*v[i],*b[i],u,p,*(b[i]+u+p)])
            if j%20==0:print(j,flush=True);f.flush()
if __name__=='__main__':run()
