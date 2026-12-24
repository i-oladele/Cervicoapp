import {build} from 'esbuild';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const compiled=await build({entryPoints:['supabase/functions/server/questionnaire.ts'],bundle:true,write:false,format:'esm'});
const {questions,scoreKnowledge}=await import('data:text/javascript;base64,'+Buffer.from(compiled.outputFiles[0].text).toString('base64'));
assert.equal(questions.length,46);
assert.deepEqual(questions.map(q=>q.id),Array.from({length:46},(_,i)=>String(i+1)),'Questions must be numbered 1–46 in order');
assert.deepEqual(['A','B','C','D'].map(section=>questions.filter(q=>q.section===section).length),[13,13,7,13]);
// Knowledge score: the 11 True/False statements (Q16–26), 1 point per correct answer; Don't know scores 0
const byId=Object.fromEntries(questions.map(q=>[q.id,q]));
const correct={16:'True',17:'True',18:'True',19:'True',20:'False',21:'False',22:'True',23:'True',24:'False',25:'True',26:'True'};
for(const [id,answer] of Object.entries(correct)){assert.deepEqual(byId[id].options,['True','False','Don’t know']);assert.equal(byId[id].when,null,`Q${id} is asked of every woman`);assert.deepEqual(byId[id].options.filter(o=>scoreKnowledge({[id]:o}).items[id]===1),[answer],`Q${id} answer key`);}
assert.deepEqual([scoreKnowledge(correct).score,scoreKnowledge(correct).total],[11,11]);
assert.equal(scoreKnowledge({'14':'Yes','15':['Friends']}).score,0,'Awareness questions are not scored');
for(const q of questions){if(q.when)assert.ok(byId[q.when[0]].options.includes(q.when[1])&&Number(q.when[0])<Number(q.id),`Q${q.id} skip rule`);for(const o of q.specify||[])assert.ok(q.options.includes(o),`Q${q.id} specify option ${o}`);}
const {yorubaQuestions,yorubaOptions}=await import('data:text/javascript;base64,'+Buffer.from((await build({entryPoints:['src/app/components/questionnaireYoruba.ts'],bundle:true,write:false,format:'esm'})).outputFiles[0].text).toString('base64'));
assert.deepEqual(Object.keys(yorubaQuestions),questions.map(q=>q.id),'Yoruba questions must match the English ones');
const allOptions=new Set(questions.flatMap(q=>q.options||[]));
assert.deepEqual([...allOptions].filter(o=>!yorubaOptions[o]),[],'Options without Yoruba');
assert.deepEqual(Object.keys(yorubaOptions).filter(o=>!allOptions.has(o)),[],'Unused Yoruba options');
const shown=(type,answers)=>questions.filter(q=>(type==='endline'||q.section!=='D')&&(!q.when||answers[q.when[0]]===q.when[1]));
assert.equal(shown('baseline',{'14':'Yes','27':'Yes','29':'Yes'}).length,32);
assert.equal(shown('endline',{'14':'No','27':'No','29':'No'}).length,41);
const handlers={};let notification;
vm.runInNewContext(fs.readFileSync('public/sw.js','utf8'),{self:{addEventListener:(name,fn)=>handlers[name]=fn,registration:{showNotification:async(title,options)=>notification={title,options}}}});
let pending;handlers.push({data:{json:()=>({title:'Ìránnilétí àyẹ̀wò',body:'Ọjọ́ àyẹ̀wò rẹ',data:{url:'/'}})},waitUntil:p=>pending=p});await pending;
assert.equal(notification.title,'Ìránnilétí àyẹ̀wò');assert.equal(notification.options.body,'Ọjọ́ àyẹ̀wò rẹ');
await build({entryPoints:['supabase/functions/server/index.ts'],bundle:true,write:false,platform:'neutral',external:['npm:*','jsr:*']});

