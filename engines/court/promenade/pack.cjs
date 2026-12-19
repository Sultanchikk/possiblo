const fs=require('fs')
const html=fs.readFileSync('pickup.html','utf8').replace(/<script src="(.*?)"><\/script>/g,(_,file)=>'<script>'+fs.readFileSync(file,'utf8')+'</script>')
new Function([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(a=>a[1]).join('\n'))
fs.writeFileSync('Court-Pickup.html',html)
