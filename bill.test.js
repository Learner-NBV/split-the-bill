// bill.test.js: run it with  node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { total, withTip, eachPays } from './bill.js';

test('adds up every item', () => {
  assert.equal(total([{ price: 250 }, { price: 120 }, { price: 80 }]), 450);
});
test('one item costs its own price', () => {
  assert.equal(total([{ price: 90 }]), 90);
});
test('a 10 percent tip on 450 makes 495', () => {
  assert.equal(withTip(450, 10), 495);
});
test('three friends split 495', () => {
  assert.equal(eachPays(495, 3), 165);
});
test('nobody can’t pay', () => {
  assert.throws(() => eachPays(495, 0));
});
