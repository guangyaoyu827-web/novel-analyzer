const fs=require('fs')
const read=p=>fs.readFileSync(p,'utf8')
const html=read('page.html').replace('/*style*/',()=>read('style.css')).replace('/*scripts*/',()=>['node_modules/lucide/dist/umd/lucide.min.js','art.js','engine.js','app.js'].map(read).join('\n;\n'))
fs.writeFileSync('index.html',html)
