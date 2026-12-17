import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_CALCULATOR_STATE,
  applyUnary,
  backspace,
  clearCalculator,
  evaluateEquals,
  formatDisplayWithSeparators,
  inputConstant,
  inputDecimal,
  inputDigit,
  inputOperator,
  toggleAngleUnit,
} from './calculatorEngine';

function pressDigits(state: typeof INITIAL_CALCULATOR_STATE, str: string) {
  let next = state;
  for (const ch of str) {
    if (ch === '.') {
      next = inputDecimal(next);
    } else {
      next = inputDigit(next, ch);
    }
  }
  return next;
}

test('basic multiplication 7 x 8 = 56 and adds history entry', () => {
  let s = INITIAL_CALCULATOR_STATE;
  s = inputDigit(s, '7');
  s = inputOperator(s, '*');
  s = inputDigit(s, '8');
  s = evaluateEquals(s);

  assert.equal(s.displayValue, '56');
  assert.equal(s.history.length, 1);
  assert.equal(s.history[0].expression, '7 × 8');
  assert.equal(s.history[0].result, '56');
});

test('floating point precision handles 0.1 + 0.2 cleanly', () => {
  let s = pressDigits(INITIAL_CALCULATOR_STATE, '0.1');
  s = inputOperator(s, '+');
  s = pressDigits(s, '0.2');
  s = evaluateEquals(s);

  assert.equal(s.displayValue, '0.3');
});

test('chaining operations and repeating equals works accurately', () => {
  let s = pressDigits(INITIAL_CALCULATOR_STATE, '10');
  s = inputOperator(s, '+');
  s = pressDigits(s, '5');
  s = inputOperator(s, '*');
  assert.equal(s.displayValue, '15');

  s = pressDigits(s, '2');
  s = evaluateEquals(s);
  assert.equal(s.displayValue, '30');

  // Repeat '=' multiplies by 2 again
  s = evaluateEquals(s);
  assert.equal(s.displayValue, '60');
});

test('division by zero enters recoverable Error state', () => {
  let s = pressDigits(INITIAL_CALCULATOR_STATE, '9');
  s = inputOperator(s, '/');
  s = pressDigits(s, '0');
  s = evaluateEquals(s);

  assert.equal(s.error, true);
  assert.equal(s.displayValue, 'Error');

  // Typing a new digit recovers cleanly
  s = inputDigit(s, '4');
  assert.equal(s.error, false);
  assert.equal(s.displayValue, '4');
});

test('percentage relative to previous operand in addition', () => {
  let s = pressDigits(INITIAL_CALCULATOR_STATE, '200');
  s = inputOperator(s, '+');
  s = pressDigits(s, '15');
  s = applyUnary(s, '%');
  assert.equal(s.displayValue, '30');
  s = evaluateEquals(s);
  assert.equal(s.displayValue, '230');
});

test('scientific operations respect DEG/RAD and constants', () => {
  let s = pressDigits(INITIAL_CALCULATOR_STATE, '90');
  s = applyUnary(s, 'sin');
  assert.equal(s.displayValue, '1');

  s = toggleAngleUnit(s);
  assert.equal(s.angleUnit, 'RAD');
  s = inputConstant(s, 'pi');
  s = applyUnary(s, 'cos');
  assert.equal(s.displayValue, '-1');
});

test('backspace, clear entry, and separator formatting', () => {
  let s = pressDigits(INITIAL_CALCULATOR_STATE, '1234');
  assert.equal(formatDisplayWithSeparators(s.displayValue), '1,234');

  s = backspace(s);
  assert.equal(s.displayValue, '123');

  s = clearCalculator(s, 'AC');
  assert.equal(s.displayValue, '0');
});
