import re,sys
V=sys.argv[1]; d=sys.argv[2]
p=d+'/index.html';s=open(p).read()
s=re.sub(r'(<script(?: fetchpriority="low")? src=")([a-z]+\.js)(\?v=[^"]*)?"',lambda m:f'{m[1]}{m[2]}?v={V}"',s)
s=re.sub(r'href="styles\.css(\?v=[^"]*)?"',f'href="styles.css?v={V}"',s)
s=re.sub(r'<meta name="app-version"[^>]*>\n','',s); s=s.replace('<title>',f'<meta name="app-version" content="{V}">\n<title>',1)
open(p,'w').write(s)
