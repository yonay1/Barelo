import {build} from 'esbuild'
import {cpSync} from 'node:fs'
cpSync('public','dist',{recursive:true})
cpSync('node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2','dist/type.woff2')
cpSync('node_modules/@fontsource-variable/space-grotesk/LICENSE','dist/font-license.txt')
await build({entryPoints:['main.js'],bundle:true,splitting:true,format:'esm',minify:true,outdir:'dist'})
await import('./daylight.js')
