import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const file=p=>new URL(p,import.meta.url);
const read=async(p)=>{try{return JSON.parse(await readFile(file(p),'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;return null;}};
const cfg=await read('config.json'), data=(await read('data/github.json'))??(await read('public-snapshot.json')), icons=(await read('logos.json'))??{}, avatar=await read('avatar-grid.json');
await mkdir(file('cards/'),{recursive:true});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const glyph={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,14],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],J:[7,2,2,2,18,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31]};
Object.assign(glyph,{
o:[0,0,14,17,17,17,14],h:[16,16,22,25,17,17,17],a:[0,0,14,1,15,17,15],
m:[0,0,26,21,21,21,21],e:[0,0,14,17,31,16,14],d:[1,1,13,19,17,17,15],
n:[0,0,22,25,17,17,17],i:[4,0,12,4,4,4,14],s:[0,0,15,16,14,1,30],
r:[0,0,22,25,16,16,16]});
const schemes={
 dark:{bg:'#140a0b',border:'#3f2226',fg:'#fbf3ec',muted:'#c9a69f',cells:['#24100f','#5a0d12','#9a1218','#e1141a','#ff777a']},
 light:{bg:'#fbf3ec',border:'#ead3cc',fg:'#1e0b0c',muted:'#674945',cells:['#f1e2dd','#f7c6bf','#f08a80','#e1141a','#9a0b10']}
};
const specs=[];
const stamp=(s)=>createHash('sha256').update(s).digest('hex').slice(0,7);
for(const [mode,c] of Object.entries(schemes)){
 const rgb=(i,j)=>c.cells[(i*13+j*17+(i*j)%17)%5];
 const rect=(x,y,w,h,fill,delay=-1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.min(6,w/4)+'" fill="'+fill+'"'+(delay<0?'':' class="build" style="animation-delay:'+Math.min(delay,1800)+'ms"')+'/>';
 const txt=(x,y,s,size=22,color=c.fg,extra='')=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" '+extra+'>'+esc(s)+'</text>';
 const center=(x,y,s,size,color)=>txt(x,y,s,size,color,'text-anchor="middle"');
 const grid=(cols,rows,x,y,d,fn)=>Array.from({length:rows},(_,j)=>Array.from({length:cols},(_,i)=>fn(i,j,x+d*i,y+d*j)).join('')).join('');
 const letters=(s,x,y,d)=>[...s].map((ch,k)=>(glyph[ch]??glyph[ch.toUpperCase()]??[]).map((bits,j)=>Array.from({length:5},(_,i)=>bits&(16>>i)?rect(x+(k*6+i)*d,y+j*d,d-2,d-2,c.cells[4],70*(k+i)+28*j):'').join('')).join('')).join('');
 const small=(x,y,s)=>txt(x,y,s,20,c.muted);
 const tag=(x,y,s,w=145)=>rect(x,y-27,w,38,c.cells[1])+center(x+w/2,y,s,19,mode==='dark'?c.fg:c.cells[4]);
 const head=(title,kicker)=>small(36,42,kicker)+txt(36,91,title,37);
 const name=cfg.name;
 const pixel=Math.min(17,Math.floor(810/(name.length*6)));
 const validAvatar=Array.isArray(avatar)&&avatar.length===1600&&avatar.every(a=>Number.isInteger(a)&&a>=-1&&a<=7);
 const transparentPortrait=validAvatar&&avatar.includes(-1);
 const cutoutShades=mode==='dark'? ['#ffe3d5','#ffc0a8','#ee927f','#cf6a64','#ad4e51','#823943','#5d2935','#412234']:['#ffe4d4','#f9c6ad','#eea18b','#d67e72','#b75857','#8f4048','#66303c','#40212e'];
 const avatarShades=mode==='dark'?['#24100f','#3e1318','#5a161c','#831921','#a6212a','#c83038','#ed5555','#ffc2b2']:['#f1e2dd','#f5c7bf','#f1aaa2','#e8887f','#dc625b','#c63335','#a8151a','#6b0b11'];
 function card(id,w,h,label,body,href=''){
  if(mode==='dark')specs.push({id,w,label,href});
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(label)+'"><title>'+esc(label)+'</title><style>'+
   'text{font-family:ui-monospace,Consolas,monospace}.build{animation:build 12s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes build{0%,100%{opacity:0;transform:scale(.75)}13%,91%{opacity:1;transform:none}}'+(id==='header'?'.name-pixel{animation-name:name-build}@keyframes name-build{0%,100%{opacity:.68;transform:none}13%,91%{opacity:1;transform:none}}':'')+'@media(prefers-reduced-motion:reduce){.build{animation:none!important;opacity:1;transform:none}}'+
   '</style><rect x="1" y="1" width="'+(w-2)+'" height="'+(h-2)+'" rx="22" fill="'+c.bg+'" stroke="'+c.border+'" stroke-width="2"/>'+body+'</svg>';
  return writeFile(file('cards/'+id+'-'+mode+'.svg'),svg);
 }
 await card('header',1280,420,cfg.fullName+' | '+cfg.role+' | '+cfg.location,
  grid(40,40,46,48,8,(i,j,x,y)=>validAvatar&&avatar[j*40+i]===-1?'':rect(x,y,6,6,validAvatar?(transparentPortrait?cutoutShades:avatarShades)[avatar[j*40+i]]:c.cells[0],(i+j)*16))
  +(validAvatar?'':letters('NJ',95,167,21))
  +small(430,83,'GITHUB / @'+cfg.user)
  +grid(name.length*6,7,430,128,pixel,(i,j,x,y)=>rect(x,y,pixel-2,pixel-2,(i+j)%4===0?(mode==='dark'?'#33191b':'#ebd8d1'):c.cells[0],(i+j)*13))
  +letters(name,430,128,pixel)
     .replaceAll('fill="'+c.cells[4]+'"','fill="'+(mode==='dark'?'#ff9998':'#86101b')+'"')
     .replaceAll('class="build"','class="build name-pixel"')
  +txt(430,238,cfg.fullName,31)+txt(430,289,cfg.role,37)+small(430,333,cfg.location));
 await card('about',1280,310,'About: '+cfg.about.map(a=>a[1]).join('; '),
  head('About me','01 / git log --graph')+rect(50,130,4,140,c.cells[3],150)
  +cfg.about.map(([label,line],i)=>{const y=151+i*55;return rect(43,y-14,18,18,c.cells[4],i*140)+txt(78,y,stamp(line),22,c.cells[4])+small(202,y,label)+txt(408,y,line,23);}).join(''));
 await card('stack',1280,260,'Tech stack: '+cfg.stack.join(', '),head('Tech stack','02 / tools')
  +cfg.stack.slice(0,8).map((s,i)=>{let x=35+i*152;return rect(x,122,142,100,c.cells[1],110*i)+(icons[s]?'<g class="build" style="animation-delay:'+110*i+'ms">'+icons[s].replace('<svg ','<svg x="'+(x+50)+'" y="132" width="42" height="42" ')+'</g>':center(x+71,161,s.slice(0,2).toUpperCase(),25,mode==='dark'?c.fg:c.cells[4]))+center(x+71,198,s,16,mode==='dark'?c.fg:c.fg);}).join(''));
 const snapshot=data?.snapshot===true;
 const labels=snapshot?['Contributions','Public repos']:['Commits','PRs','Issues','Stars','Repos'];
 await card('stats',630,370,data?'GitHub activity: '+labels.map((a,i)=>a+' '+data.stats[i]).join(', '):'GitHub stats not fetched',head('GitHub activity','03 / stats')
  +(data?data.stats.map((n,i)=>{let x=snapshot?183+i*268:85+i*115,amount=n>0?Math.min(10,Math.max(1,Math.ceil(Math.log10(n+1)*3))):0;return Array.from({length:10},(_,j)=>rect(x-29,302-j*16,58,12,j<amount?c.cells[2+(j%3)]:c.cells[0],j<amount?i*100+j*90:-1)).join('')+center(x,289-amount*16,n,22,c.fg)+center(x,345,labels[i],18,c.muted);}).join('')+small(36,119,snapshot?'Public profile snapshot · '+data.asOf:'Past year; public owned stars and repos: all time'):small(36,172,'GitHub data not fetched yet.')+small(36,215,'Run the Profile cards workflow to fill this in.')));
 const sorted=Object.entries(data?.langs??{}).sort((a,b)=>b[1]-a[1]);
 const shown=sorted.slice(0,4);if(sorted.length>4)shown.push(['Other',sorted.slice(4).reduce((s,l)=>s+l[1],0)]);
 const bytes=shown.reduce((s,a)=>s+a[1],0);
 const quota=bytes?shown.map(([name,size],i)=>({name,i,percent:100*size/bytes,n:Math.floor(100*size/bytes)})):[];
 const rest=100-quota.reduce((s,a)=>s+a.n,0);
 if(quota.length) [...quota].sort((a,b)=>(b.percent-b.n)-(a.percent-a.n)).slice(0,rest).forEach(a=>a.n++);
 const color=[c.cells[4],c.cells[3],c.cells[2],c.cells[1],mode==='dark'?'#e6b093':'#9c6a57'];
 const run=quota.flatMap(a=>Array(a.n).fill(color[a.i]));
 await card('languages',630,370,quota.length?'Public repository languages: '+quota.map(a=>a.name+' '+a.n+'%').join(', '):'Language data not fetched',head('Languages',snapshot?'04 / primary language by repo':'04 / public repositories')
  +grid(10,10,38,120,23,(i,j,x,y)=>rect(x,y,19,19,run[j*10+i]??c.cells[0],run.length?(j*10+i)*12:-1))
  +(quota.length?quota.map((a,i)=>rect(300,137+i*40,18,18,color[i])+txt(330,153+i*40,a.name.slice(0,14)+' · '+(snapshot?a.percent*bytes/100<1?'1 repo':Math.round(a.percent*bytes/100)+' repos':a.n+'%'),20)).join(''):small(300,159,'No data yet')));
 await card('projects',1280,116,'Featured projects',head('Featured projects','05 / selected builds'));
 for(let i=0;i<cfg.projects.length;i++){const [name,desc,stack,url]=cfg.projects[i];await card('project-'+i,630,180,name+': '+desc+' ('+stack+')',small(36,42,'PROJECT / 0'+(i+1))+txt(36,91,name,36)+small(36,125,desc)+txt(36,158,stack,18,c.cells[4]),url);}
 for(let i=0;i<cfg.links.length;i++){const [name,url]=cfg.links[i];await card('link-'+i,300,72,name,rect(24,26,18,18,c.cells[4],200)+txt(57,46,name+'  ↗',24),url);}
 await card('footer',1280,96,'git push origin main; Everything up-to-date',txt(38,56,'$ git push origin main',23)+grid(24,1,445,39,16,(i,j,x,y)=>rect(x,y,12,12,c.cells[2+i%3],i*52))+small(874,57,'Everything up-to-date'));
}
const heading='# '+cfg.fullName+'\n\nBackend developer building services and learning AWS.\n\n';
const pieces=specs.map(({id,w,label,href})=>{const picture='<picture><source media="(prefers-color-scheme: dark)" srcset="profile/cards/'+id+'-dark.svg"><img width="'+(w===1280?'100':w===630?'49':'24')+'%" src="profile/cards/'+id+'-light.svg" alt="'+esc(label)+'"></picture>';return href?'<a href="'+esc(href)+'">'+picture+'</a>':picture;});
const projectCount=cfg.projects.length, linkCount=cfg.links.length;
const rows=[pieces[0],pieces[1],pieces[2],pieces[3]+pieces[4],pieces[5]];
for(let i=0;i<projectCount;i+=2)rows.push(pieces.slice(6+i,6+Math.min(i+2,projectCount)).join(''));
rows.push(pieces.slice(6+projectCount,6+projectCount+linkCount).join(''),pieces.at(-1));
await writeFile(file('../README.md'),heading+rows.map(r=>'<p align="center">'+r+'</p>').join('\n\n')+'\n');
console.log('Rendered '+specs.length*2+' SVG cards and README.md');
