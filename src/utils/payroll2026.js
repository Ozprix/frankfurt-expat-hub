// Regular monthly pay only. BMF PAP 2026, Anlage 1 / XML (12 Nov 2025).
// Monetary calculations use integer cents, rates use parts per 20,000
// (so half of a 0.01 percentage-point health rate is exactly representable).
const rateScale = 20_000n;
const healthCap = 581_250n;
const pensionCap = 845_000n;
const pensionRate = 1860n;
const unemploymentRate = 260n;
const min = (a, b) => a < b ? a : b;
const max = (a, b) => a > b ? a : b;
const contribution = (base, rate) => (base * rate + rateScale / 2n) / rateScale;

function decimalCents(value, maxLength) {
  const match = new RegExp('^(\\d{1,' + maxLength + '})(?:[.,](\\d{1,2}))?$').exec(String(value ?? '').trim());
  return match ? 100n * BigInt(match[1]) + BigInt((match[2] ?? '').padEnd(2, '0')) : null;
}

// UPTAB26: x and the returned tax are whole euros. The progressive zones
// use the exact rational y = (x - boundary) / 10,000.
function tariff(x) {
  if (x <= 12348n) return 0n;
  if (x < 17800n) {
    const d = x - 12348n;
    return (91451n * d * d + 140000n * 10000n * d) / 10000000000n;
  }
  if (x < 69879n) {
    const d = x - 17799n;
    return (17310n * d * d + 239700n * 10000n * d + 103487n * 100000000n) / 10000000000n;
  }
  if (x < 277826n) return (42n * x - 1113563n) / 100n;
  return (45n * x - 1947038n) / 100n;
}

function classFiveTax(x) {
  const preliminary = (amount) => max(
    amount * 14n / 100n,
    2n * (tariff(amount * 125n / 100n) - tariff(amount * 75n / 100n)),
  );
  const first = 14071n;
  const second = 34939n;
  const third = 222260n;
  if (x <= first) return preliminary(x);
  if (x <= second) return min(preliminary(x), preliminary(first) + (x - first) * 42n / 100n);
  return preliminary(second) + (min(x, third) - second) * 42n / 100n
    + max(0n, x - third) * 45n / 100n;
}

export function estimateMonthlyPayroll2026(form) {
  const gross = decimalCents(form.gross, 6);
  if (gross === null) return { error: 'Enter monthly gross pay in euros, with up to two decimal places.' };
  if (gross <= 200_000n) return { error: 'This example is for gross pay above €2,000 a month. Minijobs and Midijobs use different rules.' };
  const supplemental = decimalCents(form.healthExtra, 2);
  if (supplemental === null || supplemental > 2000n) {
    return { error: 'Enter the full health-insurance add-on rate as a percentage (0–20%, up to two decimal places).' };
  }
  const klass = String(form.taxClass);
  const allowanceUnits = decimalCents(form.childAllowance, 2);
  if (!['1', '2', '3', '4', '5'].includes(klass)
      || !['0', '8', '9'].includes(form.churchRate) || !['no', 'yes'].includes(form.saxon)
      || !['surcharge', 'noSurcharge', 'parent'].includes(form.careStatus)
      || !/^[0-5]$/.test(String(form.careChildren))
      || allowanceUnits === null || allowanceUnits > 900n || allowanceUnits % 50n !== 0n) {
    return { error: 'Check the payroll inputs. Use the child allowance shown in your ELStAM (0 to 9, in steps of 0.5).' };
  }

  const childrenDiscount = form.careStatus === 'parent' ? max(0n, BigInt(form.careChildren) - 1n) : 0n;
  const careRate = (form.saxon === 'yes' ? 460n : 360n)
    + (form.careStatus === 'surcharge' ? 120n : -50n * childrenDiscount);
  const healthBase = min(gross, healthCap);
  const pensionBase = min(gross, pensionCap);
  const contributions = {
    health: contribution(healthBase, 1460n) + contribution(healthBase, supplemental),
    care: contribution(healthBase, careRate),
    pension: contribution(pensionBase, pensionRate),
    unemployment: contribution(pensionBase, unemploymentRate),
  };

  // Vorsorgepauschale for tax withholding is not the employee's actual
  // deductions: PAP uses a 7.0% health base and its own truncation rules.
  const pensionAllowance = 12n * pensionBase * pensionRate / rateScale;
  const healthCareAllowance = 12n * healthBase * (1400n + supplemental + careRate) / rateScale;
  const unemploymentAllowance = 12n * pensionBase * unemploymentRate / rateScale;
  const insuranceAllowance = (pensionAllowance + max(
    healthCareAllowance, min(190_000n, healthCareAllowance + unemploymentAllowance),
  ) + 99n) / 100n;
  const tableAllowance = 1230n + 36n + (klass === '2' ? 4260n : 0n);
  const taxable = 12n * gross - 100n * (insuranceAllowance + tableAllowance);
  const split = klass === '3' ? 2n : 1n;
  const annualTax = (base) => {
    const wholeEuros = max(0n, base) / (100n * split);
    return klass === '5' ? classFiveTax(wholeEuros) : split * tariff(wholeEuros);
  };
  const childAllowanceEuro = allowanceUnits * (klass === '4' ? 4878n : klass === '5' ? 0n : 9756n) / 100n;
  const assessment = annualTax(taxable - childAllowanceEuro * 100n);
  const wageTax = 100n * annualTax(taxable) / 12n;
  const solidarity = min(assessment * 55n / 10n,
    max(0n, assessment - 20350n * split) * 119n / 10n) / 12n;
  const churchBase = assessment * 100n / 12n;
  const churchTax = churchBase * BigInt(form.churchRate) / 100n;
  const total = wageTax + solidarity + churchTax
    + contributions.health + contributions.care + contributions.pension + contributions.unemployment;
  return {
    gross: Number(gross), wageTax: Number(wageTax), solidarity: Number(solidarity),
    churchBase: Number(churchBase), churchTax: Number(churchTax),
    contributions: Object.fromEntries(Object.entries(contributions).map(([k, v]) => [k, Number(v)])),
    total: Number(total), net: Number(gross - total),
  };
}
