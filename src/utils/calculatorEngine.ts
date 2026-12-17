export type BinaryOperator = '+' | '-' | '*' | '/' | '^';
export type UnaryOperator = '%' | 'negate' | 'sqrt' | 'sq' | 'inv' | 'sin' | 'cos' | 'tan' | 'ln' | 'log';
export type AngleUnit = 'DEG' | 'RAD';

export interface HistoryEntry {
  id: string;
  expression: string;
  result: string;
}

export interface CalculatorState {
  displayValue: string;
  previousValue: number | null;
  pendingOperator: BinaryOperator | null;
  waitingForOperand: boolean;
  lastOperator: BinaryOperator | null;
  lastOperand: number | null;
  expressionPreview: string;
  error: boolean;
  angleUnit: AngleUnit;
  history: HistoryEntry[];
}

export const INITIAL_CALCULATOR_STATE: CalculatorState = {
  displayValue: '0',
  previousValue: null,
  pendingOperator: null,
  waitingForOperand: false,
  lastOperator: null,
  lastOperand: null,
  expressionPreview: '',
  error: false,
  angleUnit: 'DEG',
  history: [],
};

const OPERATOR_SYMBOLS: Record<BinaryOperator, string> = {
  '+': '+',
  '-': '−',
  '*': '×',
  '/': '÷',
  '^': '^',
};

export function getOperatorSymbol(op: BinaryOperator): string {
  return OPERATOR_SYMBOLS[op];
}

export function formatCalculatorNumber(num: number): string {
  if (!Number.isFinite(num)) {
    return 'Error';
  }
  if (Object.is(num, -0)) {
    return '0';
  }

  // Round out floating-point IEEE-754 noise like 0.1 + 0.2 = 0.30000000000000004
  const cleaned = Number.parseFloat(num.toPrecision(12));
  if (!Number.isFinite(cleaned)) {
    return 'Error';
  }

  const abs = Math.abs(cleaned);
  if (abs !== 0 && (abs >= 1e9 || abs < 1e-7)) {
    return cleaned.toExponential(4).replace(/\.?0+e/, 'e');
  }

  return String(cleaned);
}

export function formatDisplayWithSeparators(raw: string): string {
  if (raw === 'Error' || raw.includes('e')) {
    return raw;
  }
  const hasTrailingDot = raw.endsWith('.');
  const isNegative = raw.startsWith('-');
  const unsigned = isNegative ? raw.slice(1) : raw;
  const [intPart, decPart] = unsigned.split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const prefix = isNegative ? '−' : '';
  if (decPart !== undefined) {
    return `${prefix}${formattedInt}.${decPart}`;
  }
  return hasTrailingDot ? `${prefix}${formattedInt}.` : `${prefix}${formattedInt}`;
}

export function computeBinary(a: number, b: number, op: BinaryOperator): number {
  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      if (b === 0) return Number.NaN;
      return a / b;
    case '^':
      return Math.pow(a, b);
  }
}

export function inputDigit(state: CalculatorState, digit: string): CalculatorState {
  if (!/^[0-9]$/.test(digit)) {
    return state;
  }

  if (state.error) {
    return {
      ...INITIAL_CALCULATOR_STATE,
      angleUnit: state.angleUnit,
      history: state.history,
      displayValue: digit,
    };
  }

  if (state.waitingForOperand) {
    return {
      ...state,
      displayValue: digit,
      waitingForOperand: false,
    };
  }

  const currentDigits = state.displayValue.replace('-', '').replace('.', '');
  if (currentDigits.length >= 10) {
    return state;
  }

  const nextValue =
    state.displayValue === '0'
      ? digit
      : state.displayValue === '-0'
        ? `-${digit}`
        : `${state.displayValue}${digit}`;

  return {
    ...state,
    displayValue: nextValue,
  };
}

export function inputDecimal(state: CalculatorState): CalculatorState {
  if (state.error) {
    return {
      ...INITIAL_CALCULATOR_STATE,
      angleUnit: state.angleUnit,
      history: state.history,
      displayValue: '0.',
    };
  }

  if (state.waitingForOperand) {
    return {
      ...state,
      displayValue: '0.',
      waitingForOperand: false,
    };
  }

  if (state.displayValue.includes('.')) {
    return state;
  }

  return {
    ...state,
    displayValue: `${state.displayValue}.`,
  };
}

