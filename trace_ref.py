"""Traces the deer, the clover and the fish from the reference picture (ref3.png) into outlines -> traced.json.
Every outline is a closed polyline; outers wind one way and holes the other, so the fill rule keeps the holes open."""
import cv2, json, numpy as np, os
here = os.path.dirname(os.path.abspath(__file__))

def trace(img, x0, x1, name):
    sub = img[:, x0:x1].astype(int)
    bg = np.array([242, 249, 252])                                   # cream, BGR
    mask = (np.abs(sub - bg).sum(axis=2) > 90).astype(np.uint8)*255
    mask = cv2.GaussianBlur(mask, (0, 0), 1.6); mask = ((mask > 127)*255).astype(np.uint8)
    cs, hier = cv2.findContours(mask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    polys = []
    for i, c in enumerate(cs):
        if cv2.contourArea(c) < 30: continue
        a = cv2.approxPolyDP(c, .9, True)[:, 0, :].astype(float)
        polys.append((a, hier[0][i][3] == -1))
    xs = np.concatenate([a[:, 0] for a, o in polys if o]); ys = np.concatenate([a[:, 1] for a, o in polys if o])
    s = 96/max(xs.max()-xs.min(), ys.max()-ys.min()); cx, cy = (xs.max()+xs.min())/2, (ys.max()+ys.min())/2
    out = []
    for a, is_outer in polys:
        q = [((x-cx)*s, (y-cy)*s) for x, y in a]
        ar = sum(q[i][0]*q[(i+1) % len(q)][1]-q[(i+1) % len(q)][0]*q[i][1] for i in range(len(q)))/2
        if (ar > 0) != is_outer: q = q[::-1]
        out.append("M" + " L".join(f"{x:.2f} {y:.2f}" for x, y in q) + "Z")
    print(name, len(polys), 'contours', sum(len(o) for o in out), 'chars')
    return " ".join(out)

img = cv2.imread(os.path.join(here, 'ref3.png'))
json.dump({'deer': trace(img, 150, 780, 'deer'), 'clover': trace(img, 800, 1330, 'clover'), 'fish': trace(img, 1350, 2040, 'fish')}, open(os.path.join(here, 'traced.json'), 'w'))
