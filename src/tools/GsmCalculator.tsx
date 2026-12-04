import { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';
import {
  areaToSqMeters,
  calculateGsmForward,
  calculateGsmReverse,
  formatNumber,
  lengthToMeters,
  parsePositiveInteger,
  parsePositiveNumber,
  type AreaUnit,
  type GsmForwardResult,
  type GsmReverseResult,
  type LengthUnit,
  type WeightUnit,
} from '../utils/calculators';

type GsmMode = 'find-gsm' | 'find-weight';
type AreaInputMode = 'dimensions' | 'area';

export function GsmCalculator() {
  const [mode, setMode] = useState<GsmMode>('find-gsm');
  const [areaInputMode, setAreaInputMode] = useState<AreaInputMode>('dimensions');

  // Forward inputs
  const [weight, setWeight] = useState('5');
  const [weightUnit, setWeightUnit] = useState<WeightUnit>('g');

  // Reverse input
  const [knownGsm, setKnownGsm] = useState('80');

  // Shared area / dimension inputs
  const [width, setWidth] = useState('210');
  const [height, setHeight] = useState('297');
  const [lengthUnit, setLengthUnit] = useState<LengthUnit>('mm');
  const [directArea, setDirectArea] = useState('0.06237');
  const [areaUnit, setAreaUnit] = useState<AreaUnit>('m2');
  const [sheetCount, setSheetCount] = useState('1');

  const compute = (params: {
    mode: GsmMode;
    areaInputMode: AreaInputMode;
    weight: string;
    weightUnit: WeightUnit;
    knownGsm: string;
    width: string;
    height: string;
    lengthUnit: LengthUnit;
    directArea: string;
    areaUnit: AreaUnit;
    sheetCount: string;
  }): { forward?: GsmForwardResult; reverse?: GsmReverseResult; error?: string } => {
    const sheets = parsePositiveInteger(params.sheetCount);
    if (sheets === null) return { error: 'Number of sheets must be a positive whole number.' };

    let areaSqM: number;
    if (params.areaInputMode === 'area') {
      const a = parsePositiveNumber(params.directArea);
      if (a === null) return { error: 'Paper area must be a positive number greater than zero.' };
      areaSqM = areaToSqMeters(a, params.areaUnit);
    } else {
      const w = parsePositiveNumber(params.width);
      const h = parsePositiveNumber(params.height);
      if (w === null || h === null) {
        return { error: 'Sheet width and height must be positive numbers greater than zero.' };
      }
      areaSqM = lengthToMeters(w, params.lengthUnit) * lengthToMeters(h, params.lengthUnit);
    }

    if (params.mode === 'find-gsm') {
      const wt = parsePositiveNumber(params.weight);
      if (wt === null) return { error: 'Paper weight must be a positive number greater than zero.' };
      const res = calculateGsmForward({ weight: wt, weightUnit: params.weightUnit, areaSqM, sheetCount: sheets });
      return res.error ? { error: res.error } : { forward: res.data };
    } else {
      const g = parsePositiveNumber(params.knownGsm);
      if (g === null) return { error: 'GSM value must be a positive number greater than zero.' };
      const res = calculateGsmReverse({ gsm: g, areaSqM, sheetCount: sheets });
      return res.error ? { error: res.error } : { reverse: res.data };
    }
  };

  const [outcome, setOutcome] = useState(() =>
    compute({
      mode: 'find-gsm',
      areaInputMode: 'dimensions',
      weight: '5',
      weightUnit: 'g',
      knownGsm: '80',
      width: '210',
      height: '297',
      lengthUnit: 'mm',
      directArea: '0.06237',
      areaUnit: 'm2',
      sheetCount: '1',
    })
  );

  const runCompute = (overrides?: Partial<Parameters<typeof compute>[0]>) => {
    setOutcome(
      compute({
        mode,
        areaInputMode,
        weight,
        weightUnit,
        knownGsm,
        width,
        height,
        lengthUnit,
        directArea,
        areaUnit,
        sheetCount,
        ...overrides,
      })
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCompute();
  };

  const handleReset = () => {
    setMode('find-gsm');
    setAreaInputMode('dimensions');
    setWeight('5');
    setWeightUnit('g');
    setKnownGsm('80');
    setWidth('210');
    setHeight('297');
    setLengthUnit('mm');
    setDirectArea('0.06237');
    setAreaUnit('m2');
    setSheetCount('1');
    setOutcome(
      compute({
        mode: 'find-gsm',
        areaInputMode: 'dimensions',
        weight: '5',
        weightUnit: 'g',
        knownGsm: '80',
        width: '210',
        height: '297',
        lengthUnit: 'mm',
        directArea: '0.06237',
        areaUnit: 'm2',
        sheetCount: '1',
      })
    );
  };

  const copyText = outcome.forward
    ? [
        `RajPrintBox — GSM Calculation`,
        `Calculated GSM: ${formatNumber(outcome.forward.gsm, 2)} g/m²`,
        `Paper Stock Class: ${outcome.forward.category.label}`,
        `Single Sheet Weight: ${formatNumber(outcome.forward.singleSheetWeightGrams, 2)} g`,
        `Sheet Area: ${formatNumber(outcome.forward.areaSqM, 5)} m²`,
      ].join('\n')
    : outcome.reverse
      ? [
          `RajPrintBox — Paper Weight from GSM (${outcome.reverse.gsm} GSM)`,
          `Single Sheet Weight: ${formatNumber(outcome.reverse.singleSheetGrams, 2)} g`,
          `Total Weight (${outcome.reverse.sheetCount} sheets): ${formatNumber(outcome.reverse.totalGrams, 2)} g (${formatNumber(outcome.reverse.totalKg, 3)} kg / ${formatNumber(outcome.reverse.totalLb, 3)} lb)`,
          `Sheet Area: ${formatNumber(outcome.reverse.areaSqM, 5)} m²`,
        ].join('\n')
      : undefined;

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-6"
      >
        {/* Mode Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMode('find-gsm');
              runCompute({ mode: 'find-gsm' });
            }}
            className={`py-3 px-4 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
              mode === 'find-gsm'
                ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800'
            }`}
          >
            Calculate GSM (from Weight &amp; Area)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('find-weight');
              runCompute({ mode: 'find-weight' });
            }}
            className={`py-3 px-4 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
              mode === 'find-weight'
                ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800'
            }`}
          >
            Reverse: Calculate Weight (from GSM)
          </button>
        </div>

        {/* Area input mode selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="text-sm font-medium text-[#17191F] dark:text-slate-200">
            Sheet Size Method
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setAreaInputMode('dimensions');
                runCompute({ areaInputMode: 'dimensions' });
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                areaInputMode === 'dimensions'
                  ? 'bg-[#087E9B]/10 dark:bg-[#16B8C4]/15 text-[#087E9B] dark:text-[#16B8C4] border-[#087E9B]/40'
                  : 'bg-white dark:bg-[#0D1117] text-[#68717C] dark:text-slate-400 border-slate-200 dark:border-slate-800'
              }`}
            >
              Width × Height
            </button>
            <button
              type="button"
              onClick={() => {
                setAreaInputMode('area');
                runCompute({ areaInputMode: 'area' });
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                areaInputMode === 'area'
                  ? 'bg-[#087E9B]/10 dark:bg-[#16B8C4]/15 text-[#087E9B] dark:text-[#16B8C4] border-[#087E9B]/40'
                  : 'bg-white dark:bg-[#0D1117] text-[#68717C] dark:text-slate-400 border-slate-200 dark:border-slate-800'
              }`}
            >
              Direct Area (m²)
            </button>
          </div>
        </div>

        {/* Primary Weight or Known GSM */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {mode === 'find-gsm' ? (
            <>
              <CalculatorInput
                id="gsm-weight"
                label="Measured Paper Weight"
                value={weight}
                onChange={setWeight}
                unit={weightUnit}
                min="0.0001"
              />
              <div className="space-y-1.5">
                <label htmlFor="gsm-weight-unit" className="block text-sm font-medium text-[#17191F] dark:text-slate-200">
                  Weight Unit
                </label>
                <select
                  id="gsm-weight-unit"
                  value={weightUnit}
                  onChange={(e) => setWeightUnit(e.target.value as WeightUnit)}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-sm text-[#17191F] dark:text-white focus:border-[#087E9B] focus:outline-none"
                >
                  <option value="g">Grams (g)</option>
                  <option value="kg">Kilograms (kg)</option>
                  <option value="oz">Ounces (oz)</option>
                  <option value="lb">Pounds (lb)</option>
                </select>
              </div>
            </>
          ) : (
            <div className="sm:col-span-2">
              <CalculatorInput
                id="gsm-known"
                label="Paper GSM Rating"
                value={knownGsm}
                onChange={setKnownGsm}
                unit="g/m²"
                min="1"
                helperText="Common values: 80 GSM office paper, 170 GSM flyer, 300 GSM cardstock"
              />
            </div>
          )}

          <CalculatorInput
            id="gsm-sheets"
            label="Number of Sheets"
            value={sheetCount}
            onChange={setSheetCount}
            step="1"
            min="1"
            unit="sheets"
            helperText={mode === 'find-gsm' ? 'Sheets weighed together' : 'e.g. 500 for 1 ream'}
          />
        </div>

        {/* Area or Dimensions */}
        {areaInputMode === 'dimensions' ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <CalculatorInput
              id="gsm-width"
              label="Sheet Width"
              value={width}
              onChange={setWidth}
              unit={lengthUnit}
              min="0.01"
            />
            <CalculatorInput
              id="gsm-height"
              label="Sheet Height"
              value={height}
              onChange={setHeight}
              unit={lengthUnit}
              min="0.01"
            />
            <div className="space-y-1.5">
              <label htmlFor="gsm-length-unit" className="block text-sm font-medium text-[#17191F] dark:text-slate-200">
                Dimension Unit
              </label>
              <select
                id="gsm-length-unit"
                value={lengthUnit}
                onChange={(e) => setLengthUnit(e.target.value as LengthUnit)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-sm text-[#17191F] dark:text-white focus:border-[#087E9B] focus:outline-none"
              >
                <option value="mm">Millimetres (mm)</option>
                <option value="cm">Centimetres (cm)</option>
                <option value="m">Metres (m)</option>
                <option value="in">Inches (in)</option>
              </select>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <CalculatorInput
              id="gsm-direct-area"
              label="Single Sheet Area"
              value={directArea}
              onChange={setDirectArea}
              unit={areaUnit === 'm2' ? 'm²' : areaUnit === 'cm2' ? 'cm²' : 'in²'}
              min="0.00001"
              helperText="A4 = 0.06237 m² · A3 = 0.12474 m² · Letter = 0.06032 m²"
            />
            <div className="space-y-1.5">
              <label htmlFor="gsm-area-unit" className="block text-sm font-medium text-[#17191F] dark:text-slate-200">
                Area Unit
              </label>
              <select
                id="gsm-area-unit"
                value={areaUnit}
                onChange={(e) => setAreaUnit(e.target.value as AreaUnit)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-sm text-[#17191F] dark:text-white focus:border-[#087E9B] focus:outline-none"
              >
                <option value="m2">Square Metres (m²)</option>
                <option value="cm2">Square Centimetres (cm²)</option>
                <option value="in2">Square Inches (in²)</option>
              </select>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:hover:bg-[#129FA9] text-white dark:text-[#0D1117] text-sm font-semibold transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>{mode === 'find-gsm' ? 'Calculate GSM' : 'Calculate Paper Weight'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] text-sm font-medium transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      <ResultPanel
        title={mode === 'find-gsm' ? 'Calculated Paper GSM' : 'Calculated Paper Weight'}
        error={outcome.error}
        copyText={copyText}
        metrics={
          outcome.forward
            ? [
                {
                  label: 'Paper Weight (GSM)',
                  value: `${formatNumber(outcome.forward.gsm, 2)} GSM`,
                  subtext: 'Grams per square metre (g/m²)',
                  highlight: true,
                },
                {
                  label: 'Typical Stock Classification',
                  value: outcome.forward.category.label,
                  subtext: outcome.forward.category.usage,
                },
                {
                  label: 'Single Sheet Weight',
                  value: `${formatNumber(outcome.forward.singleSheetWeightGrams, 2)} g`,
                  subtext: `From ${outcome.forward.sheetCount} sheet(s) totalling ${formatNumber(outcome.forward.weightGrams, 2)} g`,
                },
                {
                  label: 'Single Sheet Area',
                  value: `${formatNumber(outcome.forward.areaSqM, 5)} m²`,
                  subtext: 'Used in GSM = Weight(g) ÷ Area(m²)',
                },
              ]
            : outcome.reverse
              ? [
                  {
                    label: `Total Weight (${outcome.reverse.sheetCount} sheet${outcome.reverse.sheetCount > 1 ? 's' : ''})`,
                    value: `${formatNumber(outcome.reverse.totalGrams, 2)} g`,
                    subtext: `${formatNumber(outcome.reverse.totalKg, 3)} kg`,
                    highlight: true,
                  },
                  {
                    label: 'Imperial Weight Equivalent',
                    value: `${formatNumber(outcome.reverse.totalOz, 2)} oz`,
                    subtext: `${formatNumber(outcome.reverse.totalLb, 3)} lb`,
                    highlight: true,
                  },
                  {
                    label: 'Single Sheet Weight',
                    value: `${formatNumber(outcome.reverse.singleSheetGrams, 2)} g`,
                    subtext: `At ${outcome.reverse.gsm} GSM`,
                  },
                  {
                    label: 'Sheet Area & Stock Class',
                    value: `${formatNumber(outcome.reverse.areaSqM, 5)} m²`,
                    subtext: outcome.reverse.category.label,
                  },
                ]
              : []
        }
      />
    </div>
  );
}
