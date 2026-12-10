import{readdirSync as r,readFileSync as f,writeFileSync as w}from'fs'
let i=r('/input')[0]
w('/output/'+i.slice(0,-2)+'out',f('/input/'+i,'utf8').match(/[A-Z]+/g).map(x=>x.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')+'\n')
