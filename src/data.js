const A=n=>IMG[n];
const STORIES=[
  {id:'story-wish',deck:'When do we wish for a little extra luck?',col:'lime',sp:2,title:'How does a wish take shape?',deco:'five',dcol:COL.pink},
  {id:'story-stitched',more:'explore',deck:'From a small surface to a visual language.',col:'pink',sp:4,title:'Stitched Wishes',deco:'radial',dcol:COL.blue},
  {id:'story-tied',more:'explore',deck:'A line becomes a structure, a knot gives it a form.',col:'blue',sp:4,title:'Tied Together',deco:'four',dcol:COL.lime},
  {id:'story-incase',deck:'The things we bring when we cannot be sure.',col:'lime',sp:2,title:'Just in Case',deco:'radial',dcol:COL.blue},
  {id:'story-close',deck:'A wish offered, an object received.',col:'pink',sp:6,title:'Keep It Close',deco:'four',dcol:COL.blue},
];
/* the article: one block per scene; each block is a short run of paragraphs, adapted from the book */
const PROSE={
  'story-wish':[
    ['A wish has no fixed outline. Safety, affection, the hope of doing well: none of these can be folded into a bag or set on a shelf. They are felt rather than seen, and they tend to arrive at the moments when we have the least control, before an exam, a long trip, a hard conversation.',
     'That is the odd thing about asking for luck. The wish is real, but there is nothing to point at.'],
    ['A small piece of cloth changes that. A pouch has an edge, a front and a place for a few words. Once a hope is stitched onto a surface it becomes something you can choose, hold and look at. Nothing about the hope has changed, but now it has a shape.',
     'Two kinds of pouch do this work here. The Japanese omamori belongs to the world of the Shinto shrine, where a request is part of a religious relationship. The Chinese xiangnang is a fragrant cloth pouch, decorated with embroidery and filled with dried flowers or herbs. They look alike and their settings differ, so this project looks at them side by side without turning them into one thing.'],
    ['Then comes the cord. It rises above the cloth, bends into a loop and gathers near the opening, and that small change moves the pouch from the hand to a bag, a backpack, a zip. At a shrine the guidance is to leave an omamori closed, so what you see is its outside: lettering that names the request, thread, and a cord that lets it travel.',
     'Suwa Taisha’s catalogue lists the requests plainly: examination success, traffic safety, health, good relationships. Choosing one means deciding which part of life needs attention.'],
    ['Carried, the charm joins keys, a wallet and a phone. It is small enough to sit among them without becoming the largest thing in the bag, and a familiar cord or patch of colour may be all it takes to recognise it. The request stays specific while its place in the day turns ordinary.',
     'Neither kind of pouch can promise that a wish comes true. What they do is make something invisible part of everyday life, something that can be held, noticed and kept close. A wish does not need a fixed shape, but giving it one changes how we live with it. Give this one a swing.']],
  'story-stitched':[
    ['A small embroidered pouch can be recognised in an instant: the colour, a few characters, some flowers. Looking closer changes the encounter. A flower separates into threads, and the threads into stitches that each lie in their own direction.',
     'Draw a pouch stitch by stitch and an order appears. Here the edge comes first, a row of small stitches that holds the scene inside the shaped outline of the cloth.',
     'From across a room the whole outline arrives first. Nearer the eye, the thread makes that outline less certain: small gaps, changes of direction and reflected light appear inside the shape.'],
    ['Then the flower. Here, a cherry blossom on a dark ground. Every petal is a gathering of fine lines laid side by side, and the centre is filled with small knots of thread.',
     'The V&A describes satin stitch as adjacent flat stitches that fill an area. Flat silk gives sheen, while twisted thread makes a bolder line, so one flower can look soft or crisp depending on how it was stitched.',
     'One part of the surface may be recognised as a flower at once; another only becomes visible when the object is brought closer. The same image is met at several distances.'],
    ['Different areas of stitching can work together to make a scene. In the cat-and-butterfly sachet, dark thread sets the cat’s outline while smaller stitches describe the plants and insects around it. The drawing here keeps only a small part of that idea: two leaves, in fine stitches, below the flower.',
     'The leaves are made of fine, delicate stitches. The difference in size and texture moves the eye from the flower to the leaves, and the lines around them tie the separate elements into one composition.',
     'Changes in colour, direction and density separate the figures from the ground. The eye travels between these details before it sees a single image.'],
    ['Thread can also write. On a pink omamori the characters 安産御守 are stitched over a field of flowers: first the request, safe childbirth, then the word for the charm itself.',
     'The letters are built the way petals are, from stitches laid side by side. Lettering names the request; an image and a border organise the front of the pouch.',
     'Suwa Taisha’s catalogue lists requests plainly: examination success, traffic safety, health, good relationships. Reading a surface means moving between the object and the description that comes with it.'],
    ['One flower is a picture. Repeat it and it becomes a pattern, and the spaces between the copies begin to matter as much as the flowers.',
     'A repeated motif is a relationship between a figure and its intervals. A small change in spacing can make the copies read as separate objects or as one continuous field.',
     'On brocade omamori the same pale flowers and curved forms can sit on a purple ground or an orange one. The motif does not change; its contrast does.',
     'What looks like a single image is also a record of many small decisions made by hand. Colour, direction, spacing: each is a choice, made again and again.']],
  'story-tied':[
    ['An embroidered surface gives a wish an image. A cord changes how that image enters a day. It rises beyond the cloth, folds into a loop and gathers near an opening, and the pouch becomes something that can hang, move and be carried.',
     'The last section looked inside a motif: its contour, thread and repeated marks. Here, attention follows the line outwards. A knot occupies little space, yet it changes the outline of the whole object.',
     'Its loose ends and open curves extend the composition beyond the fabric. The focus stays on the line itself: where it bends, where it overlaps and how it gathers into a compact form.'],
    ['On this Chinese sachet the National Museum of Taiwan History records a green pan-chang knot. It is elaborate: several visible loops, and longer strands reaching beyond the body. Close up, copper-coloured wire is wound around the strands where they leave the knot.',
     'A knot can look like a small, solid figure. Look closer and it opens into separate strands, curved edges and dark gaps. The shape depends on the cord and on the spaces left between its turns.',
     'Start with an outer loop: its rounded edge turns the line back towards the centre. At the centre, neighbouring strands sit closer together and the figure grows denser. A crossing asks the eye to decide which segment passes over, and a front view cannot reveal every hidden route. Following the visible line is an observation, not an account of how the knot was made.'],
    ['Where the cord passes through the cloth, the museum records metal reinforcement. A carved metal plate sits across the opening, and the cord runs through it.',
     'The plate sets a fixed, horizontal edge. Against it the cord bends, overlaps and changes direction. The fabric stays relatively flat while the cord rises above its surface and makes the arrangement three-dimensional.',
     'Looking closely, the opening is more than a practical detail. It is a place where different materials meet: the smooth curves of the cord interrupt the straight edges of the fitting, and the tightly gathered knot adds another level of density.'],
    ['Below the knot the cord divides into strands. Each one ends in a tassel, bound with a band of red thread, so the line does not stop at the knot: it keeps going past the body of the pouch.',
     'Following the cord away from the opening reveals another structure. At the centre, several strands gather into a compact knot; further out the same material separates into longer curves and looser ends. Some sections hold several crossings in a small area, while others leave open spaces between strands.',
     'The ends add a final change. Red and pale bindings contrast with the green cord, and the tassels part into finer fibres. A single cord makes many different forms through changes in direction, spacing and texture.'],
  ],
  'story-incase':[
    ['Imagine the morning of an exam. Notes are packed, the route is familiar, and there is still time to leave.'],
    ['One small pouch hangs from the bag, carried for a single wish: to pass. Before stepping outside, a hand goes back to check that it is there. The gesture does not answer a single exam question. It gives an uncertain moment something small and definite: an object that can be found, touched and brought along.'],
    ['The psychologists Jeffrey Rudski and Ashleigh Edwards asked college students to imagine situations in school, art and sport. Reported use of charms and rituals rose when the stakes were higher and fell with more preparation. Some students used a ritual while denying that it changed the outcome.'],
    ['So a person can doubt that an object changes a result and still want it nearby. The study records what people say they would do; it does not show that a charm guarantees success. Packing a charm, checking its place, touching it before leaving: these are gestures made around uncertainty, and part of their value is that they can be done while the result is still unknown.']],
  'story-close':[
    ['A charm can begin as someone else’s choice. Before it becomes something to keep, it may be something a person picked out, prepared and placed in another pair of hands.',
     'Jinja Honcho describes omamori as personal amulets chosen for a particular request, and notes that they can be meaningful gifts for friends and family. The religious purpose stays with the object; giving adds a relationship between the person who chooses it and the person who receives it.'],
    ['Changing bags shows how it lives. Keys and a wallet go straight into the new bag, because they will be needed.'],
    ['A charm takes a little more attention. Someone has to undo the cord, pull it free and find a place to attach it again. If the new bag has no loop, the pouch goes into an inside pocket.'],
    ['Over time the cord goes soft where it bends, and a corner goes flat against the lining. The occasion that brought it has passed; what is left is who pressed it into your hand.',
     'The brightest thread may be the first thing a stranger sees, while the person who carries the charm knows its corner by touch.'],
    ['Some charms spend more time in a drawer than on a bag. The change is gradual: one day the pouch comes off to wash the bag, then it sits beside a spare button, and months later the drawer is opened for something else.',
     'Years later the embroidered face may be hard to make out, but a hand that finds the charm can still remember the hand that gave it.']],
};
/* Explore: only meanings stated by the shrine or museum; everything else says Not stated */
/* the omamori on the home page: each hangs from its own cord; px = where the cord starts (fraction of the width) */
const OMA=[
  {k:'musubi',h:300},
  {k:'anzan',h:262},
  {k:'o_sakura',h:290},
  {k:'pink',h:255},
];
/* where the new cutout's cord starts (fraction of its width) and its proportions; measured from the cutout itself */
Object.assign(OMA_META,{"o_sakura": {"aspect": 0.4797, "px": 0.3054}});
