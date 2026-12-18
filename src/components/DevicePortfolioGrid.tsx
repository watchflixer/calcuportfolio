import React, { useState } from 'react';
import { ArrowUpRight, Calculator } from 'lucide-react';
import { DeviceModel } from '../data/devices';
import { DeviceBackVisual } from './DeviceBackVisual';

type FilterType = 'all' | 'smartphone' | 'tablet-laptop';

interface DevicePortfolioGridProps {
  devices: DeviceModel[];
  selectedDeviceId: string;
  onUseDeviceCalculator: (device: DeviceModel) => void;
  onInspectDevice: (device: DeviceModel) => void;
}

export const DevicePortfolioGrid: React.FC<DevicePortfolioGridProps> = ({
  devices,
  selectedDeviceId,
  onUseDeviceCalculator,
  onInspectDevice,
}) => {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredDevices = devices.filter((device) => {
    if (filter === 'all') return true;
    if (filter === 'smartphone') return device.category === 'smartphone';
    return device.category === 'tablet' || device.category === 'laptop';
  });

  return (
    <section id="devices-gallery" className="bg-[#FAFAFA] py-14 sm:py-20 border-b border-neutral-200/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-14 xl:px-6">
        <div className="flex flex-col desk:flex-row desk:items-end justify-between gap-5 sm:gap-6 mb-9 sm:mb-12 sm:text-center desk:text-left">
          <div>
            <p className="text-xs font-medium text-amber-600 mb-2">
              Portfolio Collection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
              Calculators Across Devices
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-600 max-w-xl sm:mx-auto desk:mx-0">
              Select any hardware model to load its native-inspired interactive calculator and inspect its rear industrial design.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex items-center gap-1 p-1 bg-neutral-200/70 rounded-lg self-start sm:self-center desk:self-auto max-w-full overflow-x-auto">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'all'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              All Devices
            </button>
            <button
              type="button"
              onClick={() => setFilter('smartphone')}
              className={`px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'smartphone'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Smartphones
            </button>
            <button
              type="button"
              onClick={() => setFilter('tablet-laptop')}
              className={`px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'tablet-laptop'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Tablets &amp; Laptops
            </button>
          </div>
        </div>

        {/* 3-Column Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 desk:grid-cols-3 gap-7">
          {filteredDevices.map((device) => {
            const isSelected = device.id === selectedDeviceId;
            return (
              <article
                key={device.id}
                className={`bg-white rounded-2xl border transition-colors flex flex-col overflow-hidden ${
                  isSelected
                    ? 'border-neutral-900'
                    : 'border-neutral-200/90 hover:border-neutral-300'
                }`}
              >
                {/* Studio Visual Area: Back Photo + Front UI Mini Preview */}
                <div className="relative h-60 sm:h-64 bg-[#F5F5F7] px-3 sm:px-5 pt-5 sm:pt-6 pb-4 flex items-center justify-center overflow-hidden border-b border-neutral-100">
                  <div className="flex items-center justify-center gap-3 h-full scale-[0.88] sm:scale-100 desk:scale-[0.86] xl:scale-100 origin-center">
                    <DeviceBackVisual
                      device={device}
                      className={
                        device.category === 'laptop'
                          ? 'h-32 w-auto max-w-[145px] object-contain'
                          : 'h-48 w-auto max-w-[155px] object-contain'
                      }
                    />

                    {/* Form-Factor Accurate Front Calculator Preview */}
                    {device.category === 'laptop' ? (
                      <div aria-hidden="true" className="flex flex-col items-center shrink-0">
                        <div className="w-[146px] h-[96px] rounded-t-lg bg-[#0B0C0E] p-1 border border-neutral-700 shadow-md flex flex-col">
                          <div className="flex-1 rounded-sm bg-[#161C26] p-1.5 flex items-center justify-center">
                            <div className="w-[62px] bg-[#1F2024] rounded p-1 border border-white/10">
                              <div className="flex gap-0.5 mb-1">
                                <span className="w-1 h-1 rounded-full bg-[#FF5F56]" />
                                <span className="w-1 h-1 rounded-full bg-[#FFBD2E]" />
                                <span className="w-1 h-1 rounded-full bg-[#27C93F]" />
                              </div>
                              <div className="text-[8px] text-white text-right font-light tabular-nums mb-1">
                                48
                              </div>
                              <div className="grid grid-cols-4 gap-0.5">
                                {Array.from({ length: 12 }).map((_, idx) => (
                                  <span
                                    key={idx}
                                    className={`h-1.5 rounded-[1px] ${
                                      (idx + 1) % 4 === 0 ? 'bg-amber-500' : 'bg-neutral-600'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="w-[162px] h-2 rounded-b-md bg-neutral-700 border-t border-neutral-600" />
                      </div>
                    ) : device.category === 'tablet' ? (
                      <div
                        aria-hidden="true"
                        className="w-[138px] h-[106px] rounded-[12px] bg-[#0B0B0D] border-2 border-neutral-700 p-1.5 shadow-md grid grid-cols-12 gap-1 shrink-0"
                      >
                        <div className="col-span-5 bg-[#151519] rounded-l-md p-1 flex flex-col justify-between text-right">
                          <span className="text-[6px] text-neutral-400 font-mono">Tape</span>
                          <span className="text-[7px] text-white tabular-nums">12×4=48</span>
                        </div>
                        <div className="col-span-7 flex flex-col justify-between pl-1">
                          <div className="text-right text-[10px] text-white font-light tabular-nums">48</div>
                          <div className="grid grid-cols-4 gap-0.5">
                            {Array.from({ length: 16 }).map((_, idx) => (
                              <span
                                key={idx}
                                className={`h-2.5 rounded-[2px] ${
                                  (idx + 1) % 4 === 0 ? 'bg-amber-500' : 'bg-neutral-800'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className={`w-[86px] h-[168px] p-1.5 shadow-md flex flex-col justify-between shrink-0 ${
                          device.formFactor === 'galaxy-ultra'
                            ? 'rounded-[6px] bg-white border-2 border-neutral-500 text-neutral-900'
                            : device.formFactor === 'pixel-visor'
                              ? 'rounded-[18px] bg-[#F6F4EE] border-2 border-neutral-400 text-neutral-900'
                              : 'rounded-[18px] bg-black border-2 border-neutral-700 text-white'
                        }`}
                      >
                        <div
                          className={`text-right pt-2.5 pr-1 ${
                            device.formFactor === 'pixel-visor' ? 'bg-[#EBE6DC] rounded-b-lg pb-1.5 px-1' : ''
                          }`}
                        >
                          <div className="text-[8px] opacity-50 font-mono">12 × 4</div>
                          <div className="text-sm font-light tabular-nums">48</div>
                        </div>
                        <div className="grid grid-cols-4 gap-1 pb-1">
                          {Array.from({ length: 16 }).map((_, idx) => {
                            const isAccent = (idx + 1) % 4 === 0 || idx === 15;
                            return (
                              <span
                                key={idx}
                                className={`h-3.5 rounded-full ${
                                  isAccent
                                    ? device.id === 'galaxy-s24-ultra'
                                      ? 'bg-emerald-600'
                                      : device.id === 'pixel-9-pro'
                                        ? 'bg-neutral-900'
                                        : 'bg-amber-500'
                                    : device.id === 'galaxy-s24-ultra' || device.id === 'pixel-9-pro'
                                      ? 'bg-neutral-200'
                                      : 'bg-neutral-800'
                                }`}
                              />
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Copy & Actions */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
                      <span>{device.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span>{device.colorFinish}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{device.year}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-neutral-900">
                      {device.name} Calculator
                    </h3>

                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                      {device.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onUseDeviceCalculator(device)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-amber-500 text-white hover:bg-amber-600'
                          : 'bg-neutral-900 text-white hover:bg-neutral-800'
                      }`}
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>{isSelected ? 'Active on Stage' : 'Load Calculator'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onInspectDevice(device)}
                      className="text-xs font-semibold text-neutral-700 hover:text-neutral-900 inline-flex items-center gap-1 py-1.5 px-2 rounded-md hover:bg-neutral-100 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Back &amp; Specs</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
