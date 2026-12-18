import React, { useEffect } from 'react';
import { Keyboard, X } from 'lucide-react';
import { DeviceModel } from '../data/devices';
import { DeviceBackVisual } from './DeviceBackVisual';
import { DeviceCalculatorFrame } from './DeviceCalculatorFrame';

interface ProjectDetailModalProps {
  device: DeviceModel | null;
  onClose: () => void;
  onActivateInHero: (device: DeviceModel) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  device,
  onClose,
  onActivateInHero,
}) => {
  useEffect(() => {
    if (!device) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [device, onClose]);

  if (!device) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-device-title"
      className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-[1040px] rounded-2xl border border-neutral-200 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-mono tabular-nums text-neutral-400">
              {device.indexNumber}
            </span>
            <h2
              id="modal-device-title"
              className="font-display text-lg sm:text-xl font-bold text-neutral-900 truncate"
            >
              {device.name} Calculator
            </h2>
            <span className="hidden sm:inline text-xs text-neutral-500">
              · {device.colorFinish}
            </span>
          </div>

          <button
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-8 grid grid-cols-1 desk:grid-cols-12 gap-6 sm:gap-8 items-start max-h-[82vh] overflow-y-auto">
          {/* Left: Back Hardware Elevation + Live Calculator */}
          <div
            className={`desk:col-span-7 bg-[#FAFAFA] rounded-2xl border border-neutral-200/80 p-4 sm:p-6 flex items-center justify-center gap-5 sm:gap-6 overflow-hidden ${
              device.category === 'laptop' || device.category === 'tablet'
                ? 'flex-col'
                : 'flex-col sm:flex-row'
            }`}
          >
            <div className="flex flex-col items-center">
              <DeviceBackVisual
                device={device}
                className={
                  device.category === 'laptop'
                    ? 'max-h-[190px] w-auto object-contain'
                    : device.id === 'pixel-9-pro'
                      ? 'h-[300px] sm:h-auto sm:max-h-[320px] w-auto object-contain'
                      : device.id === 'iphone-16-pro'
                        ? 'h-[278px] sm:h-auto sm:max-h-[320px] w-auto object-contain'
                        : device.id === 'galaxy-s24-ultra'
                          ? 'h-[266px] sm:h-auto sm:max-h-[320px] w-auto object-contain'
                          : device.category === 'smartphone'
                            ? 'h-[265px] sm:h-auto sm:max-h-[320px] w-auto object-contain'
                            : 'max-h-[260px] sm:max-h-[320px] w-auto object-contain'
                }
              />
              <span className="mt-3 text-xs text-neutral-500">
                Rear Enclosure ({device.colorFinish})
              </span>
            </div>

            <div className="flex flex-col items-center">
              <div
                className={
                  device.category === 'laptop' || device.category === 'tablet'
                    ? 'scale-[0.82] sm:scale-100 origin-center -my-4 sm:my-0'
                    : 'scale-[0.61] sm:scale-100 origin-center -my-[74px] sm:my-0'
                }
              >
                <DeviceCalculatorFrame
                  device={device}
                  compact={true}
                  enableKeyboard={false}
                />
              </div>
              <span className="mt-3 text-xs text-neutral-500">
                Interactive {device.theme.osLabel}
              </span>
            </div>
          </div>

          {/* Right: Project Overview & Hardware Specs */}
          <div className="desk:col-span-5 flex flex-col justify-between h-full">
            <div>
              <p className="text-xs font-medium text-amber-600 mb-1.5">
                {device.brand} · {device.categoryLabel}
              </p>
              <h3 className="font-display text-2xl font-bold text-neutral-900">
                Hardware &amp; Interface Study
              </h3>
              <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                {device.hardwareNotes}
              </p>

              {/* Specifications Table */}
              <div className="mt-6 border-t border-neutral-200 pt-4">
                <h4 className="text-xs font-semibold text-neutral-900 mb-3">
                  Device Specifications
                </h4>
                <dl className="divide-y divide-neutral-100">
                  {device.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-2.5 flex items-center justify-between gap-4 text-xs"
                    >
                      <dt className="text-neutral-500">{spec.label}</dt>
                      <dd className="font-medium text-neutral-900 text-right tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Keyboard Controls Note */}
              <div className="mt-5 p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/70 flex items-start gap-3">
                <Keyboard className="w-4 h-4 text-neutral-600 mt-0.5 shrink-0" />
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Supports full desktop keyboard shortcuts on the main stage: digits <span className="font-mono text-neutral-900">0–9</span>, operators <span className="font-mono text-neutral-900">+ − × /</span>, <span className="font-mono text-neutral-900">Enter</span>, <span className="font-mono text-neutral-900">Backspace</span>, and <span className="font-mono text-neutral-900">Esc</span>.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-neutral-200 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onActivateInHero(device);
                  onClose();
                }}
                className="flex-1 px-5 py-2.5 rounded-full bg-neutral-900 text-white text-xs font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Open in Main Stage
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-neutral-300 text-neutral-700 text-xs font-semibold hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
