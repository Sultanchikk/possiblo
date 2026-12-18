// Bundle one studio scene into out/<name>.js + out/<name>.html.
// usage: node studio/build.mjs <scene>   (scene file: studio/scenes/<scene>.js)
import {build} from 'esbuild'
import {writeFileSync,mkdirSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
const here=dirname(fileURLToPath(import.meta.url)),name=process.argv[2]
if(!name)throw Error('usage: node studio/build.mjs <scene>')
mkdirSync(join(here,'out'),{recursive:true})
await build({entryPoints:[join(here,'boot.js')],bundle:true,outfile:join(here,'out',name+'.js'),format:'iife',
 alias:{'@scene':join(here,'scenes',name+'.js')},logLevel:'warning',sourcemap:'inline'})
writeFileSync(join(here,'out',name+'.html'),`<!doctype html><meta charset=utf-8><title>${name}</title>
<style>body{margin:0;background:#000}canvas{display:block;width:100vw;height:auto}</style>
<canvas id=view width=1920 height=1080></canvas><script src="${name}.js"></script>`)
console.log('built',name)