export function inputConstant(state: CalculatorState, constant: 'pi' | 'e'): CalculatorState {
  const value = constant === 'pi' ? Math.PI : Math.E;
  return {
    ...state,
    error: false,
    displayValue: formatCalculatorNumber(value),
    waitingForOperand: false,
  };
}

export function inputOperator(state: CalculatorState, nextOp: BinaryOperator): CalculatorState {
  if (state.error) {
    return state;
  }

  const inputValue = Number.parseFloat(state.displayValue);
  const symbol = getOperatorSymbol(nextOp);

  if (state.previousValue === null) {
    return {
      ...state,
      previousValue: inputValue,
      pendingOperator: nextOp,
      waitingForOperand: true,
      lastOperator: null,
      lastOperand: null,
      expressionPreview: `${formatDisplayWithSeparators(formatCalculatorNumber(inputValue))} ${symbol}`,
    };
  }

  if (state.pendingOperator && !state.waitingForOperand) {
    const result = computeBinary(state.previousValue, inputValue, state.pendingOperator);
    if (!Number.isFinite(result)) {
      return {
        ...INITIAL_CALCULATOR_STATE,
        angleUnit: state.angleUnit,
        history: state.history,
        displayValue: 'Error',
        error: true,
        expressionPreview: `${formatDisplayWithSeparators(formatCalculatorNumber(state.previousValue))} ${getOperatorSymbol(state.pendingOperator)} ${formatDisplayWithSeparators(formatCalculatorNumber(inputValue))}`,
      };
    }
    const formatted = formatCalculatorNumber(result);
    return {
      ...state,
      displayValue: formatted,
      previousValue: result,
      pendingOperator: nextOp,
      waitingForOperand: true,
      expressionPreview: `${formatDisplayWithSeparators(formatted)} ${symbol}`,
    };
  }

  return {
    ...state,
    pendingOperator: nextOp,
    waitingForOperand: true,
    expressionPreview: `${formatDisplayWithSeparators(formatCalculatorNumber(state.previousValue))} ${symbol}`,
  };
}

export function evaluateEquals(state: CalculatorState): CalculatorState {
  if (state.error) {
    return state;
  }

  const currentValue = Number.parseFloat(state.displayValue);

  if (state.pendingOperator !== null && state.previousValue !== null) {
    const result = computeBinary(state.previousValue, currentValue, state.pendingOperator);
    const expr = `${formatDisplayWithSeparators(formatCalculatorNumber(state.previousValue))} ${getOperatorSymbol(state.pendingOperator)} ${formatDisplayWithSeparators(formatCalculatorNumber(currentValue))}`;

    if (!Number.isFinite(result)) {
      return {
        ...INITIAL_CALCULATOR_STATE,
        angleUnit: state.angleUnit,
        history: state.history,
        displayValue: 'Error',
        error: true,
        expressionPreview: expr,
      };
    }

    const formatted = formatCalculatorNumber(result);
    const entry: HistoryEntry = {
      id: `${Date.now()}-${state.history.length}`,
      expression: expr,
      result: formatDisplayWithSeparators(formatted),
    };

    return {
      ...state,
      displayValue: formatted,
      previousValue: null,
      pendingOperator: null,
      waitingForOperand: true,
      lastOperator: state.pendingOperator,
      lastOperand: currentValue,
      expressionPreview: `${expr} =`,
      history: [entry, ...state.history].slice(0, 50),
    };
  }

  // Repeat last operation when pressing '=' consecutively
  if (state.lastOperator !== null && state.lastOperand !== null) {
    const result = computeBinary(currentValue, state.lastOperand, state.lastOperator);
    const expr = `${formatDisplayWithSeparators(formatCalculatorNumber(currentValue))} ${getOperatorSymbol(state.lastOperator)} ${formatDisplayWithSeparators(formatCalculatorNumber(state.lastOperand))}`;

    if (!Number.isFinite(result)) {
      return {
        ...INITIAL_CALCULATOR_STATE,
        angleUnit: state.angleUnit,
        history: state.history,
        displayValue: 'Error',
        error: true,
        expressionPreview: expr,
      };
    }

    const formatted = formatCalculatorNumber(result);
    const entry: HistoryEntry = {
      id: `${Date.now()}-${state.history.length}`,
      expression: expr,
      result: formatDisplayWithSeparators(formatted),
    };

    return {
      ...state,
      displayValue: formatted,
      waitingForOperand: true,
      expressionPreview: `${expr} =`,
      history: [entry, ...state.history].slice(0, 50),
    };
  }

  return state;
}

