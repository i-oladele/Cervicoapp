import {build} from 'esbuild';
import assert from 'node:assert/strict';
const records=new Map(),routes=new Map();
globalThis.__review={records,routes,pushes:[]};
globalThis.Deno={env:{get:key=>key.startsWith('VAPID_')?'test-config':undefined},serve:()=>{}};
const stubs={name:'isolated-server',setup(b){
 b.onResolve({filter:/^npm:|kv_store\.ts$/},a=>({path:a.path,namespace:'mock'}));
 b.onLoad({filter:/.*/,namespace:'mock'},a=>({loader:'js',contents:a.path.includes('kv_store')?`export const compareAndSet=async(k,expected,value)=>{if(JSON.stringify(globalThis.__review.records.get(k))!==JSON.stringify(expected))return false;globalThis.__review.records.set(k,structuredClone(value));return true;};export const get=async k=>structuredClone(globalThis.__review.records.get(k)); export const set=async(k,v)=>globalThis.__review.records.set(k,structuredClone(v));export const del=async k=>globalThis.__review.records.delete(k);export const getByPrefix=async p=>[...globalThis.__review.records].filter(([k])=>k.startsWith(p)).map(([,v])=>structuredClone(v));`:a.path==='npm:hono'?`export class Hono {use(){} get(p,h){globalThis.__review.routes.set('GET '+p,h)} post(p,h){globalThis.__review.routes.set('POST '+p,h)}}`:a.path.includes('cors')?'export const cors=()=>()=>{};':a.path.includes('logger')?'export const logger=()=>()=>{};':'export default {setVapidDetails(){},sendNotification:async(subscription,payload)=>{globalThis.__review.pushes.push(JSON.parse(payload));}};'}));
}};
const output=await build({entryPoints:['supabase/functions/server/index.ts'],bundle:true,write:false,format:'esm',plugins:[stubs]});
await import('data:text/javascript;base64,'+Buffer.from(output.outputFiles[0].text).toString('base64'));
const q=await build({entryPoints:['supabase/functions/server/questionnaire.ts'],bundle:true,write:false,format:'esm'});
const {questions,questionnaireVersion}=await import('data:text/javascript;base64,'+Buffer.from(q.outputFiles[0].text).toString('base64'));
const phone='+2340000000000';
const call=async(path,body)=>routes.get('POST /make-server-bcdc6876'+path)({req:{json:async()=>structuredClone(body),header:()=>undefined},json:(body,status=200)=>({body,status})});
assert.equal((await call('/modules/complete',{phone,engagement:{}})).status,403);
assert.equal((await call('/assessment',{phone,type:'endline',answers:{},questionnaireVersion})).status,403);
const answers=Object.fromEntries(questions.map(q=>[q.id,q.options?(q.kind==='multi'?[q.options[0]]:q.options[0]):q.kind==='number'?(q.id==='1'?'35':'2'):'Test response']));
const rejected=async(changes,version=questionnaireVersion)=>assert.equal((await call('/assessment',{phone,type:'baseline',answers:{...answers,...changes},questionnaireVersion:version})).status,400);
await rejected({},'appendix-II-2026-11');
await rejected({'16':'Yes'});
await rejected({'5':'Other'});
await rejected({'31':'Private health facility'});
await rejected({'29':'No','32':'Other'});
let result=await call('/assessment',{phone,type:'baseline',answers,questionnaireVersion});assert.equal(result.status,200);
assert.equal(records.get(`user:${phone}:assessment:baseline`).answers['32'],null,'Reason for no screening is skipped when screened');
assert.deepEqual([result.body.assessment.score,result.body.assessment.total],[8,11]);assert(result.body.progress.baselineCompletedAt);assert.equal(records.get(`user:${phone}:assessment:baseline`).answers['1'],'35');
assert.equal((await call('/assessment',{phone,type:'baseline',answers,questionnaireVersion})).status,409);
result=await call('/modules/complete',{phone,engagement:{0:5000}});assert.equal(result.status,200);assert(result.body.progress.modulesCompletedAt);
result=await call('/assessment',{phone,type:'endline',answers,questionnaireVersion});assert.equal(result.status,200);assert(result.body.progress.endlineCompletedAt);

assert.equal((await call('/auth/recovery/reset',{phone,code:'123456',pin:'1234'})).status,400);
console.log('PASS: isolated server flow checks—study-order rejection, baseline/endline persistence, duplicate prevention, timestamps and unconfigured/invalid recovery. No live accounts or SMS used.');

