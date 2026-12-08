"""Draws the new flat illustrations (traced from motifs on real omamori) as single SVG path strings.
Every shape lives in a -50..50 box, like the three flowers. Parts are unioned by drawing them all in the same direction
(non-zero fill); holes are drawn in the opposite direction."""
import math, json

K = 0.5522847498

def rot(p, a):
    c, s = math.cos(a), math.sin(a)
    return (p[0]*c - p[1]*s, p[0]*s + p[1]*c)

class P:  # a closed path made of cubic segments: [(p0), (c1,c2,p1), ...]; segs[i] goes from pts[i] to pts[i+1]
    def __init__(self, start, segs):
        self.start = start; self.segs = segs
    def map(self, f):
        return P(f(self.start), [(f(a), f(b), f(c)) for a, b, c in self.segs])
    def flat(self, n=12):
        pts = [self.start]; cur = self.start
        for a, b, c in self.segs:
            for i in range(1, n+1):
                t = i/n; u = 1-t
                pts.append((u**3*cur[0]+3*u*u*t*a[0]+3*u*t*t*b[0]+t**3*c[0], u**3*cur[1]+3*u*u*t*a[1]+3*u*t*t*b[1]+t**3*c[1]))
            cur = c
        return pts
    def area(self):
        pts = self.flat(); s = 0
        for i in range(len(pts)):
            x1, y1 = pts[i]; x2, y2 = pts[(i+1) % len(pts)]; s += x1*y2 - x2*y1
        return s/2
    def reversed(self):
        # walk backwards
        pts = [self.start] + [c for _, _, c in self.segs]
        segs = []
        for i in range(len(self.segs)-1, -1, -1):
            a, b, c = self.segs[i]
            segs.append((b, a, pts[i]))
        return P(pts[-1], segs)
    def d(self):
        f = lambda p: f"{p[0]:.2f} {p[1]:.2f}"
        return "M" + f(self.start) + "".join(f" C{f(a)} {f(b)} {f(c)}" for a, b, c in self.segs) + "Z"

def outer(p): return p if p.area() > 0 else p.reversed()
def hole(p):  return p if p.area() < 0 else p.reversed()

def ellipse(cx, cy, rx, ry, a=0):
    k = K
    pts = [(rx, 0), (rx, ry*k), (rx*k, ry), (0, ry)]
    # four quarter arcs, clockwise on screen (y down)
    q = [((rx, 0), (rx, k*ry), (k*rx, ry), (0, ry)), ((0, ry), (-k*rx, ry), (-rx, k*ry), (-rx, 0)),
         ((-rx, 0), (-rx, -k*ry), (-k*rx, -ry), (0, -ry)), ((0, -ry), (k*rx, -ry), (rx, -k*ry), (rx, 0))]
    f = lambda p: (rot(p, a)[0]+cx, rot(p, a)[1]+cy)
    return P(f(q[0][0]), [(f(s[1]), f(s[2]), f(s[3])) for s in q])

def circle(cx, cy, r): return ellipse(cx, cy, r, r)

def smooth(pts, t=0.5):
    """closed Catmull-Rom spline through pts -> cubic segments"""
    n = len(pts); segs = []
    for i in range(n):
        p0, p1, p2, p3 = pts[(i-1) % n], pts[i], pts[(i+1) % n], pts[(i+2) % n]
        c1 = (p1[0]+(p2[0]-p0[0])*t/3*1.0, p1[1]+(p2[1]-p0[1])*t/3*1.0)
        c2 = (p2[0]-(p3[0]-p1[0])*t/3*1.0, p2[1]-(p3[1]-p1[1])*t/3*1.0)
        segs.append((c1, c2, p2))
    return P(pts[0], segs[:-1] + [(segs[-1][0], segs[-1][1], pts[0])]) if False else P(pts[0], [segs[i] for i in range(n)])

def rpoly(pts, r):
    """polygon with rounded corners (radius r)"""
    n = len(pts); segs = []; start = None; cur = None
    def lerp(a, b, t): return (a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t)
    out = []
    for i in range(n):
        a, b, c = pts[i-1], pts[i], pts[(i+1) % n]
        la = math.dist(a, b); lc = math.dist(b, c)
        ta = min(r/la, .5); tc = min(r/lc, .5)
        p_in = lerp(b, a, ta); p_out = lerp(b, c, tc)
        out.append((p_in, b, p_out))
    start = out[0][2]
    segs = []
    cur = start
    for i in range(1, n+1):
        p_in, b, p_out = out[i % n]
        # straight line cur -> p_in
        segs.append((lerp(cur, p_in, 1/3), lerp(cur, p_in, 2/3), p_in))
        # corner curve p_in -> p_out via control at b
        c1 = lerp(p_in, b, 2/3); c2 = lerp(p_out, b, 2/3)
        segs.append((c1, c2, p_out)); cur = p_out
    return P(start, segs)

