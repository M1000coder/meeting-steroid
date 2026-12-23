import fs from "node:fs";import assert from "node:assert";
const html=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
const core=html.match(/\/\*CORE_START\*\/([\s\S]*?)\/\*CORE_END\*\//)[1];
const m={exports:{}};new Function("module","exports",core)(m,m.exports);
const C=m.exports;let n=0;const t=(name,fn)=>{fn();n++;console.log("✓",name)};
// Thu 2026-01-15
const now=new Date(2026,0,15,12);
t("parse: decisions vs actions vs notes",()=>{const p=C.parseNotes(
 "Decision: ship landing page first\n@Sara to draft launch email by Friday\nAction: fix signup bug by 2027-01-15\nMarco will book interviews tomorrow\nBudget discussed at length today ok",now);
 assert.equal(p.decisions.length,1);assert.equal(p.actions.length,3);
 assert.equal(p.actions[0].owner,"Sara");assert.equal(p.actions[2].owner,"Marco")});
t("deadlines: ISO, tomorrow, weekday, in N days",()=>{
 assert.equal(C.parseDeadline("by 2027-01-15",now),"2027-01-15");
 assert.equal(C.parseDeadline("tomorrow",now),"2026-01-16");
 assert.equal(C.parseDeadline("by Friday",now),"2026-01-16");
 assert.equal(C.parseDeadline("in 3 days",now),"2026-01-18");
 assert.equal(C.parseDeadline("someday",now),null)});
t("clean strips markers/owner/date",()=>{const p=C.parseNotes("@Sara to draft email by Friday",now);
 assert.ok(!p.actions[0].text.includes("@"));assert.ok(!/friday/i.test(p.actions[0].text))});
t("agenda total + overdue",()=>{assert.equal(C.agendaTotal([{minutes:10},{minutes:15}]),25);
 assert.equal(C.overdue([{due:"2026-01-01",done:false},{due:"2026-01-01",done:true}],now).length,1)});
t("markdown export has checkboxes, owners, dates",()=>{const md=C.exportMarkdown({title:"Sync",date:"2026-01-15",
 attendees:"Sara",agenda:[{title:"Wins",minutes:10}],decisions:[{text:"Ship it"}],
 actions:[{text:"Draft email",owner:"Sara",due:"2026-01-16",done:false},{text:"Mystery",owner:null,due:null,done:true}],notes:[]});
 assert.ok(md.includes("# Sync"));assert.ok(md.includes("- [ ] Draft email — **@Sara** — due 2026-01-16"));
 assert.ok(md.includes("- [x] Mystery"));assert.ok(md.includes("no owner"))});
t("empty notes don't crash",()=>{const p=C.parseNotes("",now);assert.deepEqual(p,{decisions:[],actions:[],notes:[]})});
t("html: mobile viewport, localStorage, import/export, md download",()=>{
 assert.ok(html.includes("viewport"));assert.ok(html.includes("localStorage"));
 assert.ok(html.includes("Export JSON")&&html.includes("Download .md"))});
console.log(`\n${n}/${n} tests passed`);
