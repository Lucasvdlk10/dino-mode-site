import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';
const root=fileURLToPath(new URL('../',import.meta.url));
const preview=path.join(root,'preview');
function compile(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory()){compile(file);continue;}const dest=path.join(preview,path.relative(root,file)).replace(/\.tsx?$/,'.js');fs.mkdirSync(path.dirname(dest),{recursive:true});if(file.endsWith('.css')){fs.copyFileSync(file,dest);continue;}if(!/\.tsx?$/.test(file))continue;const source=(file.endsWith('.tsx')?"import * as React from 'react';\n":'')+fs.readFileSync(file,'utf8');const result=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,jsx:ts.JsxEmit.React,strict:true},reportDiagnostics:true,fileName:file});if(result.diagnostics?.length)throw new Error(ts.formatDiagnosticsWithColorAndContext(result.diagnostics,{getCanonicalFileName:x=>x,getCurrentDirectory:()=>root,getNewLine:()=>"\n"}));const js=result.outputText.replace(/^import\s+['"][^'"]+\.css['"];?\s*$/gm,'').replace(/(from\s+['"])(\.[^'"]+)(['"])/g,(_,a,b,c)=>a+b+'.js'+c);fs.writeFileSync(dest,js);}}
compile(path.join(root,'src'));
const html=fs.readFileSync(path.join(root,'index.html'),'utf8').replace('</head>','<link rel="stylesheet" href="./src/styles/tokens.css"><link rel="stylesheet" href="./src/styles/global.css"><script type="importmap">{"imports":{"react":"./vendor/react.js","react-dom/client":"./vendor/react-dom.js"}}</script></head>').replace('/src/main.tsx','./src/main.js');
fs.writeFileSync(path.join(preview,'index.html'),html);
console.log('Prévia local atualizada.');
