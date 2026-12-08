import os
here=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(here,f),encoding='utf-8').read()
css=r('src/style.css')
js='\n'.join([r('shapes.js'),r('images.js'),r('hphotos.js'),r('src/core.js'),r('src/shapes2.js'),r('src/data.js'),r('src/charm.js'),r('src/widgets.js'),r('src/views.js'),r('src/history.js'),r('src/stories.js'),r('src/explore.js'),r('src/play.js'),r('src/boot.js')])
html=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>Lucky Charms</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo+Narrow:wght@400..700&family=Lato:wght@400;700&family=Zen+Loop&display=swap" rel="stylesheet">
<style>
{css}
</style>
</head>
<body>
<a class="skip" href="#">Skip to content</a>
<header class="bar" id="bar"></header>
<main id="view" tabindex="-1"></main>
<footer>
<div class="foot-cols">
<div><h3>Image credits</h3><p>Photographs sourced from Suwa Taisha and the National Museum of Taiwan History. Additional photographs found via Pinterest.</p></div>
</div>
</footer>
<div id="overlay"></div>
<script>
{js}
</script>
</body>
</html>
'''
open(os.path.join(here,'index.html'),'w',encoding='utf-8').write(html); print(len(html)//1024,'KB')
