import assert from 'node:assert/strict';
const base=process.env.TEST_BASE_URL||'http://localhost:3000';
let cookie='';
async function request(path,options={}){const headers={Origin:base,...options.headers};if(cookie)headers.Cookie=cookie;const res=await fetch(base+path,{...options,headers,redirect:'manual'});const set=res.headers.get('set-cookie');if(set)cookie=set.split(';')[0];return res}
for(const path of ['/','/music','/videos','/lyrics','/about','/gallery','/shows','/contact','/admin/login','/robots.txt','/sitemap.xml']){const r=await request(path);assert.equal(r.status,200,path)}
assert.equal((await request('/not-a-page')).status,404);
assert.equal((await request('/api/admin/entries',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})).status,401);
let res=await request('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:process.env.TEST_ADMIN_EMAIL,password:process.env.TEST_ADMIN_PASSWORD})});assert.equal(res.status,200,'login');
assert.equal((await request('/admin')).status,200);
const slug='integration-test-'+Date.now();
const entry={kind:'track',title:'Test track',slug,description:'Integration test',body:'नमस्ते',imageUrl:'',mediaUrl:'',externalUrl:'',category:'Single',eventDate:'',location:'',published:true,featured:false};
res=await request('/api/admin/entries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(entry)});assert.equal(res.status,200);
res=await request('/api/admin/entries');const created=(await res.json()).find(x=>x.slug===slug);assert.ok(created);assert.equal(created.body,'नमस्ते');
assert.equal((await request('/music/'+slug)).status,200);assert.equal((await request('/lyrics/'+slug)).status,200);
res=await request('/api/admin/entries',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({...entry,id:created.id,title:'Updated track',published:false})});assert.equal(res.status,200);assert.equal((await request('/music/'+slug)).status,404);
const wav=Buffer.alloc(48);wav.write('RIFF',0);wav.write('WAVE',8);const form=new FormData();form.append('file',new Blob([wav],{type:'audio/wav'}),'test.wav');res=await request('/api/media',{method:'POST',body:form});assert.equal(res.status,201);const uploaded=await res.json();res=await request(uploaded.url,{headers:{Range:'bytes=0-3'}});assert.equal(res.status,206);assert.equal(await res.text(),'RIFF');
res=await request('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Test User',email:'test@example.test',phone:'123',bookingType:'Other',eventDate:'',message:'Integration test'})});assert.equal(res.status,201);res=await request('/api/admin/inquiries');const inquiry=(await res.json()).find(x=>x.message==='Integration test');assert.ok(inquiry);
for(const [resource,id] of [['entries',created.id],['media',Number(uploaded.url.split('/').pop())],['inquiries',inquiry.id]]){res=await request('/api/admin/'+resource,{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({id})});assert.equal(res.status,200)}
res=await request('/api/auth/logout',{method:'POST'});assert.equal(res.status,200);assert.equal((await request('/api/admin/entries')).status,401);
console.log('Smoke tests passed: pages, authorization, login, publishing, UTF-8 lyrics, upload/range, booking, cleanup and logout.');
