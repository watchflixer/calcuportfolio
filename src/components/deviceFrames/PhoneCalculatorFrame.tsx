import React from 'react';
import { Delete, History, RotateCcw, Sigma, X } from 'lucide-react';
import { DeviceModel } from '../../data/devices';
import {
  BinaryOperator,
  CalculatorState,
  UnaryOperator,
  formatDisplayWithSeparators,
} from '../../utils/calculatorEngine';

export interface CalculatorHandlers {
  calc: CalculatorState;
  scientificOpen: boolean;
  historyOpen: boolean;
  onToggleScientific: () => void;
  onToggleHistory: () => void;
  onClearHistory: () => void;
  onDigit: (d: string) => void;
  onDecimal: () => void;
  onOperator: (op: BinaryOperator) => void;
  onUnary: (op: UnaryOperator) => void;
  onConstant: (c: 'pi' | 'e') => void;
  onToggleAngle: () => void;
  onEquals: () => void;
  onClear: () => void;
  onBackspace: () => void;
}

interface PhoneCalculatorFrameProps {
  device: DeviceModel;
  handlers: CalculatorHandlers;
  compact?: boolean;
}

export const PhoneCalculatorFrame: React.FC<PhoneCalculatorFrameProps> = ({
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
    ? formattedDisplay.length > 9
      ? 'text-[14px] sm:text-[18px]'
      : formattedDisplay.length > 6
        ? 'text-[18px] sm:text-[22px]'
        : 'text-[22px] sm:text-[28px]'
    : formattedDisplay.length > 9
      ? 'text-[17px] sm:text-[20px]'
      : formattedDisplay.length > 6
        ? 'text-[21px] sm:text-[26px]'
        : 'text-[27px] sm:text-[34px]';

  const clearLabel = calc.displayValue !== '0' && !calc.error ? 'C' : 'AC';
  const isGalaxy = device.formFactor === 'galaxy-ultra';
  const isPixel = device.formFactor === 'pixel-visor';
  const isIsland = device.formFactor === 'iphone-island';
  const isLightOS = isGalaxy || isPixel;

  // Outer hardware chassis & side buttons per real device
  const chassisOuter = isGalaxy
    ? 'bg-gradient-to-b from-[#9A968F] via-[#7E7A74] to-[#68645F] rounded-[9px] sm:rounded-[10px] p-[2.5px] sm:p-[3px] shadow-[0_26px_54px_-12px_rgba(20,20,20,0.42)]'
    : isPixel
      ? 'bg-gradient-to-b from-[#ECE8DF] via-[#D8D2C7] to-[#C2BBB0] rounded-[28px] sm:rounded-[36px] p-[2.5px] sm:p-[3px] shadow-[0_26px_54px_-12px_rgba(40,36,30,0.28)]'
      : isIsland
        ? 'bg-gradient-to-b from-[#D2C1AD] via-[#A99680] to-[#877561] rounded-[30px] sm:rounded-[38px] p-[2.5px] sm:p-[3px] shadow-[0_28px_58px_-12px_rgba(42,33,22,0.38)]'
        : 'bg-gradient-to-b from-[#4B6350] via-[#344838] to-[#243327] rounded-[30px] sm:rounded-[38px] p-[2.5px] sm:p-[3px] shadow-[0_28px_58px_-12px_rgba(17,24,19,0.42)]';

  const bezelInner = isGalaxy
    ? 'bg-[#0E0E10] rounded-[7px] sm:rounded-[8px] p-[3.5px] sm:p-[4.5px]'
    : isPixel
      ? 'bg-[#121214] rounded-[25px] sm:rounded-[33px] p-[4px] sm:p-[5px]'
      : isIsland
        ? 'bg-[#0B0B0D] rounded-[27px] sm:rounded-[35px] p-[4px] sm:p-[5px]'
        : 'bg-[#0B0D0C] rounded-[27px] sm:rounded-[35px] p-[4px] sm:p-[5.5px]';

  const screenSurface = isGalaxy
    ? 'bg-[#F7F8FA] rounded-[3.5px] sm:rounded-[4px]'
    : isPixel
      ? 'bg-[#F6F4EE] rounded-[21px] sm:rounded-[28px]'
      : isIsland
        ? 'bg-[#000000] rounded-[23px] sm:rounded-[30px]'
        : 'bg-[#000000] rounded-[23px] sm:rounded-[30px]';

  const frameWidth = compact
    ? isGalaxy || isPixel
      ? 'w-[180px] sm:w-[204px]'
      : 'w-[190px] sm:w-[204px]'
    : 'w-[164px] sm:w-[218px]';
  const screenHeight = compact ? 'h-[368px]' : 'h-[308px] sm:h-[396px]';
  const btnHeight = compact
    ? scientificOpen
      ? 'h-[30px]'
      : 'h-9'
    : scientificOpen
      ? 'h-[24px] sm:h-[33px]'
      : 'h-[31px] sm:h-[41px]';
  const sciBtnHeight = compact ? 'h-[23px]' : 'h-[18px] sm:h-[25px]';

  const digitBtnClass = isGalaxy
    ? 'bg-white hover:bg-neutral-100 active:bg-neutral-200 text-neutral-900 shadow-[0_1px_2px_rgba(0,0,0,0.06)] rounded-full'
    : isPixel
      ? 'bg-white hover:bg-[#ECE8DF] active:bg-[#E2DDD2] text-[#1F1F1F] rounded-full'
      : isIsland
        ? 'bg-[#2A2A2E] hover:bg-[#3A3A40] active:bg-[#4B4B52] text-white rounded-full'
        : 'bg-[#333333] hover:bg-[#444444] active:bg-[#555555] text-white rounded-full';

  const utilityBtnClass = isGalaxy
    ? 'bg-[#EAECEF] hover:bg-[#DFE2E7] text-neutral-900 rounded-full'
    : isPixel
      ? 'bg-[#E5DFD3] hover:bg-[#DAD2C3] text-[#1F1F1F] rounded-full'
      : isIsland
        ? 'bg-[#5C5C60] hover:bg-[#707075] text-white rounded-full'
        : 'bg-[#A5A5A5] hover:bg-[#BCBCBC] text-black rounded-full';

  const getOperatorClass = (op: BinaryOperator) => {
    const active = calc.pendingOperator === op && calc.waitingForOperand;
    if (isGalaxy) {
      return active
        ? 'bg-[#16A34A] text-white rounded-full'
        : 'bg-[#EAECEF] hover:bg-[#DFE2E7] text-[#15803D] rounded-full';
    }
    if (isPixel) {
      return active
        ? 'bg-[#1E293B] text-white rounded-full'
        : 'bg-[#D6E4DD] hover:bg-[#C5D8CE] text-[#0F5132] rounded-full';
    }
    return active
      ? 'bg-white text-[#FF9F0A] rounded-full'
      : 'bg-[#FF9F0A] hover:bg-[#FFB340] active:bg-[#FFC46B] text-white rounded-full';
  };

  const equalsClass = isGalaxy
    ? 'bg-[#16A34A] hover:bg-[#15803D] text-white rounded-full'
    : isPixel
      ? 'bg-[#1F2937] hover:bg-[#111827] text-white rounded-full'
      : 'bg-[#FF9F0A] hover:bg-[#FFB340] text-white rounded-full';

  return (
    <div className={`relative ${frameWidth} select-none`}>
      {/* Physical side hardware buttons */}
      <span
        aria-hidden="true"
        className={`absolute -left-[2.5px] top-24 w-[2.5px] h-8 rounded-l-sm ${
          isPixel || isGalaxy ? 'bg-neutral-400' : 'bg-neutral-600/80'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute -left-[2.5px] top-36 w-[2.5px] h-8 rounded-l-sm ${
          isPixel || isGalaxy ? 'bg-neutral-400' : 'bg-neutral-600/80'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute -right-[2.5px] top-28 w-[2.5px] h-12 rounded-r-sm ${
          isPixel || isGalaxy ? 'bg-neutral-400' : 'bg-neutral-600/80'
        }`}
      />

      <div data-testid={`device-calculator-${device.id}`} className={chassisOuter}>
        <div className={bezelInner}>
          <div className={`${screenSurface} ${screenHeight} overflow-hidden relative flex flex-col justify-between`}>
            {/* Native Top Bezel / Status Bar */}
            {device.formFactor === 'iphone-notch' && (
              <div className="px-4 pt-2 pb-0.5 flex items-center justify-between text-[10px] font-semibold text-white">
                <span className="tabular-nums tracking-tight">9:41</span>
                <div className="w-[70px] h-[15px] bg-black rounded-b-xl -mt-2 flex items-center justify-center gap-1 border-x border-b border-neutral-900">
                  <span className="w-6 h-[2.5px] rounded-full bg-neutral-800" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1a2844] ring-1 ring-neutral-800" />
                </div>
                {/* Vector iOS signal + battery */}
                <div className="flex items-center gap-1">
                  <span className="flex items-end gap-[1px] h-2">
                    <span className="w-[1.5px] h-0.5 bg-white rounded-xs" />
                    <span className="w-[1.5px] h-1 bg-white rounded-xs" />
                    <span className="w-[1.5px] h-1.5 bg-white rounded-xs" />
                    <span className="w-[1.5px] h-2 bg-white rounded-xs" />
                  </span>
                  <span className="w-3.5 h-[7px] rounded-[2px] border border-white/60 p-[1px] flex items-center">
                    <span className="w-full h-full bg-white rounded-[1px]" />
                  </span>
                </div>
              </div>
            )}

            {isIsland && (
              <div className="px-4 pt-2 pb-0.5 flex items-center justify-between text-[10px] font-semibold text-white">
                <span className="tabular-nums tracking-tight">9:41</span>
                <div className="w-[58px] h-[15px] bg-[#0B0B0D] rounded-full border border-zinc-800/80 flex items-center justify-end px-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#152038] ring-1 ring-zinc-800" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="flex items-end gap-[1px] h-2">
                    <span className="w-[1.5px] h-0.5 bg-white rounded-xs" />
                    <span className="w-[1.5px] h-1 bg-white rounded-xs" />
                    <span className="w-[1.5px] h-1.5 bg-white rounded-xs" />
                    <span className="w-[1.5px] h-2 bg-white rounded-xs" />
                  </span>
                  <span className="w-3.5 h-[7px] rounded-[2px] border border-white/60 p-[1px] flex items-center">
                    <span className="w-full h-full bg-white rounded-[1px]" />
                  </span>
                </div>
              </div>
            )}

            {(isGalaxy || isPixel) && (
              <div className="px-3.5 pt-2 pb-0.5 flex items-center justify-between text-[10px] font-medium text-neutral-800">
                <span className="tabular-nums">10:00</span>
                <span className="w-2 h-2 rounded-full bg-neutral-950 ring-1 ring-neutral-500/40 flex items-center justify-center">
                  <span className="w-0.5 h-0.5 rounded-full bg-[#1e2d4d]" />
                </span>
                <div className="flex items-center gap-1">
                  <span className="text-[8px] font-semibold">5G</span>
                  <span className="w-3 h-[7px] rounded-[2px] border border-neutral-800/70 p-[1px] flex items-center">
                    <span className="w-full h-full bg-neutral-800 rounded-[1px]" />
                  </span>
                </div>
              </div>
            )}

            {/* Native-style Display Region */}
            <div
              className={`relative px-2.5 sm:px-3.5 pt-1 sm:pt-1.5 pb-1 sm:pb-1.5 flex-1 min-h-0 flex flex-col justify-between overflow-hidden ${
                isPixel
                  ? 'bg-[#EBE6DC] rounded-b-[16px] sm:rounded-b-[20px] mx-1 mt-0.5'
                  : ''
              }`}
            >
              {/* Subtle icon-only OS toolbar */}
              <div className="flex items-center justify-between shrink-0">
                <button
                  type="button"
                  aria-label="Toggle calculation history"
                  aria-expanded={historyOpen}
                  onClick={onToggleHistory}
                  className={`${scientificOpen ? 'w-5 h-5 sm:w-7 sm:h-7' : 'w-7 h-7'} rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    historyOpen
                      ? 'bg-amber-500 text-white'
                      : isLightOS
                        ? 'text-neutral-600 hover:bg-black/5'
                        : 'text-neutral-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <History className={scientificOpen ? 'w-3 h-3 sm:w-3.5 sm:h-3.5' : 'w-3.5 h-3.5'} />
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Toggle scientific functions"
                    aria-expanded={scientificOpen}
                    onClick={onToggleScientific}
                    className={`${scientificOpen ? 'w-5 h-5 sm:w-7 sm:h-7' : 'w-7 h-7'} rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      scientificOpen
                        ? 'bg-amber-500 text-white'
                        : isLightOS
                          ? 'text-neutral-600 hover:bg-black/5'
                          : 'text-neutral-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Sigma className={scientificOpen ? 'w-3 h-3 sm:w-3.5 sm:h-3.5' : 'w-3.5 h-3.5'} />
                  </button>
                  <button
                    type="button"
                    aria-label="Backspace"
                    onClick={onBackspace}
                    className={`${scientificOpen ? 'w-5 h-5 sm:w-7 sm:h-7' : 'w-7 h-7'} rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      isGalaxy
                        ? 'text-emerald-700 hover:bg-emerald-500/10'
                        : isLightOS
                          ? 'text-neutral-600 hover:bg-black/5'
                          : 'text-neutral-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Delete className={scientificOpen ? 'w-3 h-3 sm:w-3.5 sm:h-3.5' : 'w-3.5 h-3.5'} />
                  </button>
                </div>
              </div>

              {/* Expression & Main Display */}
              <div className={`text-right min-w-0 ${scientificOpen ? 'mt-0.5 sm:mt-1' : 'mt-2'}`}>
                <div
                  data-testid="calc-expression"
                  className={`text-[10px] sm:text-[11px] font-mono tabular-nums truncate ${
                    scientificOpen ? 'min-h-[12px] sm:min-h-[15px]' : 'min-h-[15px]'
                  } ${
                    isLightOS ? 'text-neutral-500' : 'text-neutral-400'
                  }`}
                >
                  {calc.expressionPreview}
                </div>
                <div
                  data-testid="calc-display"
                  aria-live="polite"
                  className={`${displayFontSize} font-light tracking-tight tabular-nums leading-none truncate ${
                    scientificOpen ? 'mt-0.5' : 'mt-1'
                  } ${
                    isLightOS ? 'text-neutral-900' : 'text-white'
                  }`}
                >
                  {formattedDisplay}
                </div>
              </div>

              {isPixel && !scientificOpen && (
                <div className="flex justify-center pt-1">
                  <span className="w-7 h-1 rounded-full bg-neutral-400/50" />
                </div>
              )}
            </div>

            {/* Full-Screen Native History Sheet covering keypad & display like a real device */}
            {historyOpen && (
              <div
                data-testid="calc-history-sheet"
                className={`absolute inset-x-0 top-[24px] sm:top-[28px] bottom-0 z-30 flex flex-col px-2.5 sm:px-3.5 pt-2 pb-2.5 text-left backdrop-blur-md ${
                  isPixel
                    ? 'bg-[#F6F4EE]/98 text-[#1F1F1F]'
                    : isGalaxy
                      ? 'bg-[#F7F8FA]/98 text-neutral-900'
                      : 'bg-[#0C0C0E]/98 text-white'
                }`}
              >
                <div className={`flex items-center justify-between pb-2 mb-2 border-b shrink-0 ${
                  isLightOS ? 'border-neutral-300/80' : 'border-white/10'
                }`}>
                  <span className="text-[11px] sm:text-xs font-semibold">History</span>
                  <div className="flex items-center gap-2">
                    {calc.history.length > 0 && (
                      <button
                        type="button"
                        onClick={onClearHistory}
                        className="text-[10px] sm:text-[11px] font-medium text-amber-500 hover:text-amber-400 flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        Clear
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label="Close history"
                      onClick={onToggleHistory}
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                        isLightOS
                          ? 'bg-neutral-200/80 text-neutral-700 hover:bg-neutral-300'
                          : 'bg-white/10 text-neutral-300 hover:bg-white/20 hover:text-white'
                      }`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {calc.history.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
                    <History className="w-5 h-5 opacity-30 mb-1.5" />
                    <p className="text-[11px] sm:text-xs opacity-60">No calculations yet.</p>
                  </div>
                ) : (
                  <ul className="flex-1 min-h-0 overflow-y-auto space-y-2 pr-0.5">
                    {calc.history.map((item) => (
                      <li
                        key={item.id}
                        className={`pb-2 border-b last:border-b-0 flex flex-col items-end text-right ${
                          isLightOS ? 'border-neutral-200/80' : 'border-white/10'
                        }`}
                      >
                        <span className="text-[10px] sm:text-[11px] opacity-65 font-mono break-all leading-snug">
                          {item.expression}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold tabular-nums mt-0.5 break-all leading-tight">
                          = {item.result}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {isGalaxy && <div className="mx-4 mb-1 border-t border-neutral-200 shrink-0" />}

            {/* Scientific Quick Strip */}
            {scientificOpen && (
              <div className="px-2 sm:px-2.5 pb-1 grid grid-cols-5 gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="Toggle angle unit"
                  onClick={onToggleAngle}
                  className={`${sciBtnHeight} rounded-md text-[8.5px] sm:text-[10px] font-mono font-medium cursor-pointer ${
                    isLightOS
                      ? 'bg-neutral-200/80 text-neutral-800 hover:bg-neutral-300'
                      : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800'
                  }`}
                >
                  {calc.angleUnit}
                </button>
                {[
                  { label: 'sin', aria: 'Sine', fn: () => onUnary('sin') },
                  { label: 'cos', aria: 'Cosine', fn: () => onUnary('cos') },
                  { label: 'tan', aria: 'Tangent', fn: () => onUnary('tan') },
                  { label: '√x', aria: 'Square root', fn: () => onUnary('sqrt') },
                  { label: 'x²', aria: 'Square', fn: () => onUnary('sq') },
                  { label: 'ln', aria: 'Natural logarithm', fn: () => onUnary('ln') },
                  { label: 'log', aria: 'Base 10 logarithm', fn: () => onUnary('log') },
                  { label: 'π', aria: 'Pi constant', fn: () => onConstant('pi') },
                  { label: 'xʸ', aria: 'Power', fn: () => onOperator('^') },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-label={item.aria}
                    onClick={item.fn}
                    className={`${sciBtnHeight} rounded-md text-[9px] sm:text-[10.5px] font-medium cursor-pointer ${
                      isLightOS
                        ? 'bg-neutral-200/70 text-neutral-800 hover:bg-neutral-300'
                        : 'bg-neutral-900 text-neutral-200 hover:bg-neutral-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {/* 4x5 Main Keypad */}
            <div className={`px-2 sm:px-2.5 pt-0.5 grid grid-cols-4 shrink-0 ${
              scientificOpen ? 'pb-1 sm:pb-1.5 gap-1' : 'pb-1.5 sm:pb-2.5 gap-1 sm:gap-1.5'
            }`}>
              <button
                type="button"
                aria-label={clearLabel === 'AC' ? 'All Clear' : 'Clear Entry'}
                onClick={onClear}
                className={`${btnHeight} ${utilityBtnClass} font-semibold text-[11px] sm:text-[13px] flex items-center justify-center transition-colors cursor-pointer`}
              >
                {clearLabel}
              </button>
              <button
                type="button"
                aria-label="Toggle sign"
                onClick={() => onUnary('negate')}
                className={`${btnHeight} ${utilityBtnClass} font-semibold text-[11px] sm:text-[13px] flex items-center justify-center transition-colors cursor-pointer`}
              >
                +/−
              </button>
              <button
                type="button"
                aria-label="Percentage"
                onClick={() => onUnary('%')}
                className={`${btnHeight} ${utilityBtnClass} font-semibold text-[11px] sm:text-[13px] flex items-center justify-center transition-colors cursor-pointer`}
              >
                %
              </button>
              <button
                type="button"
                aria-label="Divide"
                onClick={() => onOperator('/')}
                className={`${btnHeight} ${getOperatorClass('/')} font-medium text-sm sm:text-lg flex items-center justify-center transition-colors cursor-pointer`}
              >
                ÷
              </button>

              {['7', '8', '9'].map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-label={d}
                  onClick={() => onDigit(d)}
                  className={`${btnHeight} ${digitBtnClass} font-medium text-[13px] sm:text-[17px] tabular-nums flex items-center justify-center transition-colors cursor-pointer`}
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                aria-label="Multiply"
                onClick={() => onOperator('*')}
                className={`${btnHeight} ${getOperatorClass('*')} font-medium text-sm sm:text-lg flex items-center justify-center transition-colors cursor-pointer`}
              >
                ×
              </button>

              {['4', '5', '6'].map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-label={d}
                  onClick={() => onDigit(d)}
                  className={`${btnHeight} ${digitBtnClass} font-medium text-[13px] sm:text-[17px] tabular-nums flex items-center justify-center transition-colors cursor-pointer`}
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                aria-label="Subtract"
                onClick={() => onOperator('-')}
                className={`${btnHeight} ${getOperatorClass('-')} font-medium text-sm sm:text-lg flex items-center justify-center transition-colors cursor-pointer`}
              >
                −
              </button>

              {['1', '2', '3'].map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-label={d}
                  onClick={() => onDigit(d)}
                  className={`${btnHeight} ${digitBtnClass} font-medium text-[13px] sm:text-[17px] tabular-nums flex items-center justify-center transition-colors cursor-pointer`}
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                aria-label="Add"
                onClick={() => onOperator('+')}
                className={`${btnHeight} ${getOperatorClass('+')} font-medium text-sm sm:text-lg flex items-center justify-center transition-colors cursor-pointer`}
              >
                +
              </button>

              <button
                type="button"
                aria-label="0"
                onClick={() => onDigit('0')}
                className={`col-span-2 ${btnHeight} ${digitBtnClass} font-medium text-[13px] sm:text-[17px] tabular-nums flex items-center justify-start pl-3.5 sm:pl-5 transition-colors cursor-pointer`}
              >
                0
              </button>
              <button
                type="button"
                aria-label="Decimal point"
                onClick={onDecimal}
                className={`${btnHeight} ${digitBtnClass} font-medium text-[13px] sm:text-[17px] flex items-center justify-center transition-colors cursor-pointer`}
              >
                .
              </button>
              <button
                type="button"
                aria-label="Equals"
                onClick={onEquals}
                className={`${btnHeight} ${equalsClass} font-medium text-sm sm:text-lg flex items-center justify-center transition-colors cursor-pointer`}
              >
                =
              </button>
            </div>

            {/* Bottom Home Gesture Bar */}
            <div className="pb-1.5 flex justify-center">
              <span
                className={`w-16 h-1 rounded-full ${
                  isLightOS ? 'bg-neutral-400/60' : 'bg-white/30'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
