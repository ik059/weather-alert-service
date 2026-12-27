import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkAlert } from './threshold';

test("-2 is less than 0", ()=>{
    const result = checkAlert(-2,'below',0)
    assert.equal(result, true)
})