def ribbon(center, widths, cap=True):
    """a stroke of varying width along a polyline-ish centreline, as a smooth closed shape"""
    # resample the centreline with Catmull-Rom for smoothness
    pts = []
    n = len(center)
    for i in range(n-1):
        p0 = center[max(i-1, 0)]; p1 = center[i]; p2 = center[i+1]; p3 = center[min(i+2, n-1)]
        for j in range(6):
            t = j/6
            t2, t3 = t*t, t*t*t
            x = .5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3)
            y = .5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)
            w = widths[i]+(widths[i+1]-widths[i])*t
            pts.append((x, y, w))
    pts.append((center[-1][0], center[-1][1], widths[-1]))
    L, R = [], []
    for i, (x, y, w) in enumerate(pts):
        a = pts[max(i-1, 0)]; b = pts[min(i+1, len(pts)-1)]
        dx, dy = b[0]-a[0], b[1]-a[1]; l = math.hypot(dx, dy) or 1
        nx, ny = -dy/l, dx/l
        L.append((x+nx*w/2, y+ny*w/2)); R.append((x-nx*w/2, y-ny*w/2))
    # round end caps
    e = pts[-1]; s = pts[0]
    def capmid(p, q, sign):
        dx, dy = p[0]-q[0], p[1]-q[1]; l = math.hypot(dx, dy) or 1
        return (p[0]+dx/l*p[2]*.5*sign, p[1]+dy/l*p[2]*.5*sign)
    ring = L + ([capmid(pts[-1], pts[-2], 1)] if cap else []) + R[::-1] + ([capmid(pts[0], pts[1], 1)] if cap else [])
    return smooth(ring, .9)

def union(parts, holes=()):
    return [outer(p) for p in parts] + [hole(h) for h in holes]

def bbox(paths):
    xs, ys = [], []
    for p in paths:
        for x, y in p.flat(): xs.append(x); ys.append(y)
    return min(xs), min(ys), max(xs), max(ys)

def fit(paths, size=96, keep=None):
    x0, y0, x1, y1 = keep or bbox(paths)
    s = size/max(x1-x0, y1-y0); cx, cy = (x0+x1)/2, (y0+y1)/2
    f = lambda p: ((p[0]-cx)*s, (p[1]-cy)*s)
    return [p.map(f) for p in paths]

def mirror(p): return p.map(lambda q: (-q[0], q[1]))
def place(p, dx=0, dy=0, a=0, s=1, ox=0, oy=0):
    def f(q):
        x, y = (q[0]-ox)*s, (q[1]-oy)*s
        x, y = rot((x, y), a)
        return (x+ox+dx, y+oy+dy)
    return p.map(f)

SH = {}

# ---- gourd (hyotan): two bulbs joined at a waist, a curled stem and a shine
gourd = [ellipse(0, -22, 16.5, 16), ellipse(0, 17, 27, 27.5),
         ribbon([(0,-36),(2,-46),(9,-51)], [5.5, 4.4, 3.2])]
gourd_h = [ellipse(-13, 19, 3.8, 10, .2)]
SH['gourd'] = fit(union(gourd, gourd_h))

# ---- sakura: five notched petals round a centre
def petal():
    return P((0,-5), [((-13,-12),(-31,-30),(-15,-48)), ((-9,-51),(-3.5,-48),(0,-37)), ((3.5,-48),(9,-51),(15,-48)), ((31,-30),(13,-12),(0,-5))])
sak = [place(petal(), a=i*2*math.pi/5) for i in range(5)]
SH['sakura'] = fit(union(sak+[circle(0, 0, 9)], [circle(0, 0, 3.6)]))

# ---- ume (plum): five round petals
ume = [circle(*rot((0,-26), i*2*math.pi/5), 17) for i in range(5)]
SH['ume'] = fit(union(ume, [circle(0, 0, 5)]))

# ---- leaf sprig: three round leaves on a stem (like the sprig on the pink musubi charm)
def leaf(L=40, W=15):
    return P((0,0), [((W*1.5,-L*.25),(W*1.35,-L*.8),(0,-L)), ((-W*1.35,-L*.8),(-W*1.5,-L*.25),(0,0))])
lf = [place(leaf(42, 14), dy=0), place(leaf(35, 12.5), dy=13, a=-1.12), place(leaf(35, 12.5), dy=13, a=1.12),
      ribbon([(0,48),(0,28),(0,10)], [5.5, 5, 4.2])]
SH['leaf'] = fit(union(lf))

# ---- four-leaf clover (from the clover charm; the little rabbit in the middle is left out): four notched heart leaves, a curled stem
def clover_leaf():
    base = rpoly([(0,-3), (18.8,-24.8), (10.5,-32), (-10.5,-32), (-18.8,-24.8)], 2.5)
    return [place(p, dy=-2) for p in (base, circle(-10.5, -32, 11), circle(10.5, -32, 11))]
stem = ribbon([(0,2),(0,28),(1,44),(-4,54),(-13,57),(-20,52),(-17,46),(-11,48)], [6, 5.6, 5, 4.6, 4.2, 3.9, 3.6, 3.2])
SH['clover'] = fit(union([place(p, a=math.radians(d)) for d in (45, 135, 225, 315) for p in clover_leaf()] + [circle(0, 0, 7), stem]))

