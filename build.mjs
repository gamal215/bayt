// Copyright 2026 جمال أيمن (Gamal Ayman). SPDX-License-Identifier: Apache-2.0
import { build } from 'esbuild';
import fs from 'fs';
await build({ entryPoints: ['src/index.js'], outfile: 'dist/bayt.min.js', bundle: true, minify: true, format: 'iife', globalName: 'Bayt', target: 'es2018' });
await build({ entryPoints: ['src/index.js'], outfile: 'dist/bayt.esm.min.js', minify: true, format: 'esm', target: 'es2018' });
fs.copyFileSync('src/index.js', 'dist/bayt.esm.js');
for (const f of ['bayt.min.js','bayt.esm.min.js']) console.log(f, fs.statSync('dist/'+f).size,'bytes');
