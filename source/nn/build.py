import base64,json
def rd(p,b=False): return open(p,'rb').read() if b else open(p,encoding='utf8').read()
icon='data:image/png;base64,'+base64.b64encode(rd('../logo/icon192.png',True)).decode()
logo=json.dumps(json.loads(rd('../logo/logo-data.json')),separators=(',',':'))
js=rd('src/game.js')
assert js.count('/*__IMG__*/')==1 and js.count('/*__LOGO__*/')==1
js=js.replace('/*__LOGO__*/',logo).replace('/*__IMG__*/',rd('orig/img.js').strip())
head='''<title>Couch Clash</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="theme-color" content="#0A0A12">
<meta name="mobile-web-app-capable" content="yes">
<meta name="application-name" content="Couch Clash">
<link rel="icon" type="image/png" sizes="192x192" href="%s">
<link rel="apple-touch-icon" href="%s">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Russo+One&family=Inter:wght@500;600;700&family=Noto+Color+Emoji&display=swap" rel="stylesheet">
'''%(icon,icon)
mid='''<div id="fit"><div id="fitin"><div id="st"><div id="app"></div></div></div></div>
<div id="rot" hidden><h2>Turn your phone sideways</h2><p>Couch Clash plays wide. If it does not turn, switch on Auto rotate.</p><button id="rotfull" class="btn" type="button">Full screen</button></div>
<canvas id="fx" aria-hidden="true"></canvas>
'''
out=head+'<style>\n'+rd('src/game.css')+'\n</style>\n'+mid+'<script>\n'+js+'\n</script>\n'
assert '</script>' not in js
open('../neon-noggin.html','w',encoding='utf8').write(out)
print('built',len(out.encode()))