# ---- little fish (a koi / goldfish, the lucky fish): a chubby body, a forked round tail, two small fins and an eye
fish = [ellipse(-6, 2, 29, 21),
        smooth([(16,-3),(27,-11),(37,-23),(47,-22),(48,-11),(39,0),(48,12),(47,23),(37,22),(27,11),(16,6)], .8),
        smooth([(-14,-15),(-6,-29),(8,-29),(14,-14)], .8),
        smooth([(-12,16),(-7,28),(4,28),(8,16)], .8)]
SH['fish'] = fit(union(fish, [circle(-21, -3, 3.8)]))

# ---- cat: sitting, facing front, with one smooth rounded body (a pear, wide and round at the bottom)
def pear(top=-18, bot=48, w_neck=12, w_max=25, k=.62):
    ys = bot-top; right = []
    for i in range(14):                                   # neck -> widest point, eased
        u = i/14; e = u*u*(3-2*u)
        right.append((w_neck+(w_max-w_neck)*e, top+ys*k*u))
    for i in range(0, 11):                                # then a round bottom
        ph = i/10*math.pi/2
        right.append((w_max*math.cos(ph), top+ys*(k+(1-k)*math.sin(ph))))
    right[-1] = (0.01, bot)
    left = [(-x, y) for x, y in right[::-1][1:-1]]
    return smooth(right + left, .55)
head = ellipse(0, -25, 19.5, 15.5)
ears = [rpoly([(-17,-30),(-16,-52),(-1,-40)], 7), rpoly([(17,-30),(16,-52),(1,-40)], 7)]
body = pear()
tail = ribbon([(12,41),(28,47),(44,40),(46,21)], [9.5, 9, 7.6, 6.4], cap=False); tail_tip = circle(46, 21, 3.2)
cat_h = [circle(-7.5, -26, 3), circle(7.5, -26, 3), ribbon([(0,33),(0,44)], [2.6, 2.6])]
SH['cat'] = fit(union([head] + ears + [body, tail, tail_tip], cat_h))

# ---- butterfly
def wing_up():  return smooth([(2,-4),(9,-22),(24,-39),(41,-40),(47,-26),(38,-7),(15,2)], .9)
def wing_lo():  return smooth([(2,2),(20,5),(35,17),(35,34),(22,41),(10,28),(3,12)], .9)
bf = [wing_up(), mirror(wing_up()), wing_lo(), mirror(wing_lo()), ellipse(0, 1, 4.6, 21),
      ribbon([(0,-17),(-4,-30),(-13,-42)], [2.6, 2.2, 1.8]), ribbon([(0,-17),(4,-30),(13,-42)], [2.6, 2.2, 1.8])]
bf_h = [circle(28,-25,5.2), circle(-28,-25,5.2), circle(23,24,3.6), circle(-23,24,3.6)]
SH['butterfly'] = fit(union(bf, bf_h))

OUT = {k: " ".join(p.d() for p in v) for k, v in SH.items()}
import os
_tr = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'traced.json')
if os.path.exists(_tr): OUT.update(json.load(open(_tr)))        # the deer, the clover and the fish, traced from the reference picture

ORDER = ['radial', 'four', 'five', 'sakura', 'ume', 'gourd', 'leaf', 'clover', 'deer', 'cat', 'butterfly', 'fish']   # the 12 shapes in Play
COLORS = dict(gourd='pink', sakura='blue', ume='lime', leaf='blue', clover='blue', deer='pink', cat='blue', butterfly='pink', fish='pink')
NAMES = dict(radial='radial flower', four='four-lobed flower', five='five-lobed flower', sakura='cherry blossom', ume='plum blossom',
             gourd='gourd', leaf='leaves', clover='four-leaf clover', deer='deer', cat='cat', butterfly='butterfly', fish='fish')

def shapes_js():
    body = ",".join('%s:{d:"%s"}' % (k, OUT[k]) for k in COLORS)
    return ('/* the extra flat illustrations, traced from motifs on real omamori and sachets (drawn by mkshapes.py) */\n'
            'Object.assign(SHAPES,{%s});\n' % body +
            'Object.assign(DEF_COL,{%s});\n' % ",".join('%s:COL.%s' % kv for kv in COLORS.items()) +
            'const ALLK=[%s];\n' % ",".join("'%s'" % k for k in ORDER) +
            'const SHAPE_NAME={%s};\n' % ",".join("%s:'%s'" % kv for kv in NAMES.items()))

if __name__ == '__main__':
    import os
    here = os.path.dirname(os.path.abspath(__file__))
    json.dump(OUT, open(os.path.join(here, 'shapes_new.json'), 'w'))
    open(os.path.join(here, 'src', 'shapes2.js'), 'w').write(shapes_js())
    for k, v in OUT.items(): print(k, len(v))
