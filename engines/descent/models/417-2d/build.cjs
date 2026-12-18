const fs=require('node:fs')
process.chdir(__dirname)
const js=fs.readFileSync('hero417.js','utf8')
fs.writeFileSync('417-2D.html',fs.readFileSync('index.html','utf8').replace('<script src="hero417.js"></script>',()=>'<script>'+js+'</script>'))
