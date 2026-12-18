import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gem,
  Smartphone,
  Zap,
} from 'lucide-react';
import { DeviceModel } from '../data/devices';
import { DeviceBackVisual } from './DeviceBackVisual';
import { DeviceCalculatorFrame } from './DeviceCalculatorFrame';

export type StageViewMode = 'dual' | 'front' | 'back';

interface HeroShowcaseProps {
  devices: DeviceModel[];
  selectedDevice: DeviceModel;
  onSelectDevice: (device: DeviceModel) => void;
  onOpenProjectModal: (device: DeviceModel) => void;
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({
  devices,
  selectedDevice,
  onSelectDevice,
  onOpenProjectModal,
}) => {
  const [viewMode, setViewMode] = useState<StageViewMode>('dual');

  const currentIndex = devices.findIndex((d) => d.id === selectedDevice.id);

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + devices.length) % devices.length;
    onSelectDevice(devices[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % devices.length;
    onSelectDevice(devices[nextIdx]);
  };

  const scrollToGallery = () => {
    const el = document.getElementById('devices-gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isLaptop = selectedDevice.category === 'laptop';
  const isTablet = selectedDevice.category === 'tablet';

  return (
    <section
      id="featured-stage"
      className="bg-white pt-6 pb-10 sm:pt-3 sm:pb-8 desk:pt-4 desk:pb-10 tall-desk:min-h-[calc(100svh-56px)] tall-desk:flex tall-desk:flex-col tall-desk:pt-8 tall-desk:pb-8 border-b border-neutral-100 overflow-x-hidden"
    >
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-14 xl:px-6 tall-desk:flex-1 tall-desk:flex tall-desk:flex-col tall-desk:justify-between">
        {/* Two-column editorial split matching reference layout */}
        <div className="grid grid-cols-1 desk:grid-cols-12 gap-9 sm:gap-5 desk:gap-6 items-center tall-desk:my-auto">
          {/* Left Column: Typography, CTAs & 3-Column Feature Strip */}
          <div className="desk:col-span-5 flex flex-col justify-center sm:items-center sm:text-center desk:items-start desk:text-left">
            <div className="flex items-center sm:justify-center desk:justify-start gap-2 text-xs text-neutral-500 mb-3 sm:mb-2.5">
              <span>{selectedDevice.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedDevice.colorFinish}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{selectedDevice.year}</span>
            </div>

            <h1 className="font-display text-[2.1rem] sm:text-[clamp(2.2rem,3.4vw,3.15rem)] font-extrabold tracking-tight leading-[1.06] sm:leading-[1.04] text-neutral-900">
              <span className="block sm:whitespace-nowrap">{selectedDevice.name}</span>
              <span className="block text-amber-500">Calculator</span>
            </h1>

            <p className="mt-4 sm:mt-3.5 text-[15px] sm:text-base text-neutral-600 leading-relaxed max-w-md sm:mx-auto desk:mx-0">
              {selectedDevice.tagline}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-6 sm:mt-5 flex flex-wrap items-center sm:justify-center desk:justify-start gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={() => onOpenProjectModal(selectedDevice)}
                className="px-5 sm:px-6 py-2.5 rounded-full bg-neutral-900 text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                <span>View Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={scrollToGallery}
                className="px-5 sm:px-6 py-2.5 rounded-full bg-white text-neutral-900 border border-neutral-300 text-sm font-semibold inline-flex items-center gap-2 hover:bg-neutral-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                <span>Explore More</span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>

            {/* 3-Column Feature Strip matching reference */}
            <div className="mt-7 pt-5 border-t border-neutral-200/80 grid grid-cols-3 gap-2.5 sm:gap-4 w-full max-w-md sm:mx-auto desk:mx-0">
              <div className="flex flex-col items-center text-center gap-2 px-1 sm:px-0">
                <Smartphone className="w-4 h-4 text-neutral-700" strokeWidth={1.75} />
                <span className="text-[11px] sm:text-xs font-medium text-neutral-600 leading-snug">
                  Responsive Design
                </span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 border-x border-neutral-200/80 px-2">
                <Zap className="w-4 h-4 text-neutral-700" strokeWidth={1.75} />
                <span className="text-[11px] sm:text-xs font-medium text-neutral-600 leading-snug">
                  Fast &amp; Efficient
                </span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 px-1 sm:px-0">
                <Gem className="w-4 h-4 text-neutral-700" strokeWidth={1.75} />
                <span className="text-[11px] sm:text-xs font-medium text-neutral-600 leading-snug">
                  Built with Modern Tech
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Back Picture + Live Interactive Front Calculator */}
          <div className="desk:col-span-7 flex flex-col items-center">
            <div className="w-full min-h-[250px] sm:min-h-[440px] py-2 sm:py-0 flex items-center justify-center relative">
              {viewMode === 'dual' && (
                <div
                  data-testid="hero-dual-stage"
                  className={`relative flex items-center justify-center w-full ${
                    isLaptop
                      ? 'flex-row sm:flex-col desk:items-end pt-2 sm:pt-3'
                      : isTablet
                        ? 'flex-row items-center justify-center pt-1 sm:pt-0 desk:scale-[0.88] xl:scale-100 desk:origin-right'
                        : ''
                  }`}
                >
                  {/* Back Picture of the Device */}
                  <div
                    className={
                      isLaptop
                        ? 'relative -mr-14 sm:mr-0 w-[126px] sm:w-[270px] self-center desk:self-start sm:-mb-14 desk:ml-4 z-0 transition-transform duration-300'
                        : isTablet
                          ? 'relative -mr-14 sm:-mr-14 z-0 w-[132px] sm:w-[235px] flex items-center justify-center transition-transform duration-300'
                          : 'relative -mr-10 sm:-mr-12 z-0 w-[168px] sm:w-[242px] flex items-center justify-center overflow-visible transition-transform duration-300'
                    }
                  >
                    <DeviceBackVisual
                      device={selectedDevice}
                      wrapperClassName={
                        isLaptop
                          ? 'w-full'
                          : isTablet
                            ? 'w-full scale-[1.04] sm:scale-[1.08] origin-center'
                            : 'w-full scale-[1.08] sm:scale-[1.16] origin-center'
                      }
                      className={
                        isLaptop
                          ? 'w-full h-auto max-h-[235px]'
                          : 'w-full h-auto'
                      }
                    />
                  </div>

                  {/* Interactive Front Device Calculator */}
                  <div className={`relative z-10 shrink-0 ${isLaptop ? 'sm:w-full flex justify-center desk:justify-end' : ''}`}>
                    <DeviceCalculatorFrame
                      device={selectedDevice}
                      enableKeyboard={true}
                    />
                  </div>
                </div>
              )}

              {viewMode === 'front' && (
                <div data-testid="hero-front-stage" className="flex justify-center w-full">
                  <DeviceCalculatorFrame
                    device={selectedDevice}
                    enableKeyboard={true}
                  />
                </div>
              )}

              {viewMode === 'back' && (
                <div
                  data-testid="hero-back-stage"
                  className="flex flex-col items-center justify-center w-full max-w-[400px] py-2"
                >
                  <DeviceBackVisual
                    device={selectedDevice}
                    className="max-h-[400px] w-auto"
                  />
                  <p className="mt-3 text-xs text-neutral-500">
                    {selectedDevice.name} · {selectedDevice.colorFinish} Rear Enclosure
                  </p>
                </div>
              )}
            </div>

            {/* Clean Stage View Mode Toggle */}
            <div className="mt-5 sm:mt-3.5 inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-0.5 sm:gap-1 p-1 bg-neutral-100 rounded-lg border border-neutral-200/60 max-w-full">
              <button
                type="button"
                onClick={() => setViewMode('dual')}
                className={`px-2 sm:px-3.5 py-2 sm:py-1.5 text-[10px] sm:text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'dual'
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Front + Back View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('front')}
                className={`px-2 sm:px-3.5 py-2 sm:py-1.5 text-[10px] sm:text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'front'
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Calculator Only
              </button>
              <button
                type="button"
                onClick={() => setViewMode('back')}
                className={`px-2 sm:px-3.5 py-2 sm:py-1.5 text-[10px] sm:text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'back'
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Back Picture Only
              </button>
            </div>
          </div>
        </div>

        {/* Device Selector Bar placed cleanly below the stage & view-mode buttons */}
        <div className="mt-6 pt-5 sm:mt-5 sm:pt-4 border-t border-neutral-100 flex flex-col desk:flex-row sm:flex-wrap items-center justify-center desk:justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center desk:justify-start gap-2">
            {devices.map((device) => {
              const active = device.id === selectedDevice.id;
              return (
                <button
                  key={device.id}
                  type="button"
                  onClick={() => onSelectDevice(device)}
                  className={`px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    active
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
                  }`}
                >
                  {device.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-mono tabular-nums text-neutral-500 mr-1">
              {selectedDevice.indexNumber} / 0{devices.length}
            </span>
            <button
              type="button"
              aria-label="Previous device"
              onClick={handlePrev}
              className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next device"
              onClick={handleNext}
              className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
