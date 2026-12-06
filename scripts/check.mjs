import {installPatternRefinements} from '../src/demo-pattern-refinements.js';
import {installListRefinements} from '../src/demo-list-refinements.js';
import {installFeedRefinements} from '../src/demo-feed-refinements.js';
import {installMiscRefinements} from '../src/demo-misc-refinements.js';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { terms,categories,stages,promptFor,getTerm } from '../src/data.js';
import { lessons } from '../src/lessons.js';
import { views } from '../src/demo-views.js';
import {installCoreRefinements} from '../src/demo-core-refinements.js';
import {installMediaRefinements} from '../src/demo-media-refinements.js';
import {installStateRefinements} from '../src/demo-state-refinements.js';
import {installFormRefinements} from '../src/demo-form-refinements.js';
import {installPageExamples} from '../src/page-examples.js';
import {pageJourneys} from '../src/terms-pages.js';
installCoreRefinements(views);installMediaRefinements(views);installStateRefinements(views);installFormRefinements(views);installPageExamples(views);installFeedRefinements(views);installMiscRefinements(views);installListRefinements(views);installPatternRefinements(views);
assert.equal(new Set(terms.map(t=>t.id)).size,terms.length,'Term IDs must be unique');
assert.equal(stages.length,6);
assert.equal(lessons.length,8);
for(const c of categories)assert(terms.some(t=>t.category===c.id),'Empty category: '+c.id);
for(const t of terms){
  for(const key of ['name','en','use','spec','mistake','kind'])assert(t[key],t.id+' missing '+key);
  assert(categories.some(c=>c.id===t.category));assert(stages.some(s=>s.id===t.stage));
  assert(views[t.demo],t.id+' missing demo');
  for(const s of [{},{open:true},{done:true},{page:true},{tab:1,selected:1},{tab:2,expanded:true},{progress:100,done:true}])assert(views[t.demo](s).html,t.id+' blank demo');
  assert(!/[\u4e00-\u9fff]/.test(promptFor(t,'both','en')),t.id+' English prompt has Chinese');
  assert(promptFor(t).includes(t.en));
}
for(const l of lessons){assert.equal(l.sections.length,4);assert.equal(l.quiz.options.length,3);assert(l.quiz.answer>=0&&l.quiz.answer<3);l.terms.forEach(id=>assert(getTerm(id),l.id+' broken term link '+id));assert(getTerm(l.demo),l.id+' broken demo '+l.demo)}
const app=await readFile(new URL('../src/app.js',import.meta.url),'utf8');
const featureBlock=app.match(/const feature=([\s\S]*?);/)[1];
for(const id of featureBlock.matchAll(/'([a-z]+(?:-[a-z]+)+)'/g))assert(getTerm(id[1]),'Broken home feature '+id[1]);
console.log(`Content checks passed: ${terms.length} terms, ${categories.length} categories, ${lessons.length} lessons, six stations; all demo variants and internal lesson/feature links validated.`);

for(const journey of pageJourneys){for(const step of journey.steps)assert(getTerm(step.term),'Broken journey term '+step.term)}
const {workTerms,termWorkTerms,flowWorkTerms,commonAliasAdditions,misleadingAliases}=await import('../src/work-terms.js');
for(const [id,words] of Object.entries(termWorkTerms)){
  assert(getTerm(id),'Unknown jargon parent '+id);
  for(const word of words)assert(workTerms[word],'Unknown working term '+word);
}
for(const [id,refs] of Object.entries(flowWorkTerms)){
  assert(pageJourneys.some(j=>j.id===id),'Unknown flow '+id);
  for(const [word,term] of refs)assert(termWorkTerms[term]?.includes(word),'Missing contextual definition '+term+':'+word);
}
for(const id of [...Object.keys(commonAliasAdditions),...Object.keys(misleadingAliases)])assert(getTerm(id),'Unknown alias target '+id);
for(const t of terms)assert.equal(new Set(t.aliases.map(a=>a.toLowerCase())).size,t.aliases.length,'Duplicate alias '+t.id);
for(const [id,w] of Object.entries(workTerms))for(const key of ['label','fullName','meaning','source','url'])assert(w[key],'Missing '+id+':'+key);
console.log(`Working terminology references passed: ${Object.keys(workTerms).length} definitions, ${Object.keys(termWorkTerms).length} contextual term cards, ${Object.keys(flowWorkTerms).length} flows.`);