const account={phone:'+2340000000001',pin:'1357',city:'Test',facility:'Test',participantCode:'TEST',lga:'Test',language:'en'};
const registered=await call('/auth/register',account);assert.equal(registered.status,200);assert.match(registered.body.recoveryCode,/^[A-F0-9]{4}(-[A-F0-9]{4}){7}$/);
assert(!JSON.stringify([...records.values()]).includes(registered.body.recoveryCode));
const reset=await call('/auth/recovery/reset',{phone:account.phone,code:registered.body.recoveryCode.toLowerCase(),pin:'2468'});assert.equal(reset.status,200);assert.notEqual(reset.body.recoveryCode,registered.body.recoveryCode);
assert.equal((await call('/auth/recovery/reset',{phone:account.phone,code:registered.body.recoveryCode,pin:'1111'})).status,400);
assert.equal((await call('/auth/login',{phone:account.phone,pin:'1357'})).status,401);
assert.equal((await call('/auth/login',{phone:account.phone,pin:'2468'})).status,200);
assert(records.get(`user:${account.phone}:pin`).sessionsRevokedAt);
const rotated=await call('/recovery/generate',{phone:account.phone,pin:'2468'});assert.equal(rotated.status,200);
assert.equal((await call('/auth/recovery/reset',{phone:account.phone,code:reset.body.recoveryCode,pin:'9999'})).status,400);
assert.equal((await call('/auth/recovery/reset',{phone:account.phone,code:rotated.body.recoveryCode,pin:'9999'})).status,200);
console.log('PASS: hashed recovery codes, PIN reset, old-code rejection, old-PIN rejection, session revocation and authenticated code replacement.');

const appointmentPhone=account.phone;
const today=new Date(Date.now()+3600000).toISOString().slice(0,10);
assert.equal((await call('/screening',{phone:appointmentPhone,age:35,center:'asubiaro',date:'2026-02-30',reminder:false})).status,400);
assert.equal((await call('/screening',{phone:appointmentPhone,age:35,center:'unknown',date:today,reminder:false})).status,400);
// Asubiaro screens on Fridays only, except closed dates (three weeks covers a closure and an open Friday)
const facilitiesBuild=await build({entryPoints:['supabase/functions/server/facilities.ts'],bundle:true,write:false,format:'esm'});
const {closedDates}=await import('data:text/javascript;base64,'+Buffer.from(facilitiesBuild.outputFiles[0].text).toString('base64'));
assert.deepEqual(closedDates.asubiaro.slice(0,3),['2026-12-25','2026-12-28','2027-01-01']);
for(let i=0;i<21;i++){const day=new Date(Date.parse(today)+i*86400000),date=day.toISOString().slice(0,10);const expected=day.getUTCDay()===5&&!closedDates.asubiaro.includes(date)?200:400;assert.equal((await call('/screening',{phone:appointmentPhone,age:35,center:'asubiaro',date,reminder:false})).status,expected,`Asubiaro ${date}`);}
const openFriday=Array.from({length:21},(_,i)=>new Date(Date.parse(today)+i*86400000)).find(d=>d.getUTCDay()===5&&!closedDates.asubiaro.includes(d.toISOString().slice(0,10))).toISOString().slice(0,10);
assert.equal((await call('/screening',{phone:appointmentPhone,age:35,center:'asubiaro',date:openFriday,reminder:true})).status,400,'Reminders need a push subscription');
records.set(`user:${appointmentPhone}:push-subscription`,{endpoint:'https://example.invalid/push'});
// Oke-Ogbo gives health education only, so it cannot be booked on any day
for(let i=0;i<7;i++)assert.equal((await call('/screening',{phone:appointmentPhone,age:35,center:'oke-ogbo',date:new Date(Date.parse(today)+i*86400000).toISOString().slice(0,10),reminder:false})).status,400);
const booking={phone:appointmentPhone,age:35,center:'asubiaro',date:openFriday,reminder:true};
assert.equal((await call('/screening',booking)).status,200);
// Reminders go out 0–2 days ahead; move the saved booking so the check does not depend on the weekday it runs
const patchBooking=(change)=>records.set(`user:${appointmentPhone}:screening`,{...records.get(`user:${appointmentPhone}:screening`),...change});
patchBooking({date:today,center:'oke-ogbo'});
assert.equal((await call('/reminders/run',{})).body.accepted,0,'No reminder for an earlier Oke-Ogbo booking');
patchBooking({center:'asubiaro'});
const run=await call('/reminders/run',{});assert.equal(run.body.accepted,1);assert.equal(globalThis.__review.pushes.length,1);
assert.equal((await call('/reminders/run',{})).body.accepted,0);
await call('/screening/completed',{phone:appointmentPhone,completed:true});
patchBooking({date:openFriday});
await call('/screening',booking);
assert.equal(records.get(`user:${appointmentPhone}:screening`).completed,true);
patchBooking({date:today});
assert.equal((await call('/reminders/run',{})).body.accepted,0);
await call('/push-subscription/disable',{phone:appointmentPhone});assert.equal(records.get(`user:${appointmentPhone}:screening`).reminder,false);
console.log('PASS: appointment validation, push prerequisite, simulated reminder sending, duplicate suppression, preserved completion and reminder opt-out.');
