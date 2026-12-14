import test from 'node:test';
import assert from 'node:assert/strict';
import {
  add,
  subtract,
  multiply,
  divide
} from '../src/calculator.js';

// 加法
test('adds positive numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('adds negative numbers', () => {
  assert.equal(add(-2, 1), -1);
});

// 減法
test('subtracts positive numbers', () => {
  assert.equal(subtract(5, 3), 2);
});

test('subtracts negative numbers', () => {
  assert.equal(subtract(-3, -2), -1);
});

// 乘法
test('multiplies positive numbers', () => {
  assert.equal(multiply(2, 3), 6);
});

test('multiplies negative numbers', () => {
  assert.equal(multiply(-2, 3), -6);
});

// 除法
test('divides positive numbers', () => {
  assert.equal(divide(6, 2), 3);
});

test('divides negative numbers', () => {
  assert.equal(divide(-6, 2), -3);
});

test('throws an error when dividing by zero', () => {
  assert.throws(
    () => divide(5, 0),
    /Cannot divide by zero/
  );
});
