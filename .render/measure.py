import zlib, struct, sys

def load(p):
    d = open(p,'rb').read()
    pos, idat, w=h=None, b'', None
    pos = 8; w=h=None; bd=ct=None
    while pos < len(d):
        ln = struct.unpack('>I', d[pos:pos+4])[0]
        typ = d[pos+4:pos+8]
        data = d[pos+8:pos+8+ln]
        if typ==b'IHDR':
            w,h,bd,ct = struct.unpack('>IIBB', data[:10])
        elif typ==b'IDAT':
            idat += data
        elif typ==b'IEND':
            break
        pos += 12+ln
    raw = zlib.decompress(idat)
    ch = {0:1,2:3,3:1,4:2,6:4}[ct]
    stride = w*ch
    out = bytearray(h*stride)
    prev = bytearray(stride)
    i=0
    for y in range(h):
        f = raw[i]; i+=1
        line = bytearray(raw[i:i+stride]); i+=stride
        if f==1:
            for x in range(ch,stride): line[x]=(line[x]+line[x-ch])&255
        elif f==2:
            for x in range(stride): line[x]=(line[x]+prev[x])&255
        elif f==3:
            for x in range(stride):
                a = line[x-ch] if x>=ch else 0
                line[x]=(line[x]+((a+prev[x])>>1))&255
        elif f==4:
            for x in range(stride):
                a = line[x-ch] if x>=ch else 0
                b = prev[x]
                c = prev[x-ch] if x>=ch else 0
                pp=a+b-c
                pa,pb,pc=abs(pp-a),abs(pp-b),abs(pp-c)
                pr = a if (pa<=pb and pa<=pc) else (b if pb<=pc else c)
                line[x]=(line[x]+pr)&255
        out[y*stride:(y+1)*stride]=line
        prev=line
    return w,h,ch,out

def bbox(p, x0,y0,x1,y1, thr=140):
    w,h,ch,px = load(p)
    minx,miny,maxx,maxy = 10**9,10**9,-1,-1
    for y in range(max(0,y0), min(h,y1)):
        row = y*w*ch
        for x in range(max(0,x0), min(w,x1)):
            o = row+x*ch
            lum = (px[o]*299+px[o+1]*587+px[o+2]*114)//1000
            if lum < thr:
                if x<minx: minx=x
                if x>maxx: maxx=x
                if y<miny: miny=y
                if y>maxy: maxy=y
    return (minx,miny,maxx,maxy)

if __name__=='__main__':
    p=sys.argv[1]; a=[int(v) for v in sys.argv[2:6]]
    thr=int(sys.argv[6]) if len(sys.argv)>6 else 140
    print(p, bbox(p,*a,thr=thr))

def bboxlight(p, x0,y0,x1,y1, thr=170):
    w,h,ch,px = load(p)
    minx,miny,maxx,maxy = 10**9,10**9,-1,-1
    for y in range(max(0,y0), min(h,y1)):
        row=y*w*ch
        for x in range(max(0,x0), min(w,x1)):
            o=row+x*ch
            lum=(px[o]*299+px[o+1]*587+px[o+2]*114)//1000
            if lum>thr:
                if x<minx: minx=x
                if x>maxx: maxx=x
                if y<miny: miny=y
                if y>maxy: maxy=y
    return (minx,miny,maxx,maxy)
