const escaped=(s)=>s.trim().replace(/[\\`*_{}\[\]()#+.!<>]/g,'\\$&');
const paragraph=(s)=>s.trim().split(/\r?\n/).map(escaped).join(' ');
export function analyze([env,repro,expected,actual]){
 const steps=repro.split(/\r?\n/).map(escaped).filter(Boolean);
 if(!env.trim()||!expected.trim()||!actual.trim()||!steps.length) throw new Error('Enter an environment, at least one step, expected behavior, and actual behavior.');
 if(steps.length>50)throw new Error('Use 50 steps or fewer. Isolate the smallest reproduction.');
 return ['# Bug report','','## Environment','',paragraph(env),'','## Steps to reproduce','',
  ...steps.map((step,i)=>`${i+1}. ${step}`),'','## Expected behavior','',paragraph(expected),'',
  '## Actual behavior','',paragraph(actual),'','## Before filing','','Review the report for private paths, tokens, and personal data.',''].join('\n');
}
