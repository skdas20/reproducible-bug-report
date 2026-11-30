import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from '../site/model.js';
test('keeps non-blank steps in input order and escapes pasted headings',()=>assert.match(analyze(['Browser','Open sample\n\n# Enter input','Expected','Actual']),/1\. Open sample\n2\. \\# Enter input/));
test('requires actual behavior and at least one step',()=>{
 assert.throws(()=>analyze(['Browser','Open','Expected',' ']),/actual behavior/);
 assert.throws(()=>analyze(['Browser',' ','Expected','Actual']),/at least one step/);
});
