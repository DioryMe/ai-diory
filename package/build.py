"""Builds the npm package into package/dist, and the short page that loads it.

Run in the root of the repository: python3 package/build.py
The version is 1.<diory-version of diory-browser.html>.<patch in package/package.json>.
"""
import base64, hashlib, json, os, re, shutil

html = open("diory-browser.html").read()
skill = open("skills/diory/SKILL.md").read()
first = open("package/first.js").read()
pack = json.load(open("package/package.json"))
out = "package/dist"

number = re.search(r'<meta name="diory-version" content="(\d+)">', html)[1]
version = f"1.{number}.{pack['version'].split('.')[2]}"
css = re.search(r"<style>(.*?)</style>", html, re.S)[1]
body = re.search(r"<body>(.*?)<script src=", html, re.S)[1]
libs = re.findall(r'<script src="([^"]+)"', html)
js = re.search(r"<script>\n(\{.*\})\n?</script>\s*</body>", html, re.S)[1]


def one(old, new):
    global js
    assert js.count(old) == 1, f"The browser no longer has exactly one: {old}"
    js = js.replace(old, new)


# The first start gives the browser the folder and files it has just made, because search finds them only after a while
one("FOLDER=prefs.folder||'';", "FOLDER=window.dioryFolder||prefs.folder||'';")
one("const own=new Map(),dead=new Set();",
    "const own=new Map((window.dioryFiles||[]).map(f=>[f.id,{f,at:Date.now()}])),dead=new Set();")
one("fetch('map.json').then(r=>{if(!r.ok)throw 0;return r.json()})", "window.dioryMap()")


def integrity(text):
    return "sha384-" + base64.b64encode(hashlib.sha384(text.encode()).digest()).decode()


text = lambda x: json.dumps(x, ensure_ascii=False).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
ground = "window.dioryGround=" + text(json.load(open("map.json"))) + ";\n"
main = f"""(()=>{{
const P={text(dict(css=css, body=body, libs=libs, js=js))},SKILL={text(skill)},GROUND={text(integrity(ground))};
{first}
const HERE=document.currentScript.src;
const add=(t,o)=>new Promise((y,n)=>{{const e=Object.assign(document.createElement(t),o,{{onload:y,onerror:n}});document.head.append(e);if(t==='style'||o.textContent)y()}});
let ground;window.dioryMap=()=>ground||(ground=add('script',{{src:new URL('map.js',HERE).href,integrity:GROUND,crossOrigin:'anonymous'}}).then(()=>window.dioryGround));
add('link',{{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap'}}).catch(()=>{{}});
add('style',{{textContent:P.css}});
first(async()=>{{const d=document.createElement('div');d.innerHTML=P.body;document.body.append(...d.childNodes);for(const src of P.libs)await add('script',{{src}});await add('script',{{textContent:P.js}})}},SKILL);
}})();
"""
page = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Diory browser</title>
<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content"></head><body>
<script type="application/json" id="first">{{}}</script>
<script src="https://cdn.jsdelivr.net/npm/{pack['name']}@{version}/diory.js" integrity="{integrity(main)}" crossorigin="anonymous"></script>
</body></html>
"""
shutil.rmtree(out, ignore_errors=True)
os.makedirs(out)
pack["version"] = version
for name, content in {"diory.js": main, "map.js": ground, "page.html": page,
                      "package.json": json.dumps(pack, indent=2, ensure_ascii=False) + "\n"}.items():
    open(f"{out}/{name}", "w").write(content)
shutil.copy("package/README.md", out)
print(version)
