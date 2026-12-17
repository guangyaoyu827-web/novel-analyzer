const labels=['剧情摘要','出场人物','关键事件','场景设定','伏笔线索']
function chunks(s,n=5000){
 const parts=[]
 while(s.length>n){
 let k=s.lastIndexOf('\n',n-1)+1
 if(k<n*.55)k=s.lastIndexOf('。',n-1)+1
 if(k<n*.55)k=n
 if(/[\uD800-\uDBFF]/.test(s[k-1]))k--
 parts.push(s.slice(0,k));s=s.slice(k)
 }
 if(s)parts.push(s)
 return parts
}
function parse(s){
 s=s.trim().replace(/\r\n?/g,'\n')
 const re=/^[ \t　]*(?:#{1,6}[ \t]+.{1,90}|(?:第[ 　]*[零〇一二三四五六七八九十百千万两\d０-９]+[ 　]*[章节回卷部篇]|chapter\s+\d+|序章|楔子|尾声|番外).{0,70})[ \t　]*$/gmi
 const matches=[...s.matchAll(re)],list=[]
 function push(title,body){list.push({title,body,notes:extract(body),mode:'本地摘录'})}
 if(!matches.length)chunks(s).forEach((p,i)=>push('片段 '+(i+1),p))
 else{
 if(matches[0].index)push('卷首',s.slice(0,matches[0].index).trim())
 matches.forEach((m,i)=>push(m[0].trim(),s.slice(m.index+m[0].length,matches[i+1]?.index).trim()))
 }
 return list
}
function extract(s){
 const lines=s.match(/[^。！？\n]+[。！？]?["”]?/g)?.map(x=>x.trim()).filter(Boolean)||[]
 const hits=new Map()
 for(let m of s.matchAll(/[赵钱孙李周吴郑王冯陈褚卫蒋沈韩杨朱秦许何吕张孔曹严华金魏陶姜谢邹苏潘范彭鲁马方任袁柳唐罗宋顾林白叶陆萧温江徐楚程夏杜洛傅许穆肖凌孟高黄宁齐裴莫尹许梁钟云][\u4e00-\u9fa5]{1,2}?(?=说道|问道|答道|低声|笑道|回头|转身|发现|看见|来到|走进|突然|点头|摇头|[说问喊道想笑看听走站将把在向从与和对是的却，。：“])/g))hits.set(m[0],(hits.get(m[0])||0)+1)
 const names=[...hits].sort((a,b)=>b[1]-a[1]).slice(0,10).map(x=>x[0])
 const key=lines.filter(x=>/发现|决定|终于|原来|得知|突然|答应|离开|遇见|意识到|竟然|拒绝|承认/.test(x))
 const sample=arr=>[...new Set(arr)].slice(0,4).map(x=>x.slice(0,140)).join('\n')
 return [sample([lines[0],...key.slice(0,2),lines.at(-1)].filter(Boolean)).replaceAll('\n',' '),names.join('、'),sample(key.length?key:lines.slice(1,4)),sample(lines.filter(x=>/城中|位于|走进|来到|坐落|规定|禁止|传说|规矩/.test(x))),sample(lines.filter(x=>/神秘|奇怪|秘密|线索|谜|究竟|不知为何|隐约|蹊跷|似乎|不对劲/.test(x)))]
}
function pack(rows,start,end,limit,query,fields){
 const terms=query.trim().split(/[\s，、,]+/).filter(Boolean)
 const pool=[]
 for(let i=start;i<=end;i++){
 const ch=rows[i]
 for(let j of fields){
 let v=j===5?ch.body:ch.notes[j]
 if(!v)continue
 let hit=terms.filter(t=>v.includes(t)||ch.title.includes(t))
 if(terms.length&&!hit.length) continue
 if(j===5){
 const p=v.indexOf(hit.find(t=>v.includes(t))||'')
 v=terms.length?v.slice(Math.max(0,p-180),p+340):v.slice(-600)
 }
 pool.push({i,j,v,rank:hit.length*100+(i-start)/Math.max(1,end-start)*5-j*.65})
 }
 }
 const selected=[]
 let left=limit
 for(let x of pool.sort((a,b)=>b.rank-a.rank)){
 const prefix='【'+rows[x.i].title+' · '+(labels[x.j]||'原文片段')+'】\n'
 const size=left-prefix.length-2
 if(size<=0)continue
 if(x.v.length>size&&size<45)continue
 let value=x.v.length>size?x.v.slice(0,size-1)+'…':x.v
 x.text=prefix+value
 left-=x.text.length+2;selected.push(x)
 }
 return selected.sort((a,b)=>a.i-b.i||a.j-b.j).map(x=>x.text).join('\n\n')
}
