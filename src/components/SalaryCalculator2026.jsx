import React, { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { formatEuro } from '../utils/publicTools';
import { estimateMonthlyPayroll2026 } from '../utils/payroll2026';

const fieldClass = 'w-full rounded-lg border border-[#dbe1d8] bg-white px-3 py-2 text-sm text-[#0f172a] outline-none ring-[#0f766e] focus:ring-2';
const labelClass = 'mb-1 block text-sm font-semibold text-[#0f172a]';
const resultBox = 'mt-5 rounded-lg border border-[#dbe1d8] bg-[#f8faf8] p-5';

const payrollDefaults = {
  gross: '3000',
  taxClass: '1',
  churchRate: '0',
  childAllowance: '0',
  saxon: 'no',
  careStatus: 'surcharge',
  careChildren: '0',
  healthExtra: '2.90',
};

const payrollHelpClass = 'mt-1 text-xs leading-relaxed text-[#475569]';
const monthlyEuro = (cents) => formatEuro(cents / 100);

const SalaryCalculator2026 = () => {
  const [form, setForm] = useState(payrollDefaults);
  const result = useMemo(() => estimateMonthlyPayroll2026(form), [form]);
  const update = ({ target: { name, value } }) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'taxClass' && value === '5' ? { childAllowance: '0' } : {}),
    }));
  };

  const fields = [
    { name: 'gross', label: 'Monthly gross pay (€)', inputMode: 'decimal', maxLength: 10 },
    { name: 'taxClass', label: 'Tax class (Steuerklasse)', options: [
      ['1', 'I'], ['2', 'II'], ['3', 'III'], ['4', 'IV (without factor)'], ['5', 'V'],
    ] },
    { name: 'healthExtra', label: 'Health insurance add-on (%)', inputMode: 'decimal', maxLength: 5,
      help: '2.90% is the official 2026 benchmark. Enter your own insurer’s full Zusatzbeitrag if you know it.' },
    { name: 'careStatus', label: 'Long-term care insurance', options: [
      ['surcharge', 'Not a parent; childless surcharge applies'],
      ['noSurcharge', 'Not a parent; no childless surcharge'],
      ['parent', 'Parent, as recorded by payroll'],
    ], help: 'The surcharge generally starts the month after your 23rd birthday.' },
    ...(form.careStatus === 'parent' ? [{
      name: 'careChildren', label: 'Children counted for care insurance', options: [
        ['0', 'None'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['5', '5 or more'],
      ], help: 'Use the number payroll counts for the under-25 discount. Parents whose children are older can select None.',
    }] : []),
    { name: 'saxon', label: 'Does Saxony’s care insurance split apply?', options: [
      ['no', 'No (including Frankfurt / Hesse)'], ['yes', 'Yes'],
    ], help: 'This usually depends on where you work, not where you live.' },
    { name: 'churchRate', label: 'Church payroll tax rate', options: [
      ['0', 'None'], ['9', '9% (standard in Hesse)'], ['8', '8%'],
    ], help: 'Use your payroll rate if applicable. This is separate from the Saxony question.' },
    ...(form.taxClass !== '5' ? [{
      name: 'childAllowance', label: 'Child allowance on payroll (Kinderfreibetrag)',
      inputMode: 'decimal', maxLength: 5,
      help: 'Copy the amount in your ELStAM or on your payslip, e.g. 0.5. This is not the number of children above.',
    }] : []),
  ];

  return (
    <section id="tax" aria-labelledby="tax-heading" className="scroll-mt-24 rounded-2xl border border-[#dbe1d8] bg-white p-5 shadow-sm sm:p-8">
      <div className="mb-6 flex items-start gap-3">
        <div className="rounded-xl bg-[#ecfdf5] p-3 text-[#0f766e]">
          <Calculator aria-hidden="true" className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-[#0f766e]">Tax year 2026</p>
          <h2 id="tax-heading" className="text-xl font-black">German Gross-to-Net Salary Calculator</h2>
          <p className="mt-1 text-sm text-[#475569]">
            Estimate what you take home after wage tax and employee social contributions.
          </p>
        </div>
      </div>

      <p className="mb-6 rounded-lg border border-[#dbe1d8] bg-[#f8faf8] p-4 text-sm leading-relaxed text-[#334155]">
        For employees aged 18–63 with one regular job, statutory health insurance (GKV), standard social
        contributions and gross pay above €2,000 a month. This estimate does not cover private insurance,
        bonuses, tax class VI, class IV with a factor, individual payroll allowances other than the child
        allowance below, or the 2027 tax year.
      </p>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {fields.map(({ name, label, options, help, ...inputProps }) => {
          const id = 'payroll-' + name;
          const shared = { id, name, value: form[name], onChange: update, className: fieldClass,
            'aria-describedby': help ? id + '-help' : undefined };
          return (
            <div key={name}>
              <label className={labelClass} htmlFor={id}>{label}</label>
              {options ? <select {...shared}>
                {options.map(([value, title]) => <option key={value} value={value}>{title}</option>)}
              </select> : <input type="text" {...shared} {...inputProps} />}
              {help && <p id={id + '-help'} className={payrollHelpClass}>{help}</p>}
            </div>
          );
        })}
      </div>

      <div className={resultBox} aria-live="polite">
        {result.error ? (
          <p className="text-sm font-semibold text-red-700">{result.error}</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-xs font-black uppercase tracking-wide text-[#475569]">Estimated take-home pay</p>
              <p className="mt-1.5 text-3xl font-black text-[#0f766e]">{monthlyEuro(result.net)}</p>
              <p className="text-sm text-[#475569]">per month</p>
              <p className="mt-2 text-sm text-[#475569]">{monthlyEuro(result.net * 12)} over 12 identical months</p>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-black uppercase tracking-wide text-[#475569]">Monthly tax</p>
              <p className="text-sm text-[#475569]">Wage tax: {monthlyEuro(result.wageTax)}</p>
              <p className="text-sm text-[#475569]">Solidarity surcharge: {monthlyEuro(result.solidarity)}</p>
              <p className="text-sm text-[#475569]">Church tax: {monthlyEuro(result.churchTax)}</p>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-black uppercase tracking-wide text-[#475569]">Monthly employee contributions</p>
              <p className="text-sm text-[#475569]">Health: {monthlyEuro(result.contributions.health)}</p>
              <p className="text-sm text-[#475569]">Long-term care: {monthlyEuro(result.contributions.care)}</p>
              <p className="text-sm text-[#475569]">Pension: {monthlyEuro(result.contributions.pension)}</p>
              <p className="text-sm text-[#475569]">Unemployment: {monthlyEuro(result.contributions.unemployment)}</p>
            </div>
          </div>
        )}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-[#475569]">
        This is a budgeting estimate, not a payslip or a calculation of your final income tax. The salary
        calculator runs in your browser and does not send your entries to another service.
      </p>
      <p className="mt-2 text-xs leading-relaxed text-[#475569]">
        Sources:{' '}
        <a className="underline underline-offset-2" href="https://www.bundesfinanzministerium.de/Content/DE/Downloads/Steuern/Steuerarten/Lohnsteuer/Programmablaufplan/2025-11-12-PAP-2026.html">BMF 2026 payroll specification</a>{' · '}
        <a className="underline underline-offset-2" href="https://www.bmf-steuerrechner.de/bl/bl2026/eingabeformbl2026.xhtml">Official wage-tax calculator</a>{' · '}
        <a className="underline underline-offset-2" href="https://www.bundesregierung.de/breg-de/aktuelles/beitragsgemessungsgrenzen-2386514">2026 contribution ceilings</a>{' · '}
        <a className="underline underline-offset-2" href="https://www.bundesgesundheitsministerium.de/beitraege">Health contribution rates</a>{' · '}
        <a className="underline underline-offset-2" href="https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/die-pflegeversicherung/finanzierung">Care contribution rates</a>
      </p>
    </section>
  );
};

export default SalaryCalculator2026;
