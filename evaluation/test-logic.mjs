// Pilot: execute the two actual inline scripts with the same limited DOM double.
// No layout, rendering, keyboard handling or browser accessibility is simulated.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const digitStrings = ["۰۱۲۳۴۵۶۷۸۹", "٠١٢٣٤٥٦٧٨٩"];
const num = text => Number(String(text).replace(/[۰-۹٠-٩]/g,
  d => digitStrings.map(s => s.indexOf(d)).find(n => n >= 0)));
const local = text => text.replace(/\d/g, d => digitStrings[0][Number(d)]);

function execute(html, cfg) {
  const parsed = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
  assert.equal(parsed.length, new Set(parsed).size, "unique IDs");
  assert.match(html, /<html\b[^>]*lang="fa"[^>]*dir="rtl"/i);
  assert.doesNotMatch(html, /\b(?:src|href)=["'](?:https?:|\/\/)|\burl\(\s*["']?(?:https?:|\/\/)/i);
  let active;
  class Element {
    constructor(id) {
      this.id = id; this.value = id === "status" ? "all" : "";
      this.children = []; this.textContent = ""; this.hidden = false;
      this.dataset = {}; this.listeners = {}; this.attributes = {};
      this.isConnected = true; this.open = false;
    }
    setAttribute(k,v) { this.attributes[k] = v; }
    addEventListener(k,fn) { (this.listeners[k] ??= []).push(fn); }
    dispatch(k) { for (const fn of this.listeners[k] ?? []) fn({preventDefault(){},target:this}); }
    replaceChildren() { this.children.forEach(c => {c.isConnected = false; if(c.button)c.button.isConnected=false;}); this.children = []; }
    append(...items) {this.children.push(...items);}
    querySelector(s) { assert.equal(s, "button"); return this.button ??= new Element("row-button"); }
    focus() {active = this;}
    showModal() {this.open = true;}
    close() {this.open = false; this.dispatch("close");}
  }
  const els = new Map(parsed.map(id => [id, new Element(id)]));
  const get = id => { assert(els.has(id), "Missing element " + id); return els.get(id); };
  const document = {getElementById: get, createElement: tag => new Element(tag)};
  const context = vm.createContext({document, console});
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length,1);
  vm.runInContext(scripts[0][1], context, {timeout: 2000});
  const records = JSON.parse(vm.runInContext("JSON.stringify(" + cfg.data + ")", context));
  const search = get(cfg.search), status = get("status"), list = get(cfg.rows);
  const setSearch = value => {search.value = value; search.dispatch("input");};
  const setStatus = value => {status.value = value; status.dispatch("change");};
  const assertCount = count => {
    assert.equal(list.children.length,count);
    assert.equal(num(get("result-count").textContent.match(/[\d۰-۹٠-٩]+/)[0]),count);
  };
  function countsCorrect() {
    assert.equal(num(get("count-all").textContent), records.length);
    for (const key of new Set(records.map(r => r.status)))
      assert.equal(num(get("count-" + key).textContent),records.filter(r => r.status === key).length);
  }
  const first = records[0], otherStatus = records.find(r => r.status !== first.status).status;
  assertCount(records.length); countsCorrect();
  setSearch(first.name); assertCount(records.filter(r => r.name.includes(first.name)).length);
  assert(list.children.some(row => row.innerHTML.includes(first.ref)));
  setSearch(first.ref); assertCount(1);
  setSearch(local(first.ref)); assertCount(1);
  setStatus(first.status); assertCount(1);
  setStatus(otherStatus); assertCount(0);
  assert.equal(get("empty").hidden,false);
  get("empty-reset").dispatch("click"); assertCount(records.length); countsCorrect();
  assert.equal(search.value,""); assert.equal(status.value,"all");
  setStatus(first.status); assertCount(records.filter(r=>r.status===first.status).length);
  setSearch(first.ref);
  const trigger = list.children[0].querySelector("button");
  trigger.focus(); trigger.dispatch("click");
  assert.equal(get(cfg.dialog).open,true);
  assert.equal(get(cfg.detailRef).textContent,first.ref);
  assert.equal(get(cfg.detailName).textContent,first.name);
  get(cfg.close).dispatch("click");
  assert.equal(get(cfg.dialog).open,false); assert.equal(active,trigger);
  assert.equal(status.value,first.status); assert.equal(search.value,first.ref); assertCount(1);
  get("reset").dispatch("click"); assertCount(records.length); countsCorrect();
  assert.equal(search.value,""); assert.equal(status.value,"all");
  return {rows: records.length, statuses: [...new Set(records.map(r=>r.status))].length,
    result: "PASS: initial counts, name/reference/Persian digit search, combined filters, empty and reset, selected detail, explicit close and simulated focus return, preserved filters"};
}

for (const [mode, cfg] of Object.entries({
  baseline: {data:"appointments", search:"search", rows:"appointments", dialog:"appointment-dialog", detailRef:"dialog-ref", detailName:"dialog-name", close:"dialog-close"},
  "with-skill": {data:"fixtures", search:"query", rows:"rows", dialog:"detail-dialog", detailRef:"detail-ref", detailName:"detail-name", close:"close-button"}
})) {
  const html = fs.readFileSync(new URL("./"+mode+"/index.html",import.meta.url),"utf8");
  console.log(mode, execute(html,cfg));
}
