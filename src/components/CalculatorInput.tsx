import type { InputHTMLAttributes } from 'react';

interface CalculatorInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit?: string;
  prefix?: string;
  helperText?: string;
  error?: string;
}

export function CalculatorInput({
  id,
  label,
  value,
  onChange,
  unit,
  prefix,
  helperText,
  error,
  type = 'number',
  step = 'any',
  min,
  max,
  placeholder,
  disabled,
  ...rest
}: CalculatorInputProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-[#17191F] dark:text-slate-200"
      >
        {label}
      </label>
      <div
        className={`relative flex items-center rounded-xl border transition-colors bg-white dark:bg-[#0D1117] ${
          error
            ? 'border-[#F05A7E] focus-within:border-[#F05A7E]'
            : 'border-slate-200 dark:border-slate-700/90 focus-within:border-[#087E9B] dark:focus-within:border-[#16B8C4]'
        } ${disabled ? 'opacity-60' : ''}`}
      >
        {prefix && (
          <span className="pl-3.5 pr-1 text-sm font-mono font-medium text-[#68717C] dark:text-slate-400 select-none shrink-0">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type={type}
          step={step}
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-help` : undefined}
          className={`w-full h-11 bg-transparent text-sm sm:text-base font-mono tabular-nums text-[#17191F] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none ${
            prefix ? 'pl-1' : 'pl-3.5'
          } ${unit ? 'pr-2' : 'pr-3.5'}`}
          {...rest}
        />
        {unit && (
          <span className="pr-3.5 pl-2 text-xs font-mono font-medium text-[#68717C] dark:text-slate-400 select-none shrink-0">
            {unit}
          </span>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-[#D93860] dark:text-[#FF7A99]">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${id}-help`} className="text-xs text-[#68717C] dark:text-slate-400">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
