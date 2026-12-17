import React, { useEffect, useState } from 'react';
import { DeviceModel } from '../data/devices';
import {
  BinaryOperator,
  CalculatorState,
  INITIAL_CALCULATOR_STATE,
  UnaryOperator,
  applyUnary,
  backspace,
  clearCalculator,
  clearHistory,
  evaluateEquals,
  inputConstant,
  inputDecimal,
  inputDigit,
  inputOperator,
  toggleAngleUnit,
} from '../utils/calculatorEngine';
import { IPadCalculatorFrame } from './deviceFrames/IPadCalculatorFrame';
import { MacBookCalculatorFrame } from './deviceFrames/MacBookCalculatorFrame';
import { CalculatorHandlers, PhoneCalculatorFrame } from './deviceFrames/PhoneCalculatorFrame';

interface DeviceCalculatorFrameProps {
  device: DeviceModel;
  enableKeyboard?: boolean;
  compact?: boolean;
}

export const DeviceCalculatorFrame: React.FC<DeviceCalculatorFrameProps> = ({
  device,
  enableKeyboard = false,
  compact = false,
}) => {
  const [calc, setCalc] = useState<CalculatorState>(INITIAL_CALCULATOR_STATE);
  const [scientificOpen, setScientificOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  useEffect(() => {
    setCalc((prev) => ({
      ...INITIAL_CALCULATOR_STATE,
      history: prev.history,
    }));
    setHistoryOpen(false);
    setScientificOpen(false);
  }, [device.id]);

  useEffect(() => {
    if (!enableKeyboard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        setCalc((s) => inputDigit(s, e.key));
      } else if (e.key === '.') {
        e.preventDefault();
        setCalc((s) => inputDecimal(s));
      } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        e.preventDefault();
        setCalc((s) => inputOperator(s, e.key as BinaryOperator));
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        setCalc((s) => evaluateEquals(s));
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        setCalc((s) => backspace(s));
      } else if (e.key === 'Escape') {
        setCalc((s) => clearCalculator(s, 'AC'));
      } else if (e.key === '%') {
        e.preventDefault();
        setCalc((s) => applyUnary(s, '%'));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enableKeyboard]);

  const handlers: CalculatorHandlers = {
    calc,
    scientificOpen,
    historyOpen,
    onToggleScientific: () => setScientificOpen((v) => !v),
    onToggleHistory: () => setHistoryOpen((v) => !v),
    onClearHistory: () => setCalc((s) => clearHistory(s)),
    onDigit: (d: string) => setCalc((s) => inputDigit(s, d)),
    onDecimal: () => setCalc((s) => inputDecimal(s)),
    onOperator: (op: BinaryOperator) => setCalc((s) => inputOperator(s, op)),
    onUnary: (op: UnaryOperator) => setCalc((s) => applyUnary(s, op)),
    onConstant: (c: 'pi' | 'e') => setCalc((s) => inputConstant(s, c)),
    onToggleAngle: () => setCalc((s) => toggleAngleUnit(s)),
    onEquals: () => setCalc((s) => evaluateEquals(s)),
    onClear: () =>
      setCalc((s) => clearCalculator(s, s.displayValue !== '0' && !s.error ? 'C' : 'AC')),
    onBackspace: () => setCalc((s) => backspace(s)),
  };

  if (device.formFactor === 'macbook-pro') {
    return <MacBookCalculatorFrame device={device} handlers={handlers} compact={compact} />;
  }

  if (device.formFactor === 'ipad-pro') {
    return <IPadCalculatorFrame device={device} handlers={handlers} compact={compact} />;
  }

  return <PhoneCalculatorFrame device={device} handlers={handlers} compact={compact} />;
};
