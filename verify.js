'use strict';
const el=id=>document.getElementById(id);
const cfg=window.TIB_CONFIG;
let token=null;
const form=document.createElement('section');
const email=document.createElement('input');email.type='email';email.placeholder='Academy email';email.autocomplete='username';email.setAttribute('aria-label','Academy email');
const password=document.createElement('input');password.type='password';password.placeholder='Password';password.autocomplete='current-password';password.setAttribute('aria-label','Password');
const login=document.createElement('button');login.textContent='Sign in';
const logout=document.createElement('button');logout.textContent='Sign out';logout.hidden=true;
form.append(email,password,login,logout);el('code').before(form);el('verify').disabled=true;
async function request(path,method='GET',body){const r=await fetch(cfg.url.replace(/\/$/,'')+path,{method,headers:{apikey:cfg.publishableKey,'Content-Type':'application/json',...(path.startsWith('/rest/')?{'Accept-Profile':'tib_academy'}:{}),...(token?{Authorization:'Bearer '+token}:{})},...(body?{body:JSON.stringify(body)}:{})});if(!r.ok)throw Error('Request failed ('+r.status+').');const s=await r.text();return s?JSON.parse(s):null}
login.onclick=async()=>{try{token=null;el('verify').disabled=true;const s=await request('/auth/v1/token?grant_type=password','POST',{email:email.value,password:password.value});token=s.access_token;password.value='';el('verify').disabled=false;logout.hidden=false;el('result').textContent='Signed in. Verify your own certificate or an authorized administrator record.'}catch(e){el('result').textContent=e.message}};
logout.onclick=async()=>{try{await request('/auth/v1/logout','POST')}finally{token=null;el('verify').disabled=true;logout.hidden=true;el('result').textContent='Signed out.'}};
el('verify').onclick=async()=>{try{const id=el('code').value.trim();if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))throw Error('Enter a valid certificate UUID.');const rows=await request('/rest/v1/tib_certificates?select=id,assignment,issued_at,revoked_at&id=eq.'+encodeURIComponent(id));if(rows.length!==1){el('result').textContent='Certificate not found or not authorized.';return}const c=rows[0];const a=await request('/rest/v1/tib_exam_assignments?select=course,level&id=eq.'+encodeURIComponent(c.assignment));if(a.length!==1)throw Error('Certificate details not authorized.');el('result').textContent=a[0].course+' | '+a[0].level+' | Issued '+c.issued_at+' | '+(c.revoked_at?'REVOKED':'VALID')}catch(e){el('result').textContent=e.message}};
