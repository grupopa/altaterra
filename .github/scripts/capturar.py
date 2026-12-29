import urllib.request
for path in ["/","/servicos/outorga-de-agua","/servicos/licenciamento-ambiental","/servicos/engenharia-mineraria","/servicos/geotecnologia-e-drones","/sitemap.xml","/robots.txt"]:
 try:
  with urllib.request.urlopen(urllib.request.Request("https://altaterraengenharia.com.br"+path,headers={"User-Agent":"Mozilla/5.0"}),timeout=30) as r:
   b=r.read().decode("utf-8","replace")
   print("CHECK",path,r.status,"directory", "service-directory" in b,"outorga","Outorga de uso de água" in b,flush=True)
 except Exception as e: print("CHECK",path,str(e),flush=True)
