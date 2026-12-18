import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DeviceModel } from '../data/devices';
import { DeviceBackVisual } from './DeviceBackVisual';

interface BackGallerySectionProps {
  devices: DeviceModel[];
  onInspectDevice: (device: DeviceModel) => void;
}

export const BackGallerySection: React.FC<BackGallerySectionProps> = ({
  devices,
  onInspectDevice,
}) => {
  return (
    <section id="hardware-archive" className="bg-white py-14 sm:py-20 border-b border-neutral-200/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-14 xl:px-6">
        <div className="max-w-2xl mb-9 sm:mb-12 sm:mx-auto sm:text-center desk:mx-0 desk:text-left">
          <p className="text-xs font-medium text-amber-600 mb-2">
            Rear Hardware Archive
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            Back Enclosure Reference
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-neutral-600">
            Every calculator in this portfolio is paired with its exact rear hardware elevation—from Alpine Green glass and titanium camera arrays to anodized aluminum unibodies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 desk:grid-cols-3 gap-6 sm:gap-8">
          {devices.map((device) => (
            <div
              key={device.id}
              className="group border border-neutral-200/90 rounded-2xl p-6 bg-white flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-neutral-500 mb-4">
                  <span className="font-mono tabular-nums">{device.indexNumber}</span>
                  <span>{device.colorFinish}</span>
                </div>

                <div className="h-60 flex items-center justify-center bg-white rounded-xl py-2">
                  <DeviceBackVisual
                    device={device}
                    wrapperClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                    className="max-h-56 w-auto object-contain"
                  />
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-neutral-900">
                  {device.name}
                </h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  {device.hardwareNotes}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between">
                <span className="text-xs text-neutral-500">{device.theme.osLabel}</span>
                <button
                  type="button"
                  onClick={() => onInspectDevice(device)}
                  className="text-xs font-semibold text-neutral-900 hover:text-amber-600 inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>Inspect Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
