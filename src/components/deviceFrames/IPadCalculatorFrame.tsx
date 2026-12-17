import React from 'react';
import { Delete, History, RotateCcw, Sigma, Wifi, X } from 'lucide-react';
import { DeviceModel } from '../../data/devices';
import { formatDisplayWithSeparators } from '../../utils/calculatorEngine';
import { CalculatorHandlers } from './PhoneCalculatorFrame';

interface IPadCalculatorFrameProps {
  device: DeviceModel;
  handlers: CalculatorHandlers;
  compact?: boolean;
}

export const IPadCalculatorFrame: React.FC<IPadCalculatorFrameProps> = ({
  device,
  handlers,
  compact = false,
}) => {
  const {
    calc,
    scientificOpen,
    historyOpen,
    onToggleScientific,
    onToggleHistory,
    onClearHistory,
    onDigit,
    onDecimal,
    onOperator,
    onUnary,
    onConstant,
    onToggleAngle,
    onEquals,
    onClear,
    onBackspace,
  } = handlers;

  const formattedDisplay = formatDisplayWithSeparators(calc.displayValue);
  const displayFontSize = scientificOpen
    ? formattedDisplay.length > 10
      ? 'text-[11px] sm:text-[18px]'
      : formattedDisplay.length > 7
        ? 'text-[12.5px] sm:text-[22px]'
        : 'text-[15px] sm:text-[28px]'
    : formattedDisplay.length > 10
      ? 'text-[12px] sm:text-[21px]'
      : formattedDisplay.length > 7
        ? 'text-[14px] sm:text-[26px]'
        : 'text-[17px] sm:text-[34px]';

  const clearLabel = calc.displayValue !== '0' && !calc.error ? 'C' : 'AC';
  const btnHeight = compact
    ? scientificOpen
      ? 'h-[26px]'
      : 'h-8'
    : scientificOpen
      ? 'h-[16px] sm:h-[32px]'
      : 'h-[21px] sm:h-[40px]';

  return (
    <div
      data-testid={`device-calculator-${device.id}`}
      className={`select-none shrink-0 ${
        compact ? 'w-[300px]' : 'w-[232px] sm:w-[440px]'
      } bg-gradient-to-b from-[#3B3D42] via-[#26272B] to-[#1A1B1E] rounded-[14px] sm:rounded-[24px] p-[2px] sm:p-[3px] shadow-[0_26px_54px_-12px_rgba(15,15,18,0.42)]`}
    >
      {/* Thin symmetrical Space Black iPad Pro bezel */}
      <div className="bg-[#0B0B0D] rounded-[12px] sm:rounded-[21px] p-[4px] sm:p-[8px] relative">
        {/* Landscape camera lens dot on top bezel */}
        <span
          aria-hidden="true"
          className="absolute top-[1.5px] sm:top-[3px] left-1/2 -translate-x-1/2 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#192438] ring-1 ring-neutral-800"
        />

        {/* iPadOS 18 Dual-Pane Tablet Screen */}
        <div className="bg-[#0D0D10] rounded-[9px] sm:rounded-[14px] overflow-hidden flex flex-col relative">
          {/* iPadOS Status Bar */}
          <div className="px-2 sm:px-4 py-0.5 sm:py-1.5 flex items-center justify-between text-[7px] sm:text-[10px] font-medium text-neutral-300 border-b border-white/5 shrink-0">
            <span className="tabular-nums">9:41 AM</span>
            <span className="text-[7px] sm:text-[10px] text-neutral-400">iPadOS Calculator</span>
            <div className="flex items-center gap-1 sm:gap-1.5">
              <Wifi className="w-2 h-2 sm:w-3 sm:h-3 text-neutral-300" />
              <span className="tabular-nums">100%</span>
            </div>
          </div>

          {/* Dual-Pane Split Workspace: History Tape Left + Keypad Right */}
          <div
            className={`grid ${
              compact ? 'grid-cols-1 h-[312px]' : 'grid-cols-12 h-[186px] sm:h-[346px]'
            } overflow-hidden`}
          >
            {/* Left Tape / Scientific Sidebar on Tablet */}
            {!compact && (
              <div className="col-span-5 min-w-0 h-full overflow-hidden bg-[#141418] border-r border-white/10 p-1.5 sm:p-3 flex flex-col justify-between gap-1 sm:gap-2">
                <div className="flex-1 min-h-0 flex flex-col">
                  <div className="flex items-center justify-between pb-1 mb-1 sm:pb-2 sm:mb-2 border-b border-white/10">
                    <span className="text-[8px] sm:text-[11px] font-semibold text-neutral-200 flex items-center gap-1 sm:gap-1.5">
                      <History className="w-2 h-2 sm:w-3 sm:h-3 text-amber-500" />
                      Tape
                    </span>
                    {calc.history.length > 0 && (
                      <button
                        type="button"
                        onClick={onClearHistory}
                        className="text-[7px] sm:text-[10px] text-amber-500 hover:text-amber-400 flex items-center gap-0.5 sm:gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                        Clear
                      </button>
                    )}
                  </div>

                  {calc.history.length === 0 ? (
                    <p className="text-[7.5px] sm:text-[11px] text-neutral-500 leading-snug sm:leading-relaxed pt-0.5 sm:pt-2">
                      Calculations appear here in real time.
                    </p>
                  ) : (
                    <ul className="space-y-1.5 sm:space-y-2 flex-1 min-h-0 overflow-y-auto pr-0.5">
                      {calc.history.map((item) => (
                        <li key={item.id} className="text-right border-b border-white/5 pb-1 sm:pb-1.5 last:border-b-0 min-w-0">
                          <div className="text-[7px] sm:text-[10px] text-neutral-400 font-mono break-all leading-tight">
                            {item.expression}
                          </div>
                          <div className="text-[8.5px] sm:text-xs font-semibold text-white tabular-nums break-all leading-tight mt-0.5">
                            = {item.result}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Compact tablet scientific keys */}
                <div className="pt-1 sm:pt-2 border-t border-white/10 shrink-0">
                  <div className="flex items-center justify-between mb-1 sm:mb-1.5">
                    <span className="text-[7px] sm:text-[10px] font-medium text-neutral-400">Functions</span>
                    <button
                      type="button"
                      aria-label="Toggle angle unit"
                      onClick={onToggleAngle}
                      className="text-[7px] sm:text-[10px] font-mono text-amber-400 hover:text-amber-300 cursor-pointer"
                    >
                      {calc.angleUnit}
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-0.5 sm:gap-1">
                    {[
                      { label: 'sin', aria: 'Sine', fn: () => onUnary('sin') },
                      { label: 'cos', aria: 'Cosine', fn: () => onUnary('cos') },
                      { label: 'tan', aria: 'Tangent', fn: () => onUnary('tan') },
                      { label: '√x', aria: 'Square root', fn: () => onUnary('sqrt') },
                      { label: 'x²', aria: 'Square', fn: () => onUnary('sq') },
                      { label: 'π', aria: 'Pi constant', fn: () => onConstant('pi') },
                    ].map((b) => (
                      <button
                        key={b.label}
                        type="button"
                        aria-label={b.aria}
                        onClick={b.fn}
                        className="h-4 sm:h-7 rounded sm:rounded-md bg-[#222228] hover:bg-[#2F2F37] text-[7px] sm:text-[10px] font-medium text-neutral-200 cursor-pointer transition-colors"
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Right Pane: iPadOS Display + Keypad */}
            <div className={`${compact ? 'h-full' : 'col-span-7 min-w-0 h-full'} overflow-hidden p-1.5 sm:p-3 flex flex-col justify-between`}>
              <div className="flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1">
                  {compact && (
                    <button
                      type="button"
                      aria-label="Toggle calculation history"
                      aria-expanded={historyOpen}
                      onClick={onToggleHistory}
                      className={`px-2 py-1 rounded-md text-[10px] font-medium flex items-center gap-1 cursor-pointer transition-colors ${
                        historyOpen
                          ? 'bg-amber-500 text-white'
                          : 'bg-[#1D1D22] text-neutral-300 hover:bg-[#2A2A31]'
                      }`}
                    >
                      <History className="w-3 h-3" />
                      <span>History</span>
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label="Toggle scientific functions"
                    aria-expanded={scientificOpen}
                    onClick={onToggleScientific}
                    className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded sm:rounded-md text-[7px] sm:text-[10px] font-medium flex items-center gap-0.5 sm:gap-1 cursor-pointer transition-colors ${
                      scientificOpen
                        ? 'bg-amber-500 text-white'
                        : 'bg-[#1D1D22] text-neutral-300 hover:bg-[#2A2A31]'
                    }`}
                  >
                    <Sigma className="w-2 h-2 sm:w-3 sm:h-3" />
                    <span>Sci</span>
                  </button>
                </div>
                <button
                  type="button"
                  aria-label="Backspace"
                  onClick={onBackspace}
                  className="p-0.5 sm:p-1.5 rounded sm:rounded-md bg-[#1D1D22] text-neutral-300 hover:bg-[#2A2A31] cursor-pointer transition-colors"
                >
                  <Delete className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>

              <div className={`${
                compact
                  ? scientificOpen ? 'flex-1 min-h-0' : 'h-[62px]'
                  : 'flex-1 min-h-0'
              } flex flex-col justify-end text-right py-0.5 sm:py-1 min-w-0 overflow-hidden`}>
                <div
                  data-testid="calc-expression"
                  className="text-[7px] sm:text-[11px] font-mono text-neutral-400 tabular-nums min-h-[9px] sm:min-h-[16px] truncate"
                >
                  {calc.expressionPreview}
                </div>
                <div
                  data-testid="calc-display"
                  aria-live="polite"
                  className={`${displayFontSize} font-light text-white tabular-nums leading-tight truncate`}
                >
                  {formattedDisplay}
                </div>
              </div>

              {scientificOpen && (
                <div className={`grid grid-cols-4 gap-0.5 sm:gap-1 shrink-0 ${compact ? 'pb-1.5' : 'pb-0.5 sm:pb-1'}`}>
                  {[
                    { label: 'ln', aria: 'Natural logarithm', fn: () => onUnary('ln') },
                    { label: 'log', aria: 'Base 10 logarithm', fn: () => onUnary('log') },
                    { label: '1/x', aria: 'Reciprocal', fn: () => onUnary('inv') },
                    { label: 'xʸ', aria: 'Power', fn: () => onOperator('^') },
                  ].map((b) => (
                    <button
                      key={b.label}
                      type="button"
                      aria-label={b.aria}
                      onClick={b.fn}
                      className={`${compact ? 'h-6 text-[10px]' : 'h-3.5 sm:h-6 text-[7px] sm:text-[10px]'} rounded sm:rounded-lg bg-[#1D1D22] hover:bg-[#2C2C34] text-neutral-200 cursor-pointer`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-4 gap-1 sm:gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label={clearLabel === 'AC' ? 'All Clear' : 'Clear Entry'}
                  onClick={onClear}
                  className={`${btnHeight} rounded-md sm:rounded-xl bg-[#48484F] hover:bg-[#5A5A63] text-white text-[8px] sm:text-xs font-semibold cursor-pointer`}
                >
                  {clearLabel}
                </button>
                <button
                  type="button"
                  aria-label="Toggle sign"
                  onClick={() => onUnary('negate')}
                  className={`${btnHeight} rounded-md sm:rounded-xl bg-[#48484F] hover:bg-[#5A5A63] text-white text-[8px] sm:text-xs font-semibold cursor-pointer`}
                >
                  +/−
                </button>
                <button
                  type="button"
                  aria-label="Percentage"
                  onClick={() => onUnary('%')}
                  className={`${btnHeight} rounded-md sm:rounded-xl bg-[#48484F] hover:bg-[#5A5A63] text-white text-[8px] sm:text-xs font-semibold cursor-pointer`}
                >
                  %
                </button>
                <button
                  type="button"
                  aria-label="Divide"
                  onClick={() => onOperator('/')}
                  className={`${btnHeight} rounded-md sm:rounded-xl text-[10px] sm:text-base font-medium cursor-pointer ${
                    calc.pendingOperator === '/' && calc.waitingForOperand
                      ? 'bg-white text-amber-600'
                      : 'bg-amber-500 hover:bg-amber-400 text-white'
                  }`}
                >
                  ÷
                </button>

                {['7', '8', '9'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-label={d}
                    onClick={() => onDigit(d)}
                    className={`${btnHeight} rounded-md sm:rounded-xl bg-[#25252A] hover:bg-[#34343B] text-white text-[10px] sm:text-base font-medium tabular-nums cursor-pointer`}
                  >
                    {d}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Multiply"
                  onClick={() => onOperator('*')}
                  className={`${btnHeight} rounded-md sm:rounded-xl text-[10px] sm:text-base font-medium cursor-pointer ${
                    calc.pendingOperator === '*' && calc.waitingForOperand
                      ? 'bg-white text-amber-600'
                      : 'bg-amber-500 hover:bg-amber-400 text-white'
                  }`}
                >
                  ×
                </button>

                {['4', '5', '6'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-label={d}
                    onClick={() => onDigit(d)}
                    className={`${btnHeight} rounded-md sm:rounded-xl bg-[#25252A] hover:bg-[#34343B] text-white text-[10px] sm:text-base font-medium tabular-nums cursor-pointer`}
                  >
                    {d}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Subtract"
                  onClick={() => onOperator('-')}
                  className={`${btnHeight} rounded-md sm:rounded-xl text-[10px] sm:text-base font-medium cursor-pointer ${
                    calc.pendingOperator === '-' && calc.waitingForOperand
                      ? 'bg-white text-amber-600'
                      : 'bg-amber-500 hover:bg-amber-400 text-white'
                  }`}
                >
                  −
                </button>

                {['1', '2', '3'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-label={d}
                    onClick={() => onDigit(d)}
                    className={`${btnHeight} rounded-md sm:rounded-xl bg-[#25252A] hover:bg-[#34343B] text-white text-[10px] sm:text-base font-medium tabular-nums cursor-pointer`}
                  >
                    {d}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Add"
                  onClick={() => onOperator('+')}
                  className={`${btnHeight} rounded-md sm:rounded-xl text-[10px] sm:text-base font-medium cursor-pointer ${
                    calc.pendingOperator === '+' && calc.waitingForOperand
                      ? 'bg-white text-amber-600'
                      : 'bg-amber-500 hover:bg-amber-400 text-white'
                  }`}
                >
                  +
                </button>

                <button
                  type="button"
                  aria-label="0"
                  onClick={() => onDigit('0')}
                  className={`col-span-2 ${btnHeight} rounded-md sm:rounded-xl bg-[#25252A] hover:bg-[#34343B] text-white text-[10px] sm:text-base font-medium tabular-nums text-left pl-2 sm:pl-4 cursor-pointer`}
                >
                  0
                </button>
                <button
                  type="button"
                  aria-label="Decimal point"
                  onClick={onDecimal}
                  className={`${btnHeight} rounded-md sm:rounded-xl bg-[#25252A] hover:bg-[#34343B] text-white text-[10px] sm:text-base font-medium cursor-pointer`}
                >
                  .
                </button>
                <button
                  type="button"
                  aria-label="Equals"
                  onClick={onEquals}
                  className={`${btnHeight} rounded-md sm:rounded-xl bg-amber-500 hover:bg-amber-400 text-white text-[10px] sm:text-base font-medium cursor-pointer`}
                >
                  =
                </button>
              </div>
            </div>
          </div>

          {/* Compact Modal Full-Pane History Sheet */}
          {compact && historyOpen && (
            <div
              data-testid="calc-history-sheet"
              className="absolute inset-x-0 top-[26px] bottom-0 z-30 bg-[#141418]/98 backdrop-blur-md p-3 flex flex-col text-left"
            >
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 shrink-0">
                <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-amber-500" />
                  History Tape
                </span>
                <div className="flex items-center gap-2">
                  {calc.history.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearHistory}
                      className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label="Close history"
                    onClick={onToggleHistory}
                    className="w-6 h-6 rounded-full bg-white/10 text-neutral-300 hover:bg-white/20 hover:text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {calc.history.length === 0 ? (
                <p className="text-xs text-neutral-400 text-center my-auto">No calculations yet.</p>
              ) : (
                <ul className="flex-1 min-h-0 overflow-y-auto space-y-2 pr-1">
                  {calc.history.map((item) => (
                    <li key={item.id} className="text-right border-b border-white/10 pb-2 last:border-b-0">
                      <div className="text-[11px] text-neutral-400 font-mono break-all">
                        {item.expression}
                      </div>
                      <div className="text-sm font-semibold text-white tabular-nums break-all">
                        = {item.result}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Bottom iPad Home Indicator */}
          <div className="py-1 sm:py-1.5 flex justify-center bg-[#0D0D10]">
            <span className="w-16 sm:w-28 h-[2.5px] sm:h-1 rounded-full bg-white/25" />
          </div>
        </div>
      </div>
    </div>
  );
};
