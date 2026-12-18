import {readFileSync,writeFileSync} from 'node:fs'
const id=process.argv[2]
if(!/^[a-z][a-z0-9_-]{1,63}$/.test(id||''))throw Error('Use a lowercase scene identifier')
const file=name=>new URL('./scenes/'+name+'.js',import.meta.url)
writeFileSync(file(id),'// Replace the benchmark beats and staging with the current script before review.\n'+readFileSync(file('coverage'),'utf8'),{flag:'wx'})
console.log('Created studio/scenes/'+id+'.js. Read studio/DIRECTING.md and edit the shot cards, cast, contact proxies and environment.')
