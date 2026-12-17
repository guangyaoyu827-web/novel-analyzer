const fs=require('fs'),assert=require('node:assert/strict')
eval(fs.readFileSync('engine.js','utf8')+ '\n'+String.raw`
const body='沈砚发现秘密。\n'.repeat(130000)
const parts=parse(body)
assert.equal(parts.map(c=>c.body).join(''),body.trim())
const rows=parse('第一章 风\n沈砚发现秘密。\n第二章 雪\n顾清辞说话。')
assert.equal(rows.length,2)
assert.equal(rows[0].notes[1],'沈砚')
assert(!pack(rows,0,0,1000,'',[0,1,2]).includes('顾清辞'))
assert(pack(rows,0,1,1000,'顾清辞',[0]).includes('顾清辞'))
for(let n=1;n<500;n++)assert(pack(parts,0,20,n,'',[0,1,2,5]).length<=n)
console.log('OK',body.length)
`)
const script=async()=>{
try{
importBook()
$('textarea').value='第一章 风\n沈砚发现秘密。\n第二章 雪\n顾清辞说话。'
$('#commit').click()
edit()
$('textarea').value='手工校正'
$('#commit').click()
contextBox()
if(!$('textarea').value.includes('手工校正'))throw Error('edit')
dlg.close()
window.fetch=async()=>({ok:true,json:async()=>({choices:[{message:{content:JSON.stringify(['剧情','人物','事件','地点','线索'])}}]})})
if((await requestNotes('test'))[1]!=='人物')throw Error('AI')
document.body.dataset.test='passed'
}catch(e){document.body.dataset.test=e.message}
}
fs.writeFileSync('check.html',fs.readFileSync('index.html','utf8').replace('</body>','<script>('+script+')()</script></body>'))