export function applyUnary(state: CalculatorState, op: UnaryOperator): CalculatorState {
  if (state.error) {
    return state;
  }

  const current = Number.parseFloat(state.displayValue);
  let nextValue = current;
  let label = '';

  const toRadians = (val: number) => (state.angleUnit === 'DEG' ? (val * Math.PI) / 180 : val);

  switch (op) {
    case 'negate':
      nextValue = -current;
      break;
    case '%':
      if (state.previousValue !== null && (state.pendingOperator === '+' || state.pendingOperator === '-')) {
        nextValue = (state.previousValue * current) / 100;
      } else {
        nextValue = current / 100;
      }
      break;
    case 'sqrt':
      nextValue = current < 0 ? Number.NaN : Math.sqrt(current);
      label = `√(${formatDisplayWithSeparators(state.displayValue)})`;
      break;
    case 'sq':
      nextValue = current * current;
      label = `(${formatDisplayWithSeparators(state.displayValue)})²`;
      break;
    case 'inv':
      nextValue = current === 0 ? Number.NaN : 1 / current;
      label = `1/(${formatDisplayWithSeparators(state.displayValue)})`;
      break;
    case 'sin':
      nextValue = Math.sin(toRadians(current));
      label = `sin(${formatDisplayWithSeparators(state.displayValue)})`;
      break;
    case 'cos':
      nextValue = Math.cos(toRadians(current));
      label = `cos(${formatDisplayWithSeparators(state.displayValue)})`;
      break;
    case 'tan': {
      const rad = toRadians(current);
      // Avoid near-infinite tan(90 deg) artifact
      if (state.angleUnit === 'DEG' && Math.abs(current % 180) === 90) {
        nextValue = Number.NaN;
      } else {
        nextValue = Math.tan(rad);
      }
      label = `tan(${formatDisplayWithSeparators(state.displayValue)})`;
      break;
    }
    case 'ln':
      nextValue = current <= 0 ? Number.NaN : Math.log(current);
      label = `ln(${formatDisplayWithSeparators(state.displayValue)})`;
      break;
    case 'log':
      nextValue = current <= 0 ? Number.NaN : Math.log10(current);
      label = `log(${formatDisplayWithSeparators(state.displayValue)})`;
      break;
  }

  if (!Number.isFinite(nextValue)) {
    return {
      ...INITIAL_CALCULATOR_STATE,
      angleUnit: state.angleUnit,
      history: state.history,
      displayValue: 'Error',
      error: true,
      expressionPreview: label || state.expressionPreview,
    };
  }

  // Clamp trig rounding errors near zero (e.g. cos(90deg) = 6.12e-17)
  if (Math.abs(nextValue) < 1e-12) {
    nextValue = 0;
  }

  const formatted = formatCalculatorNumber(nextValue);
  const nextHistory = label
    ? [
        {
          id: `${Date.now()}-${state.history.length}-u`,
          expression: label,
          result: formatDisplayWithSeparators(formatted),
        },
        ...state.history,
      ].slice(0, 50)
    : state.history;

  return {
    ...state,
    displayValue: formatted,
    expressionPreview: label || state.expressionPreview,
    waitingForOperand: op !== 'negate',
    history: nextHistory,
  };
}

export function backspace(state: CalculatorState): CalculatorState {
  if (state.error) {
    return {
      ...INITIAL_CALCULATOR_STATE,
      angleUnit: state.angleUnit,
      history: state.history,
    };
  }

  if (state.waitingForOperand) {
    return state;
  }

  if (state.displayValue.length <= 1 || (state.displayValue.length === 2 && state.displayValue.startsWith('-'))) {
    return {
      ...state,
      displayValue: '0',
    };
  }

  return {
    ...state,
    displayValue: state.displayValue.slice(0, -1),
  };
}

export function clearCalculator(state: CalculatorState, mode: 'AC' | 'C' = 'AC'): CalculatorState {
  if (mode === 'C' && !state.error && state.displayValue !== '0') {
    return {
      ...state,
      displayValue: '0',
    };
  }
  return {
    ...INITIAL_CALCULATOR_STATE,
    angleUnit: state.angleUnit,
    history: state.history,
  };
}

export function clearHistory(state: CalculatorState): CalculatorState {
  return {
    ...state,
    history: [],
  };
}

export function toggleAngleUnit(state: CalculatorState): CalculatorState {
  return {
    ...state,
    angleUnit: state.angleUnit === 'DEG' ? 'RAD' : 'DEG',
  };
}
