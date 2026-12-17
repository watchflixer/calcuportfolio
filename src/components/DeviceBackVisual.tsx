import React, { useId, useState } from 'react';
import { DeviceModel } from '../data/devices';

interface DeviceBackVisualProps {
  device: DeviceModel;
  className?: string;
  wrapperClassName?: string;
  blendMultiply?: boolean;
}

const BackBrandLogo: React.FC<{ deviceId: string }> = ({ deviceId }) => {
  const uid = useId();

  if (deviceId === 'iphone-13' || deviceId === 'iphone-16-pro' || deviceId === 'macbook-pro-16') {
    const isGreen = deviceId === 'iphone-13';
    const isMacBook = deviceId === 'macbook-pro-16';
    const gradientId = `apple-logo-${deviceId}-${uid}`;

    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 170 205"
        className={`pointer-events-none select-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 ${
          isMacBook
            ? 'top-[47%] w-[10.5%] drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]'
            : 'top-[49.5%] w-[13.5%] drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)]'
        }`}
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            {isGreen ? (
              <>
                <stop offset="0%" stopColor="#DCE8DD" stopOpacity="0.52" />
                <stop offset="55%" stopColor="#A8BCA9" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#7E9481" stopOpacity="0.34" />
              </>
            ) : isMacBook ? (
              <>
                <stop offset="0%" stopColor="#464950" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#1B1C20" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#0E0F12" stopOpacity="0.9" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#FAF4EB" stopOpacity="0.72" />
                <stop offset="50%" stopColor="#CFC2B1" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#9E8F7D" stopOpacity="0.52" />
              </>
            )}
          </linearGradient>
        </defs>
        <path
          fill={`url(#${gradientId})`}
          d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.13-1.9-14.34-6.08-3.69-3.03-7.61-7.82-11.77-14.37-5.04-7.9-9.18-17.07-12.42-27.51-3.25-10.45-4.88-20.51-4.88-30.18 0-11.23 2.86-20.53 8.59-27.9 5.73-7.36 12.97-11.15 21.74-11.38 4.24 0 9.83 1.32 16.77 3.96 6.94 2.64 11.39 3.99 13.34 4.05 1.46 0 6.41-1.57 14.84-4.7 8.43-3.13 15.55-4.44 21.37-3.93 15.81 1.28 27.69 7.51 35.63 18.7-14.13 8.57-21.08 20.59-20.85 36.05.23 12.06 4.59 22.09 13.09 30.08 4.01 3.79 8.57 6.72 13.68 8.79-1.1 3.2-2.28 6.29-3.54 9.31l.04-.12zM119.22 31.01c0 9.4-3.44 18.17-10.31 26.29-8.29 9.69-18.32 15.29-29.21 14.41-.14-1.12-.22-2.31-.22-3.56 0-9.03 3.94-18.69 10.94-26.6 3.5-3.99 7.94-7.3 13.33-9.95 5.38-2.64 10.46-4.1 15.25-4.36.15 1.27.22 2.53.22 3.77z"
        />
      </svg>
    );
  }

  if (deviceId === 'galaxy-s24-ultra') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 40"
        className="pointer-events-none select-none absolute left-1/2 top-[80.5%] -translate-x-1/2 -translate-y-1/2 w-[21%] drop-shadow-[0_0.5px_0.5px_rgba(0,0,0,0.3)]"
      >
        <text
          x="120"
          y="27"
          textAnchor="middle"
          fill="#EAE7E0"
          fillOpacity="0.62"
          fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
          fontSize="24"
          fontWeight="700"
          letterSpacing="5.5"
        >
          SAMSUNG
        </text>
      </svg>
    );
  }

  if (deviceId === 'pixel-9-pro') {
    const pixelGradId = `pixel-g-chrome-${uid}`;
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="pointer-events-none select-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[10.5%] drop-shadow-[0_0.5px_0.5px_rgba(255,255,255,0.55)]"
      >
        <defs>
          <linearGradient id={pixelGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ABA396" stopOpacity="0.72" />
            <stop offset="50%" stopColor="#857E72" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#655F56" stopOpacity="0.72" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${pixelGradId})`}
          d="M43.61 20.08H42V20H24v8h11.3C33.65 32.66 29.22 36 24 36c-6.63 0-12-5.37-12-12s5.37-12 12-12c3.06 0 5.84 1.15 7.96 3.04l5.66-5.66C34.05 6.05 29.27 4 24 4 12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20c0-1.34-.14-2.65-.39-3.92z"
        />
      </svg>
    );
  }

  return null;
};

export const DeviceBackVisual: React.FC<DeviceBackVisualProps> = ({
  device,
  className = '',
  wrapperClassName = '',
  blendMultiply = true,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={`${device.name} ${device.colorFinish} back view illustration`}
        className={`flex flex-col items-center justify-center rounded-3xl border border-neutral-200 bg-neutral-100 p-6 text-center ${className}`}
      >
        <svg
          viewBox="0 0 120 220"
          className="w-24 h-44 text-neutral-400 mb-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <rect x="12" y="10" width="96" height="200" rx="18" />
          <rect x="22" y="22" width="38" height="38" rx="10" />
          <circle cx="33" cy="33" r="6" />
          <circle cx="49" cy="49" r="6" />
        </svg>
        <span className="text-xs font-medium text-neutral-600">{device.name}</span>
        <span className="text-xs text-neutral-400">{device.colorFinish} Back</span>
      </div>
    );
  }

  return (
    <div className={`relative inline-flex items-center justify-center max-w-full ${wrapperClassName}`}>
      <img
        src={device.backImage}
        alt={`${device.name} in ${device.colorFinish} — back hardware view`}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`block select-none object-contain brightness-[1.03] contrast-[1.04] ${blendMultiply ? 'mix-blend-multiply' : ''} ${className}`}
        draggable={false}
      />
      <BackBrandLogo deviceId={device.id} />
    </div>
  );
};
