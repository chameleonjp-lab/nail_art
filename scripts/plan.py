import json,markdown,subprocess,html,re
from pathlib import Path
def read(p):return Path('docs/'+p+'.md').read_text()
def md(s):return markdown.markdown(s,extensions=['tables'])
arts=json.load(open('src/procedures.json'))['arts']
recipes=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {recipe} from './src/recipes.mjs';console.log(JSON.stringify(Array.from({length:44},(_,k)=>recipe(k+1))))"]))
checks=json.loads(Path('docs/checks.json').read_text())
out="""<!DOCTYPE html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Nail Studio 第6版｜実装計画と検証結果</title><style>
body{font:16px/1.82 -apple-system,BlinkMacSystemFont,sans-serif;margin:auto;max-width:840px;background:#fcf8f6;color:#382d34;padding:24px 5vw 80px;overflow-wrap:anywhere}a{color:#91345c;text-underline-offset:4px}h1{font:600 1.48rem/1.55 serif;color:#60213c;margin:25px 0}h2{font-size:1.13rem;line-height:1.6;margin-top:28px}header{letter-spacing:.09em;color:#853552;font-weight:650;border-bottom:1px solid #dfc5ca;padding-bottom:16px}section{border-top:1px solid #dfc5ca;margin-top:28px;padding-top:10px}table{border-collapse:collapse;width:100%;font-size:.93rem}td,th{padding:10px;border:1px solid #ebd5da;text-align:left}th{background:#f3e3e8}details{border-top:1px solid #eddadd;padding:12px 0}summary{color:#782744;cursor:pointer;font-weight:600}nav{display:flex;gap:15px;flex-wrap:wrap}li{margin-bottom:10px}#qa{background:white;border:1px solid #ebd5da;border-radius:16px;padding:0 19px}strong{color:#782744} @media(max-width:600px){table,tbody,tr,td{display:block}thead{display:none}tr{margin-bottom:15px}td:first-child{background:#f4e5e9}td{border-bottom:0}td:last-child{border-bottom:1px solid #ebd5da}}</style><header>NAIL STUDIO　 /　06</header><p><a href="./">施術画面に戻る</a></p><nav><a href="#plan">実装計画</a><a href="#qa">検証結果</a><a href="#arts">44種の工程</a><a href="#research">調査資料</a></nav>"""
out+='<div id="plan">'+md(read('plan'))+'</div><section id="qa">'+md(read('results'))+'</section>'
out+='<section id="arts"><h1>44種の工程と観察点</h1><p>技法名を開くと、操作の順番と仕上がりの確認点が表示されます。最後の硬化はゲーム内の確定操作です。</p>'
for i,row in enumerate(recipes,1):
 a=arts[i]
 strokes=sum(len(step.get('lines') or []) for step in row)
 actions=len(row)+strokes
 negative=actions*2+(strokes+sum(bool(st.get('lines')) for st in row))*3+sum(st['tool']=='cure' for st in row)
 assert (i,actions,negative)==tuple(checks[i-1][k] for k in ('id','actions','negative'))
 out+=f'<details><summary>{i:02d}　{a[1]}</summary><p>{a[2]}</p><p>見本の検査では{actions}操作で完成し、不正な入力や工程を{negative}件拒否しました。</p><ol>'+''.join('<li>'+s['title']+'</li>' for s in row)+f'</ol><p><strong>確認点</strong>　{a[4]}</p></details>'
out+='</section><div id="research">'
for s in ['optics','media','care']:out+='<section>'+md(read(s))+'</section>'
out+='</div><a href="./">施術画面に戻る</a></html>'
Path('dist/plan.html').write_text(out)
