import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { estimateMonthlyPayroll2026 as estimate } from '../src/utils/payroll2026.js';

// Captured from the official 2026 BMF public wage-tax form on 2026-12-14.
// Synthetic examples only; the estimator makes no requests to BMF.
const fixtures = JSON.parse(readFileSync(new URL('./fixtures/bmf-monthly-payroll-2026.json', import.meta.url)));
const baseline = { ...fixtures[0].input, churchRate: '0' };
for (const { input, expected } of fixtures) {
  test(`Official BMF payroll: monthly €${input.gross}, class ${input.taxClass}`, () => {
    const actual = estimate(input);
    for (const [key, value] of Object.entries(expected)) assert.equal(actual[key], value, key);
    assert.equal(actual.gross - actual.net, actual.total);
    assert.equal(actual.total, actual.wageTax + actual.solidarity + actual.churchTax
      + Object.values(actual.contributions).reduce((sum, value) => sum + value, 0));
  });
}

test('Statutory employee deductions and net for €3,000, no church tax', () => {
  const { contributions, net } = estimate(baseline);
  assert.deepEqual(contributions, { health: 26250, care: 7200, pension: 27900, unemployment: 3900 });
  assert.equal(net, 205442);
});

test('Health and care apply the monthly ceiling, not the eligibility threshold', () => {
  const atCap = estimate({ ...baseline, gross: '5812.50' }).contributions;
  const aboveCap = estimate({ ...baseline, gross: '6500.00' }).contributions;
  assert.equal(atCap.health, 50859);
  assert.equal(atCap.care, 13950);
  assert.equal(aboveCap.health, atCap.health);
  assert.equal(aboveCap.care, atCap.care);
  assert.ok(aboveCap.pension > atCap.pension);
});

test('Pension and unemployment stop increasing at €8,450', () => {
  const atCap = estimate({ ...baseline, gross: '8450.00' }).contributions;
  const aboveCap = estimate({ ...baseline, gross: '9500.00' }).contributions;
  assert.equal(atCap.pension, 78585);
  assert.equal(atCap.unemployment, 10985);
  assert.deepEqual(aboveCap, atCap);
});

test('Care: no surcharge, older children, multiple young children, Saxony, rounding', () => {
  const care = (changes) => estimate({ ...baseline, ...changes }).contributions.care;
  assert.equal(care({ careStatus: 'noSurcharge' }), 5400);
  assert.equal(care({ careStatus: 'parent' }), 5400);
  assert.equal(care({ careStatus: 'parent', careChildren: '2' }), 4650);
  assert.equal(care({ careStatus: 'parent', careChildren: '5' }), 2400);
  assert.equal(care({ saxon: 'yes' }), 8700);
  assert.equal(care({ gross: '5812.50', saxon: 'yes', careStatus: 'parent', careChildren: '3' }), 10463);
});

test('Insurer add-on accepts German decimals and keeps two decimal places', () => {
  const actual = estimate({ ...baseline, healthExtra: '3,29' });
  assert.equal(actual.contributions.health, 26835);
  assert.equal(actual.wageTax, estimate({ ...baseline, healthExtra: '3.29' }).wageTax);
});

test('Invalid and out-of-scope input produces no estimate', () => {
  for (const scenario of [
    { gross: '' }, { gross: '1000' }, { gross: '2000.00' }, { gross: '3000.001' }, { gross: '3e3' },
    { taxClass: '6' }, { healthExtra: '' }, { healthExtra: '-2.9' }, { churchRate: '10' },
    { childAllowance: '0.1' }, { childAllowance: '10' }, { careChildren: '9' },
  ]) assert.ok(estimate({ ...baseline, ...scenario }).error, JSON.stringify(scenario));
});
