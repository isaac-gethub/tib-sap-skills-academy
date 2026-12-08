'use strict';
/* TIB SAP Skills Academy: sign-in with the TIB account and save lab progress to it.
   The browser copy (app.js) stays the working copy, so the page still works offline.
   Table: public.tib_academy_progress (one row per user, course and lab; owner only). */
(function(){
const cfg=window.TIB_CONFIG||{},AUTH='tib-academy-auth';let ses=null,trusted=false;
const bar=document.getElementById('account'),note=document.getElementById('notice');
const LOCAL='Sign in with your TIB account to open the academy. Your progress is then saved to your account and in this browser. Do not enter real client evidence.';
function gate(on){document.documentElement.classList.toggle('gated',!!on)}
const CLOUD='Your progress is saved to your TIB account and in this browser. Do not enter real client evidence.';
async function api(path,method,body,extra){const h={apikey:cfg.publishableKey,'Content-Type':'application/json'};
 if(ses&&path.startsWith('/rest/v1/'))h.Authorization='Bearer '+ses.access_token;Object.assign(h,extra||{});
 const r=await fetch(cfg.url.replace(/\/$/,'')+path,{method:method||'GET',headers:h,body:body?JSON.stringify(body):undefined});
 const t=await r.text();if(!r.ok){const e=Error('Request failed ('+r.status+')');e.status=r.status;throw e}return t?JSON.parse(t):null}
function keep(s){ses=s;try{s?localStorage.setItem(AUTH,JSON.stringify({r:s.refresh_token,e:s.user&&s.user.email})):localStorage.removeItem(AUTH)}catch{}}
function say(t){const s=document.getElementById('acctStatus');if(s)s.textContent=t||''}
function draw(){bar.replaceChildren();gate(!ses&&!trusted);
 if(ses){const who=document.createElement('span');who.textContent='Signed in as '+(ses.user&&ses.user.email||'your TIB account')+'. ';bar.append(who);
  const b=document.createElement('button');b.textContent='Sign out';b.onclick=async()=>{try{await api('/auth/v1/logout','POST',null,{Authorization:'Bearer '+ses.access_token})}catch{}keep(null);trusted=false;draw()};bar.append(b);note.textContent=CLOUD;links()}
 else{const f=document.createElement('form');f.className='toolbar';f.innerHTML='<input id="acctEmail" type="email" autocomplete="username" placeholder="TIB e-mail" aria-label="TIB e-mail" required><input id="acctPass" type="password" autocomplete="current-password" placeholder="Password" aria-label="Password" required><button class="primary">Sign in</button>';
  f.onsubmit=async e=>{e.preventDefault();say('Signing in...');try{const s=await api('/auth/v1/token?grant_type=password','POST',{email:f.querySelector('#acctEmail').value.trim(),password:f.querySelector('#acctPass').value});keep(s);draw();await pull()}catch(x){say(x.status===400?'The e-mail or password is not right.':'Could not sign in. Check your connection and try again.')}};bar.append(f);note.textContent=LOCAL}
 const s=document.createElement('span');s.id='acctStatus';s.setAttribute('role','status');bar.append(' ',s)}
async function links(){const w=document.createElement('span');w.id='acctLinks';w.style.marginLeft='12px';const mk=(t,h)=>{const l=document.createElement('a');l.href=h;l.textContent=t;l.style.marginRight='12px';return l};
 w.append(mk('Cloud submission and review','cloud.html'));bar.append(w);
 try{const r=await api('/rest/v1/tib_academy_reviewers?select=role&role=eq.administrator&limit=1');if(r&&r.length&&ses)w.append(mk('Administration','admin.html'))}catch{}}
function parts(k){const m=/^((?:SEC|CTL)-\d{2})-([123])$/.exec(k);return m?{course_id:m[1],lab:+m[2]}:null}
async function push(k){const p=parts(k);if(!ses||!p||!state[k])return;
 try{await api('/rest/v1/tib_academy_progress?on_conflict=user_id,course_id,lab','POST',Object.assign({payload:state[k],updated_at:state[k].updated||new Date().toISOString()},p),{Prefer:'resolution=merge-duplicates,return=minimal'});say('Saved to your account.')}
 catch(x){if(x.status===401){keep(null);draw();say('Please sign in again to save to your account.')}else say('Saved in this browser. It will go to your account when you are online.')}}
async function pull(){if(!ses)return;try{const rows=await api('/rest/v1/tib_academy_progress?select=course_id,lab,payload,updated_at');const seen={};let changed=false;
  for(const r of rows||[]){const k=r.course_id+'-'+r.lab;seen[k]=1;const mine=state[k];if(!mine||String(r.payload.updated||r.updated_at)>String(mine.updated||'')){state[k]=r.payload;changed=true}else if(String(mine.updated||'')>String(r.payload.updated||r.updated_at))await push(k)}
  for(const k of Object.keys(state))if(!seen[k]&&parts(k))await push(k);
  if(changed){basePersist();render();if(current)loadLab()}say('Your account and this browser are up to date.')}catch(x){say('Could not read your account just now. Your work in this browser is safe.')}}
const basePersist=persist;
persist=function(){const ok=basePersist();if(ses&&current)push(key());return ok};
window.addEventListener('online',()=>{if(ses)pull()});
(async function(){draw();if(!cfg.url||!cfg.publishableKey){bar.hidden=true;gate(false);return}let saved=null;try{saved=JSON.parse(localStorage.getItem(AUTH)||'null')}catch{}
 if(saved&&saved.r){try{const s=await api('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:saved.r});keep(s);draw();await pull()}catch(x){if(x.status===400||x.status===401)keep(null);else trusted=true;draw();if(trusted)say('You are offline. Your saved sign-in is used, and your work stays in this browser until you are online.')}}})();
})();
