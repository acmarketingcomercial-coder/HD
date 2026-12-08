// Local-only read checks. No network, no writes, no secret values.
import {existsSync,readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {resolve} from 'node:path';
const root=process.cwd();
const command=(name,args)=>{const r=spawnSync(name,args,{encoding:'utf8',shell:false,timeout:5000,windowsHide:true});return {available:r.status===0,version:r.status===0?String(r.stdout||r.stderr).trim().split(/\r?\n/)[0]:null};};
const paths=['CLAUDE.md','docs/jvx/PRODUCAO.md','docs/jvx/ART_FIRST.md','assets/jvx/manifest.json','package.json'];
let assets=[];
const manifestPath=resolve(root,'assets/jvx/manifest.json');
if(existsSync(manifestPath)){try{const obj=JSON.parse(readFileSync(manifestPath,'utf8'));assets=(obj.files??[]).map(f=>({path:f.path,present:typeof f.path==='string'&&existsSync(resolve(root,f.path))}));}catch{assets=[{error:'manifesto ilegível'}]}}
const result={scope:'local-only; no authentication or licensing verification',node:process.version,git:command('git',['--version']),branch:command('git',['branch','--show-current']),ffmpeg:command('ffmpeg',['-version']),ffprobe:command('ffprobe',['-version']),python:command('python',['--version']),credential_presence:Object.fromEntries(['GEMINI_API_KEY','GOOGLE_API_KEY','OPENAI_API_KEY','ELEVENLABS_API_KEY'].map(k=>[k,Boolean(process.env[k])])),paths:paths.map(p=>({path:p,present:existsSync(resolve(root,p))})),assets,remotionInstalled:existsSync(resolve(root,'node_modules/remotion/package.json')),note:'Discover authorized MCP tools separately. Presence of key is not authentication; absence is not unauthenticated (Segredos de Rede/proxy): validate with tools/gemini-image.mjs models. No paid calls performed.'};
console.log(JSON.stringify(result,null,2));
