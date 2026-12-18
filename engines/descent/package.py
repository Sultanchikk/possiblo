from pathlib import Path
import subprocess as sp
js=Path('studio.js').read_text().replace('</script','<\\/script')
html=Path('index.html').read_text().replace('<script src="studio.js"></script>','<script>'+js+'</script>')
Path('Descent-Final.html').write_text(html)
