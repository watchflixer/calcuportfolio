import React from 'react';
import { Delete, History, RotateCcw, Sigma, Wifi, X } from 'lucide-react';
import { DeviceModel } from '../../data/devices';
import { formatDisplayWithSeparators } from '../../utils/calculatorEngine';
import { CalculatorHandlers } from './PhoneCalculatorFrame';

interface MacBookCalculatorFrameProps {
  device: DeviceModel;
  handlers: CalculatorHandlers;
  compact?: boolean;
}

export const MacBookCalculatorFrame: React.FC<MacBookCalculatorFrameProps> = ({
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
  const displayFontSize =
    formattedDisplay.length > 9
      ? 'text-[9px] sm:text-[17px]'
      : formattedDisplay.length > 6
        ? 'text-[10px] sm:text-[20px]'
        : 'text-[11px] sm:text-[22px]';

  const clearLabel = calc.displayValue !== '0' && !calc.error ? 'C' : 'AC';
  const keyHeight = compact ? 'h-[21px]' : 'h-[11px] sm:h-[26px]';

  return (
    <div
      data-testid={`device-calculator-${device.id}`}
      className={`select-none flex flex-col items-center shrink-0 ${
        compact ? 'w-[340px]' : 'w-[248px] sm:w-full sm:max-w-[530px]'
      }`}
    >
      {/* Space Black Aluminum Display Lid — authentic wide 16:10 MacBook Pro */}
      <div className="w-[92%] bg-gradient-to-b from-[#3A3C42] via-[#1C1D20] to-[#141518] rounded-t-[8px] sm:rounded-t-[14px] rounded-b-[3px] sm:rounded-b-[4px] p-[1.5px] sm:p-[2.5px] shadow-[0_22px_44px_-14px_rgba(0,0,0,0.45)]">
        {/* Inner Black Display Bezel */}
        <div className="bg-[#090A0C] rounded-t-[7px] sm:rounded-t-[11px] rounded-b-[2px] p-[3px] sm:p-[7px] pb-[4px] sm:pb-[8px] relative">
          {/* True Widescreen 16:10 macOS Desktop Display */}
          <div className="relative aspect-[16/10] rounded-[3px] sm:rounded-[5px] overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_#263445_0%,_#151B24_48%,_#0D1016_100%)] border border-white/10 flex flex-col justify-between">
            {/* macOS Top Menu Bar with Centered MacBook Notch */}
            <div className="h-[12px] sm:h-5 px-1.5 sm:px-2.5 bg-black/45 backdrop-blur-md border-b border-white/10 flex items-center justify-between text-[6.5px] sm:text-[9px] text-white/90 relative shrink-0">
              <div className="flex items-center gap-2.5 font-medium">
                <span className="font-bold text-white">Calculator</span>
                <span className="hidden sm:inline text-white/65">File</span>
                <span className="hidden sm:inline text-white/65">Edit</span>
                <span className="hidden sm:inline text-white/65">View</span>
              </div>

              {/* Authentic MacBook Pro Camera Notch */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-2 sm:w-14 sm:h-3 bg-[#090A0C] rounded-b-sm sm:rounded-b-md flex items-center justify-center"
              >
                <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#182338] ring-1 ring-neutral-700" />
              </div>

              <div className="flex items-center gap-2 text-white/80">
                <Wifi className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5" />
                <span className="tabular-nums hidden sm:inline">Tue 9:41 AM</span>
              </div>
            </div>

            {/* macOS Desktop Workspace holding Floating Calculator Window */}
            <div className="flex-1 px-1 py-[1px] sm:px-3 sm:py-2 flex items-center justify-center">
              {/* Floating macOS Calculator App Window */}
              <div
                className={`relative ${
                  scientificOpen
                    ? compact
                      ? 'w-[266px]'
                      : 'w-[180px] sm:w-[348px]'
                    : compact
                      ? 'w-[186px]'
                      : 'w-[114px] sm:w-[214px]'
                } bg-[#1E1F23]/95 backdrop-blur-xl rounded-[5px] sm:rounded-[10px] border border-white/15 shadow-[0_14px_34px_rgba(0,0,0,0.65)] overflow-hidden transition-all duration-200`}
              >
                {/* macOS Window Titlebar */}
                <div className="px-1 py-[1px] sm:px-2.5 sm:py-1 bg-[#2A2B30]/90 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-0.5 sm:gap-1">
                    <span className="w-1 h-1 sm:w-2 sm:h-2 rounded-full bg-[#FF5F56]" />
                    <span className="w-1 h-1 sm:w-2 sm:h-2 rounded-full bg-[#FFBD2E]" />
                    <span className="w-1 h-1 sm:w-2 sm:h-2 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="text-[6.5px] sm:text-[9px] font-medium text-neutral-300">
                    {scientificOpen ? 'Scientific' : 'Basic'}
                  </span>
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      aria-label="Toggle calculation history"
                      aria-expanded={historyOpen}
                      onClick={onToggleHistory}
                      className={`p-0.5 rounded transition-colors cursor-pointer ${
                        historyOpen ? 'bg-amber-500 text-white' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <History className="w-2.5 h-2.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Toggle scientific functions"
                      aria-expanded={scientificOpen}
                      onClick={onToggleScientific}
                      className={`p-0.5 rounded transition-colors cursor-pointer ${
                        scientificOpen ? 'bg-amber-500 text-white' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <Sigma className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>

                {/* Window Display Area */}
                <div className="px-1 pt-[1px] pb-[1px] sm:px-3 sm:pt-1.5 sm:pb-1 bg-[#1A1B1F] text-right relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[6px] sm:text-[8px] font-mono text-neutral-500">
                      {calc.angleUnit}
                    </span>
                    <button
                      type="button"
                      aria-label="Backspace"
                      onClick={onBackspace}
                      className="text-neutral-400 hover:text-white p-0 sm:p-0.5 cursor-pointer"
                    >
                      <Delete className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5" />
                    </button>
                  </div>
                  <div
                    data-testid="calc-expression"
                    className="text-[6px] sm:text-[9px] font-mono text-neutral-400 tabular-nums min-h-[7px] sm:min-h-[12px] leading-none truncate"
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

                {/* macOS Full-Window History Sheet */}
                {historyOpen && (
                  <div
                    data-testid="calc-history-sheet"
                    className="absolute inset-x-0 top-[14px] sm:top-[22px] bottom-0 z-30 bg-[#1C1D22]/98 backdrop-blur-md p-1.5 sm:p-2.5 flex flex-col text-left"
                  >
                    <div className="flex items-center justify-between pb-1 mb-1 sm:pb-1.5 sm:mb-1.5 border-b border-white/10 shrink-0">
                      <span className="text-[7px] sm:text-[10px] font-semibold text-white">History</span>
                      <div className="flex items-center gap-1.5">
                        {calc.history.length > 0 && (
                          <button
                            type="button"
                            onClick={onClearHistory}
                            className="text-[6.5px] sm:text-[9px] text-amber-400 hover:text-amber-300 flex items-center gap-0.5 cursor-pointer"
                          >
                            <RotateCcw className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                            Clear
                          </button>
                        )}
                        <button
                          type="button"
                          aria-label="Close history"
                          onClick={onToggleHistory}
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-white/10 text-neutral-300 hover:bg-white/20 hover:text-white flex items-center justify-center cursor-pointer"
                        >
                          <X className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                        </button>
                      </div>
                    </div>
                    {calc.history.length === 0 ? (
                      <p className="text-[7px] sm:text-[10px] text-neutral-400 text-center my-auto">
                        No calculations yet.
                      </p>
                    ) : (
                      <ul className="flex-1 min-h-0 overflow-y-auto space-y-1 sm:space-y-1.5 pr-0.5">
                        {calc.history.map((item) => (
                          <li
                            key={item.id}
                            className="pb-1 border-b border-white/10 last:border-b-0 flex flex-col items-end text-right"
                          >
                            <span className="text-[6.5px] sm:text-[9px] text-neutral-400 font-mono break-all leading-tight">
                              {item.expression}
                            </span>
                            <span className="text-[7.5px] sm:text-[11px] font-semibold text-white tabular-nums break-all leading-tight">
                              = {item.result}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* Keypad (side-by-side scientific wing in Scientific mode) */}
                <div className={`p-[3px] sm:p-1.5 bg-[#232429] grid gap-[2px] sm:gap-1 ${scientificOpen ? 'grid-cols-7' : 'grid-cols-4'}`}>
                  {scientificOpen && (
                    <div className="col-span-3 grid grid-cols-3 gap-[2px] sm:gap-1">
                      <button type="button" aria-label="Toggle angle unit" onClick={onToggleAngle} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] font-mono text-amber-400 cursor-pointer`}>{calc.angleUnit}</button>
                      <button type="button" aria-label="Square" onClick={() => onUnary('sq')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-white cursor-pointer`}>x²</button>
                      <button type="button" aria-label="Power" onClick={() => onOperator('^')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-white cursor-pointer`}>xʸ</button>

                      <button type="button" aria-label="Sine" onClick={() => onUnary('sin')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-white cursor-pointer`}>sin</button>
                      <button type="button" aria-label="Cosine" onClick={() => onUnary('cos')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-white cursor-pointer`}>cos</button>
                      <button type="button" aria-label="Tangent" onClick={() => onUnary('tan')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-white cursor-pointer`}>tan</button>

                      <button type="button" aria-label="Natural logarithm" onClick={() => onUnary('ln')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-white cursor-pointer`}>ln</button>
                      <button type="button" aria-label="Base 10 logarithm" onClick={() => onUnary('log')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-white cursor-pointer`}>log</button>
                      <button type="button" aria-label="Square root" onClick={() => onUnary('sqrt')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-white cursor-pointer`}>√x</button>

                      <button type="button" aria-label="Reciprocal" onClick={() => onUnary('inv')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-white cursor-pointer`}>1/x</button>
                      <button type="button" aria-label="Pi constant" onClick={() => onConstant('pi')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-white cursor-pointer`}>π</button>
                      <button type="button" aria-label="Euler constant" onClick={() => onConstant('e')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-white cursor-pointer`}>e</button>

                      <button type="button" aria-label="Backspace" onClick={onBackspace} className={`col-span-3 ${keyHeight} rounded-[2px] sm:rounded bg-[#34353B] hover:bg-[#43444C] text-[5.5px] sm:text-[9px] text-neutral-300 cursor-pointer`}>Del ⌫</button>
                    </div>
                  )}

                  {/* Standard 4-col macOS calculator grid */}
                  <div className="col-span-4 grid grid-cols-4 gap-[2px] sm:gap-1">
                    <button type="button" aria-label={clearLabel === 'AC' ? 'All Clear' : 'Clear Entry'} onClick={onClear} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#3A3B40] hover:bg-[#4A4B52] text-white text-[6.5px] sm:text-[11px] font-semibold cursor-pointer`}>{clearLabel}</button>
                    <button type="button" aria-label="Toggle sign" onClick={() => onUnary('negate')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#3A3B40] hover:bg-[#4A4B52] text-white text-[6.5px] sm:text-[11px] font-semibold cursor-pointer`}>+/−</button>
                    <button type="button" aria-label="Percentage" onClick={() => onUnary('%')} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#3A3B40] hover:bg-[#4A4B52] text-white text-[6.5px] sm:text-[11px] font-semibold cursor-pointer`}>%</button>
                    <button
                      type="button"
                      aria-label="Divide"
                      onClick={() => onOperator('/')}
                      className={`${keyHeight} rounded-[2px] sm:rounded text-[7px] sm:text-xs font-medium cursor-pointer ${
                        calc.pendingOperator === '/' && calc.waitingForOperand
                          ? 'bg-white text-[#FF9F0A]'
                          : 'bg-[#FF9F0A] hover:bg-[#FFB340] text-white'
                      }`}
                    >
                      ÷
                    </button>

                    {['7', '8', '9'].map((d) => (
                      <button key={d} type="button" aria-label={d} onClick={() => onDigit(d)} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#56575C] hover:bg-[#67686E] text-white text-[7px] sm:text-xs font-medium tabular-nums cursor-pointer`}>{d}</button>
                    ))}
                    <button
                      type="button"
                      aria-label="Multiply"
                      onClick={() => onOperator('*')}
                      className={`${keyHeight} rounded-[2px] sm:rounded text-[7px] sm:text-xs font-medium cursor-pointer ${
                        calc.pendingOperator === '*' && calc.waitingForOperand
                          ? 'bg-white text-[#FF9F0A]'
                          : 'bg-[#FF9F0A] hover:bg-[#FFB340] text-white'
                      }`}
                    >
                      ×
                    </button>

                    {['4', '5', '6'].map((d) => (
                      <button key={d} type="button" aria-label={d} onClick={() => onDigit(d)} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#56575C] hover:bg-[#67686E] text-white text-[7px] sm:text-xs font-medium tabular-nums cursor-pointer`}>{d}</button>
                    ))}
                    <button
                      type="button"
                      aria-label="Subtract"
                      onClick={() => onOperator('-')}
                      className={`${keyHeight} rounded-[2px] sm:rounded text-[7px] sm:text-xs font-medium cursor-pointer ${
                        calc.pendingOperator === '-' && calc.waitingForOperand
                          ? 'bg-white text-[#FF9F0A]'
                          : 'bg-[#FF9F0A] hover:bg-[#FFB340] text-white'
                      }`}
                    >
                      −
                    </button>

                    {['1', '2', '3'].map((d) => (
                      <button key={d} type="button" aria-label={d} onClick={() => onDigit(d)} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#56575C] hover:bg-[#67686E] text-white text-[7px] sm:text-xs font-medium tabular-nums cursor-pointer`}>{d}</button>
                    ))}
                    <button
                      type="button"
                      aria-label="Add"
                      onClick={() => onOperator('+')}
                      className={`${keyHeight} rounded-[2px] sm:rounded text-[7px] sm:text-xs font-medium cursor-pointer ${
                        calc.pendingOperator === '+' && calc.waitingForOperand
                          ? 'bg-white text-[#FF9F0A]'
                          : 'bg-[#FF9F0A] hover:bg-[#FFB340] text-white'
                      }`}
                    >
                      +
                    </button>

                    <button type="button" aria-label="0" onClick={() => onDigit('0')} className={`col-span-2 ${keyHeight} rounded-[2px] sm:rounded bg-[#56575C] hover:bg-[#67686E] text-white text-[7px] sm:text-xs font-medium tabular-nums text-left pl-1.5 sm:pl-3 cursor-pointer`}>0</button>
                    <button type="button" aria-label="Decimal point" onClick={onDecimal} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#56575C] hover:bg-[#67686E] text-white text-[7px] sm:text-xs font-medium cursor-pointer`}>.</button>
                    <button type="button" aria-label="Equals" onClick={onEquals} className={`${keyHeight} rounded-[2px] sm:rounded bg-[#FF9F0A] hover:bg-[#FFB340] text-white text-[7px] sm:text-xs font-medium cursor-pointer`}>=</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle macOS Dock at bottom of widescreen display */}
            <div className="pb-[2px] sm:pb-1 flex justify-center shrink-0">
              <div className="px-1 py-[1px] sm:px-2 sm:py-0.5 rounded sm:rounded-lg bg-white/10 backdrop-blur-md border border-white/15 flex items-center gap-0.5 sm:gap-1.5">
                <span className="w-1 h-1 sm:w-2 sm:h-2 rounded-xs bg-sky-400/90" />
                <span className="w-1 h-1 sm:w-2 sm:h-2 rounded-xs bg-neutral-200/90" />
                <span className="w-1 h-1 sm:w-2 sm:h-2 rounded-xs bg-amber-500 ring-1 ring-white/50" />
                <span className="w-1 h-1 sm:w-2 sm:h-2 rounded-xs bg-emerald-400/90" />
              </div>
            </div>
          </div>

          {/* Bottom chin label on inner bezel */}
          <div className="pt-0.5 sm:pt-1 flex justify-center">
            <span className="text-[6px] sm:text-[8px] tracking-widest text-neutral-500 font-medium">
              MacBook Pro
            </span>
          </div>
        </div>
      </div>

      {/* Machined Space Black Unibody Lower Deck / Hinge Base */}
      <div className="w-full h-2 sm:h-3 bg-gradient-to-b from-[#404248] via-[#2B2C30] to-[#1D1E22] rounded-b-[7px] sm:rounded-b-[10px] rounded-t-[2px] border-t border-white/10 flex flex-col items-center justify-start shadow-[0_12px_24px_-8px_rgba(0,0,0,0.45)] relative">
        <div className="w-10 sm:w-16 h-0.5 sm:h-1 bg-[#191A1D] rounded-b-md border-x border-b border-black/40" />
      </div>
    </div>
  );
};