// Translations, library content and review regressions
const stubReact={name:'stub-react',setup(b){b.onResolve({filter:/^react(\/jsx-runtime)?$/},a=>({path:a.path,namespace:'stub'}));b.onLoad({filter:/.*/,namespace:'stub'},()=>({contents:'export const createContext=()=>({});export const useContext=()=>({});export const useEffect=()=>{};export const useState=v=>[v,()=>{}];export const jsx=()=>null;export const jsxs=()=>null;export const Fragment=null;',loader:'js'}));}};
const load=async entry=>{const out=await build({entryPoints:[entry],bundle:true,write:false,format:'esm',platform:'neutral',jsx:'automatic',plugins:[stubReact]});return import('data:text/javascript;base64,'+Buffer.from(out.outputFiles[0].text).toString('base64'));};
const {translations}=await load('src/app/components/LanguageContext.tsx');
const missingYo=Object.keys(translations.en).filter(k=>!translations.yo[k]);
const missingEn=Object.keys(translations.yo).filter(k=>!translations.en[k]);
assert.deepEqual(missingYo,[],'English keys without Yoruba: '+missingYo.join(', '));
assert.deepEqual(missingEn,[],'Yoruba keys without English: '+missingEn.join(', '));
const {librarySlides}=await load('src/app/libraryContent.ts');
for(const s of librarySlides)for(const f of ['unit','heading','body'])for(const l of ['en','yo'])assert.ok(s[f][l]?.trim(),`Slide ${s.id} missing ${f}.${l}`);
const allText=l=>librarySlides.map(s=>s.heading[l]+' '+s.body[l]).join(' ');
assert.match(allText('en'),/witchcraft/i,'Myth vs Fact (witchcraft) slide missing');
assert.match(allText('en'),/embarrassment/i,'Barriers slide missing');
assert.match(allText('en'),/second most common cancer among women in Nigeria[\s\S]*GLOBOCAN/,'Nigeria burden statement or citation missing');
assert.match(allText('en'),/contraceptive pill/,'Oral contraceptives are in the FAQ, so the risk slide must cover them too');
assert.match(translations.yo['library.faq3.a'],/ìdènà oyún/,'Yoruba FAQ 3 must match English (oral contraceptives)');
assert.ok(librarySlides.some(s=>s.action==='book'),'Book Screening Appointment slide missing');
assert.ok(librarySlides.filter(s=>s.image).length<=2,'Anatomy image should not repeat on every slide');
const illustrationSource=fs.readFileSync('src/app/components/SlideIllustration.tsx','utf8');
for(const s of librarySlides.filter(s=>!s.image))assert.ok(new RegExp(`^  "?${s.id}"?: \\{`,'m').test(illustrationSource),`Slide ${s.id} has no picture`);
assert.ok(fs.existsSync('src/assets/uterineAnatomy.webp'),'Existing anatomy image must be kept');
for(const key of ['home.logout','push.test','push.iosSteps'])assert.ok(translations.en[key]&&translations.yo[key],`Missing translation ${key}`);
assert.ok(!fs.readFileSync('public/sw.js','utf8').includes('/icon-192x192.png'),'Notification icon must point to an existing file');
for(const icon of JSON.parse(fs.readFileSync('public/manifest.json','utf8')).icons)assert.ok(fs.existsSync('public'+icon.src),`Manifest icon missing: ${icon.src}`);
assert.doesNotMatch(allText('en')+Object.values(translations.en).join(' '),/also known as a Pap test|regardless of sexual history|prevent cancer completely|21.65/i);
const faqCount=Number(fs.readFileSync('src/app/components/LibraryScreen.tsx','utf8').match(/FAQ_COUNT = (\d+)/)[1]);
for(let i=1;i<=faqCount;i++)for(const l of ['en','yo'])assert.ok(translations[l][`library.faq${i}.q`]&&translations[l][`library.faq${i}.a`],`FAQ ${i} missing in ${l}`);
assert.match(Object.keys(translations.en).filter(k=>k.startsWith('library.faq')).map(k=>translations.en[k]).join(' '),/\bVIA\b[^.]*\(visual inspection with acetic acid\)/,'FAQ on VIA missing');
for(const f of fs.readdirSync('src/assets'))assert.ok(fs.statSync('src/assets/'+f).size<500_000,`Asset ${f} is over 500 KB`);
// Landing page: both languages present, and no lesson facts (they are locked until the baseline is done)
const landing=await load('src/landing/content.ts');
const landingText=[...Object.values(landing.copy),...landing.steps.flatMap(s=>[s.title,s.body]),...landing.questions.flatMap(q=>[q.q,q.a])];
for(const item of landingText)for(const l of ['en','yo'])assert.ok(item[l]?.trim(),`Landing text missing ${l}: ${item.en}`);
assert.doesNotMatch(landingText.map(i=>i.en+' '+i.yo).join(' '),/HPV|papilloma|\bVIA\b|Pap smear|HIV|hygiene|symptom|partners|30.49|àmì àìsàn/i,'Landing page must not teach what the baseline questionnaire tests');
const ui=['AssessmentScreen','AuthScreen','HomeScreen','LibraryScreen','ScreeningScreen','ScreeningCompletionModal','PushNotificationSettings'].map(n=>fs.readFileSync(`src/app/components/${n}.tsx`,'utf8')).join('\n');
for(const english of ['Complete your baseline assessment before','Complete baseline and learning modules','>Section {','Study facility<','Questionnaire serial number<','Forgot PIN?<','Have you done your','"Completed"','Book Screening Appointment','Enable push notifications before','Choose a centre and','Please specify"'])assert.ok(!ui.includes(english),`Hard-coded English left in UI: ${english}`);
assert.match(translations.en['auth.phoneError'],/0 followed by 10 digits/,'Phone error should mention numbers starting with 0');
assert.ok(!/Ikirun|Ipetu/.test(fs.readFileSync('src/app/components/AuthScreen.tsx','utf8')),'Control-group facilities should not be offered at registration');
console.log('Passed questionnaire structure, skip logic, Yoruba notification display, server compilation, English/Yoruba key parity, library content and review regressions, 11-statement knowledge scoring. Live delivery remains unverified.');
