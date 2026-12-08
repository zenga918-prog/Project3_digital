Lucky Charms — website source (version 4)

index.html      (made by build.py) the whole website in one file; open it in a browser
src/            the website code: styles, stories, explore, play, home (views.js) ...
src/charm.js    the six pouch shapes (classic, arch, ema, gourd, round, sachet) and six knots (Play)
src/history.js  the History page: two plain parts, History & Meaning (three shrine photos) and Everyday Use (bag, gift box and stand photos), under a header like Explore's (a clover and a butterfly); no numbers, no sources list
hphotos.js      the eight real photographs on the History page, resized and embedded; keep it next to build.py
src/shapes2.js  the nine new illustrations (gourd, cherry blossom, plum blossom, leaves, four-leaf clover, deer, cat, butterfly, fish)
shapes.js       the three original flowers, the knot and the pouch outline
images.js       all pictures packed into one file; the website is built from this one
images/         the same pictures, one file each, for viewing or reuse
mkshapes.py     the script that draws the new shapes and writes src/shapes2.js (python3 mkshapes.py)
trace_ref.py    traces the deer, clover and fish from ref3.png into traced.json (needs numpy and opencv); mkshapes.py reads traced.json
build.py        joins everything into index.html:  python3 build.py

To change something: edit a file in src/, run  python3 build.py,  open the new index.html.
Keep images.js next to build.py; without it the pictures disappear.
