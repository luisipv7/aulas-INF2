// npm run build → gera js/inf2lab.min.js a partir de codigo-fonte/
import { build } from 'esbuild';
await build({ entryPoints: ['codigo-fonte/app.js'], bundle: true, minify: true, format: 'iife', target: 'es2021', outfile: 'js/inf2lab.min.js', legalComments: 'none', banner: { js: '/*! INF2 Lab 3D. Inclui three.js (licença MIT, ver js/LICENSE-three.js.txt) */' } });
