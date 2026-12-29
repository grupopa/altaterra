import urllib.request, urllib.parse, html.parser, re, io, zipfile, base64, time
base="https://www.altaterraengenharia.com.br/"
files={}
queue=[base]
class Parser(html.parser.HTMLParser):
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag in ("img","script","source") and a.get("src"): refs.append(a["src"])
  if tag=="link" and a.get("href") and any(x in a.get("rel","").lower() for x in ("stylesheet","icon","preload")): refs.append(a["href"])
  if tag=="a" and a.get("href","").split("?")[0].endswith(".html"): refs.append(a["href"])
while queue and len(files)<100:
 url=queue.pop(0)
 p=urllib.parse.urlsplit(url)
 if p.hostname not in ("www.altaterraengenharia.com.br","altaterraengenharia.com.br") or p.query: continue
 path=urllib.parse.unquote(p.path).lstrip("/") or "index.html"
 if ".." in path.split("/") or path in files: continue
 try:
  req=urllib.request.Request(url,headers={"User-Agent":"Mozilla/5.0"})
  with urllib.request.urlopen(req,timeout=30) as res:
   data=res.read(15000000)
   typ=res.headers.get("Content-Type","")
  files[path]=data
  refs=[]
  if "text/html" in typ:
   parser=Parser(); parser.feed(data.decode("utf-8","replace")); refs.extend(re.findall(r"assets/[A-Za-z0-9_./-]+",data.decode("utf-8","replace")))
  elif "text/css" in typ:
   refs=re.findall(r"url[(]([^)]*)[)]",data.decode("utf-8","replace")); refs=[x.strip().strip(chr(34)).strip(chr(39)) for x in refs]
  for ref in refs:
   if not ref.startswith(("data:","#","javascript:")): queue.append(urllib.parse.urljoin(url,ref))
  print("FILE",path,len(data),flush=True)
 except Exception as e: print("SKIP",path,str(e),flush=True)
buf=io.BytesIO()
with zipfile.ZipFile(buf,"w",zipfile.ZIP_DEFLATED) as z:
 for name,data in files.items(): z.writestr(name,data)
s=base64.b64encode(buf.getvalue()).decode()
print("BUNDLE_START",flush=True)
for i in range(0,len(s),1000): print("B64_"+s[i:i+1000],flush=True)
print("BUNDLE_END",len(files),len(s),flush=True)
