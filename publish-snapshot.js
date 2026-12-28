import {cpSync,writeFileSync} from 'node:fs'
cpSync('dist','docs',{recursive:true})
writeFileSync('docs/.nojekyll','')
