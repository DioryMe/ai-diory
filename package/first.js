// First start: makes the Diory folder and saves the first diories, so that the AI writes none of these files itself.
// It runs only when the person has no Diory folder yet, and saves only after they press the button.
async function first(page,skill){
  const $=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
  let g={};try{g=JSON.parse(document.getElementById('first')?.textContent||'{}')}catch{}
  const w={hello:'Welcome to your Diory',about:'Diory makes a folder named Diory in your Google Drive and uses only that folder.',save:'Save and open',open:'Make my Diory',wait:'Making your Diory…',again:'Try again',from:'From',fail:'This did not succeed yet. Nothing is lost.',connect:'Connect Google Drive in Claude, and then press the button.',people:'People',places:'Places',got:'I got Diory from',...g.words};
  const box=$('main','first'),st=$('style','','.first{max-width:560px;margin:auto;padding:24px 16px 48px;font:17px/1.5 Inter,system-ui,sans-serif;color:var(--ink)}.first h1{font-size:30px;line-height:1.15;margin:0 0 8px}.first article{background:var(--card);border-radius:16px;padding:14px 16px;margin:10px 0}.first small{color:var(--soft);display:block;font-size:14px}.first button{width:100%;min-height:52px;border:0;border-radius:26px;background:var(--ink);color:var(--bg);font:600 18px Inter,system-ui,sans-serif;margin-top:16px}.first button:disabled{opacity:.6}');
  document.head.append(st);
  const mcp=window.claude&&await window.claude.use('mcp'),D='Google Drive';
  const payload=r=>{let p=r.payload??r;if(typeof p==='string')try{p=JSON.parse(p)}catch{}return p};
  const pause=ms=>new Promise(r=>setTimeout(r,ms));
  async function call(t,i,n=0){try{return payload(await mcp.callTool(D,t,i))}catch(e){if(e?.retryable&&n<4){await pause(e.retryAfterMs||1000*2**n);return call(t,i,n+1)}throw e}}
  const q=s=>"'"+s.replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"'",dir='application/vnd.google-apps.folder';
  const look=async(title,parent)=>((await call('search_files',{query:`title = ${q(title)} and ${parent?`parentId = ${q(parent)}`:`mimeType = '${dir}' and owner = 'me'`}`,excludeContentSnippets:true})).files||[]).find(f=>f.title===title);
  let root,ready=false,problem='';
  async function check(){problem='';if(!mcp){problem=w.connect;return}
    try{root=await look('Diory');ready=!!root&&!!await look('Diory.md',root.id)}catch(e){problem=/connect|reauth/.test(e?.code||'')?w.connect:w.fail}}
  await check();
  if(ready){st.remove();return page()}
  const list=(g.diories||[]).filter(d=>d&&d.text),made=new Map(),written=[];
  box.append($('h1','',w.hello),$('p','',w.about));
  const say=d=>{if(!d)return'';try{return String(d).split('/').map(x=>x.length<5?x:new Date(x.slice(0,10)+(x.length<8?'-01':'')+'T12:00').toLocaleDateString(g.lang||undefined,x.length<8?{month:'long',year:'numeric'}:{day:'numeric',month:'long',year:'numeric'})).join(' – ')}catch{return String(d)}};
  for(const d of list){const a=$('article');a.append($('small','',say(d.date)),$('div','',d.text),$('small','',[...d.people||[],...d.places||[]].join(' · ')));box.append(a)}
  if(g.from&&list.length)box.append($('p','',w.from+' '+g.from));
  const msg=$('p','',problem);msg.setAttribute('role','status');const b=$('button','',list.length?w.save:w.open);b.type='button';box.append(msg,b);document.body.append(box);
  // the files
  const two=n=>String(n).padStart(2,'0'),day=d=>`${d.getFullYear()}-${two(d.getMonth()+1)}-${two(d.getDate())}`;
  const stamp=()=>{const d=new Date(),o=-d.getTimezoneOffset(),a=Math.abs(o);return`${day(d)}T${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}${o<0?'-':'+'}${two(a/60|0)}:${two(a%60)}`};
  const slug=(s,plain)=>(plain?s.normalize('NFD').replace(/[\u0300-\u036f]/g,''):s.normalize('NFC')).toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'');
  const file=s=>s.normalize('NFC').trim().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'').replace(/^./u,c=>c.toUpperCase());
  const svg=p=>`'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 99 99"><path d="${p}" fill="none" stroke="royalblue" stroke-width="3"/></svg>'`;
  const P={root:'M50 84V44Q30 40 26 20Q48 22 50 44Q54 26 76 18Q74 40 50 50M30 84H70',people:'M34 26a11 11 0 1 0 1 0M66 26a11 11 0 1 0 1 0M12 82Q12 56 34 56T56 82M62 56Q86 56 88 82',person:'M50 20a14 14 0 1 0 1 0M22 84Q22 56 50 56T78 84',place:'M50 88Q22 54 22 38a28 28 0 0 1 56 0Q78 54 50 88M50 28a10 10 0 1 0 1 0',time:'M14 20H86V86H14ZM14 38H86M32 12V26M68 12V26',memory:'M50 16L60 40L86 42L66 58L72 84L50 70L28 84L34 58L14 42L40 40Z'};
  const draw=d=>typeof d==='string'&&/^[MmLlHhVvCcSsQqTtAaZz0-9 ,.-]{4,300}$/.test(d)?d:P.memory;
  const diory=(d,t,pad='')=>[`id: ${JSON.stringify(d.id)}`,`text: ${JSON.stringify(d.text)}`,d.date&&`date: ${JSON.stringify(d.date)}`,`image: ${svg(d.pic)}`,...(d.links?.length?['links:',...d.links.flatMap(l=>typeof l==='string'?[`  - id: ${JSON.stringify(l)}`]:diory(l,t).map((x,i)=>(i?'    ':'  - ')+x))]:[]),`created: "${t}"`,`modified: "${t}"`].filter(Boolean).map(x=>pad+x);
  const md=(d,t)=>'---\n'+diory(d,t).join('\n')+'\n---\n';
  async function make(title,parent,text){ // made once, also when the button is pressed again
    const k=(parent||'')+'/'+title;if(made.has(k))return made.get(k);
    let f=await look(title,parent);
    if(!f){f={title,...(parent?{parentId:parent}:{}),...await call('create_file',{title,...(parent?{parentId:parent}:{}),...(text==null?{contentMimeType:dir}:{textContent:text,contentMimeType:'text/markdown',disableConversionToGoogleType:true})})};
      if(!f.id)throw Error('not saved');if(text!=null)written.push(f)}
    made.set(k,f);return f}
  b.onclick=async()=>{b.disabled=true;msg.textContent=w.wait;await check();
    if(problem){msg.textContent=problem;b.disabled=false;b.textContent=w.again;return}
    try{
      const t=stamp(),now=day(new Date()),people=new Map(),places=new Map(),days=new Map(),used=new Set();
      const name=(m,k,n)=>{n=String(n).trim();const id=k+'-'+slug(n);if(slug(n))m.set(id,n);return id};
      const mine=g.me?name(people,'people',g.me):'',sender=g.from?name(people,'people',g.from):'';
      const all=list.map(d=>({...d,by:sender}));if(g.from)all.push({text:w.got+' '+g.from+'.',date:now,by:sender,pic:P.people});
      for(const d of all){
        const when=/^\d{4}(-\d\d){0,2}/.exec(String(d.date||''))?.[0],at=when||now;if(!days.has(at))days.set(at,[]);
        let id=at+'-'+(slug(d.name||d.text,true).split('-').slice(0,5).join('-')||'memory'),n=2;const base=id;while(used.has(id))id=base+'-'+n++;used.add(id);
        const links=new Set([...(d.people||[]).map(x=>name(people,'people',x)),...(d.places||[]).map(x=>name(places,'places',x)),d.by].filter(Boolean));
        days.get(at).push({id,text:String(d.text),date:when?String(d.date):undefined,pic:draw(d.pic),links:[...links]})}
      if(!days.has(now))days.set(now,null);
      root=root||await make('Diory');
      for(const [m,k,folder,label,pic,one] of[[people,'people','People',w.people,P.people,P.person],[places,'places','Places',w.places,P.place,P.place]]){
        const f=await make(folder,root.id);
        for(const[id,n]of m)await make(file(n)+'.md',f.id,md({id,text:n,pic:one},t));
        await make(folder+'.md',f.id,md({id:k,text:label,pic,links:[...m.keys()]},t))}
      const years=new Map();
      for(const at of days.keys()){const y=at.slice(0,4),m=at.slice(0,7);if(!years.has(y))years.set(y,new Set());if(m.length===7&&days.get(at))years.get(y).add(m)}
      const label=(x,o)=>new Date(x+'T12:00').toLocaleDateString(g.lang||undefined,o);
      for(const[y,months]of years){const f=await make(y,root.id);
        for(const m of months){const h=await make(m,f.id);
          for(const[at,l]of days)if(l&&at.length===10&&at.startsWith(m))await make(at+'.md',h.id,md({id:at,text:label(at,{day:'numeric',month:'long',year:'numeric'}),date:at,pic:P.time,links:l},t));
          await make(m+'.md',h.id,md({id:m,text:label(m+'-01',{month:'long',year:'numeric'}),date:m,pic:P.time,links:days.get(m)||[]},t))}
        await make(y+'.md',f.id,md({id:y,text:y,date:y,pic:P.time,links:[...months,...(days.get(y)||[])]},t))}
      await make('Options.md',root.id,['# Options','','- Storage: Google Drive',mine&&`- My own diory: \`${mine}\``,'- Pictures: thin line drawings, royalblue',''].filter((x,i)=>x||i===1||i===5).join('\n'));
      await make('AGENTS.md',root.id,skill);
      await make('Diory.md',root.id,md({id:'/',text:'Diory',pic:P.root,links:['people','places',...[...years.keys()].sort()]},t)); // last: tells that everything is made
      window.dioryFolder=root.id;window.dioryFiles=written;box.remove();st.remove();page();
    }catch(e){console.error(e);msg.textContent=w.fail+(e?.message?' ('+e.message+')':'');b.disabled=false;b.textContent=w.again}};
}
