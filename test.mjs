// Run with node --test test.mjs. No packages or network required.
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const html=readFileSync(new URL('index.html',import.meta.url),'utf8');
const code=html.split('<script>')[1].split('</script>')[0];
// Minimal element substitutes for UI state tests, not a layout engine.
function open(language='ko-KR'){
 const nodes=new Map();
 const el=id=>{if(!nodes.has(id))nodes.set(id,{focus(){},value:'',checked:false});return nodes.get(id)};
 const doc={getElementById:el,documentElement:{}};
 const context=vm.createContext({document:doc,navigator:{language},URL,confirm:()=>true,setTimeout:()=>1,clearTimeout(){}});
 const run=source=>vm.runInContext(source,context);
 run(code);
 return {el,run,doc};
}
test('offline policy and no remote scripts',()=>{
 assert.match(html,/default-src 'none'/);assert.doesNotMatch(html,/<script[^>]*src=|fetch\(|XMLHttpRequest/);
});
test('both languages and demo',()=>{
 const {run,doc,el}=open();assert.equal(doc.documentElement.lang,'ko');
 run("action('demo')");el('lang').onchange({target:{value:'en'}});
 assert.equal(doc.documentElement.lang,'en');assert.match(el('app').innerHTML,/Try sample/);
 assert.equal(open('fr').doc.documentElement.lang,'en')
});
test('only user text and no default selection',()=>{
 const {run}=open();const data=[{mapping:{a:{message:{author:{role:'user'},content:{parts:['hello',{}]}}},b:{message:{author:{role:'assistant'},content:{parts:['ignored']}}}}},{messages:[{role:'user',content:'hello'}]}];
 const result=run('parse('+JSON.stringify(JSON.stringify(data))+',"chats.json")');assert.equal(result.items.length,1);assert.equal(result.items[0].text,'hello');assert.equal(result.items[0].selected,false);assert.equal(result.duplicates,1)
});
test('mask patterns in all export modes',()=>{
 const {run}=open('en');
 for(const text of ['example@demo.org','010-1234-5678','192.168.1.1','api_key: example','900101-1234567','ghp_abcdef123']){
  run('cards=[make("goal",'+JSON.stringify(text)+',true)]');
  for(let i=0;i<3;i++)assert.ok(!run('format(selected(),'+i+')').includes(text))
 }
});
test('JSON roundtrip excludes unselected notes',()=>{
 const {run}=open();run("action('demo')");assert.equal(run("parse(format(selected(),2),'notes.json').items.length"),2);
 assert.ok(!run("format(selected(),2)").includes("demo@example.com"));
 assert.equal(run("parse('one\\n\\ntwo','a.txt').items.length"),2);
 assert.throws(()=>run("parse('x'.repeat(6001),'a.txt')"));
});
test('approval resets on edits and language switch without losing text',()=>{
 const {el,run}=open();run("action('demo')");el('approve').onchange({target:{checked:true}});assert.equal(el('save').disabled,false);
 el('text0').oninput({target:{value:'<em>메모</em>'}});assert.ok(el('copy').disabled);
 run("approved=true;lang='en';refresh()");assert.ok(el('save').disabled);assert.equal(el('text0').value,'<em>메모</em>');
});
test('empty and oversized imports fail',()=>{
 const {run}=open();assert.throws(()=>run("parse('{}','file.json')"));
 assert.throws(()=>run("parse(Array.from({length:501},(_,i)=>String(i)).join('\\n\\n'),'file.txt')"))
});
