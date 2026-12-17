export type DeviceCategory = 'smartphone' | 'tablet' | 'laptop';

export type DeviceFormFactor =
  | 'iphone-notch'
  | 'iphone-island'
  | 'galaxy-ultra'
  | 'pixel-visor'
  | 'ipad-pro'
  | 'macbook-pro';

export interface DeviceCalculatorTheme {
  chassisBg: string;
  chassisBorder: string;
  screenBg: string;
  displayText: string;
  expressionText: string;
  digitBg: string;
  digitHoverBg: string;
  digitText: string;
  utilityBg: string;
  utilityHoverBg: string;
  utilityText: string;
  operatorBg: string;
  operatorHoverBg: string;
  operatorText: string;
  operatorActiveBg: string;
  operatorActiveText: string;
  equalsBg: string;
  equalsHoverBg: string;
  equalsText: string;
  keyShape: 'circle' | 'rounded-pill' | 'soft-square' | 'mac-tile';
  osLabel: string;
}

export interface DeviceSpecItem {
  label: string;
  value: string;
}

export interface DeviceModel {
  id: string;
  indexNumber: string;
  name: string;
  brand: string;
  category: DeviceCategory;
  categoryLabel: string;
  colorFinish: string;
  finishHex: string;
  year: string;
  formFactor: DeviceFormFactor;
  backImage: string;
  backAspectRatio: '3/4' | '4/3';
  tagline: string;
  description: string;
  hardwareNotes: string;
  specs: DeviceSpecItem[];
  theme: DeviceCalculatorTheme;
}

export const DEVICES: DeviceModel[] = [
  {
    id: 'iphone-13',
    indexNumber: '01',
    name: 'iPhone 13',
    brand: 'Apple',
    category: 'smartphone',
    categoryLabel: 'Smartphone',
    colorFinish: 'Alpine Green',
    finishHex: '#3B5240',
    year: '2021',
    formFactor: 'iphone-notch',
    backImage: `${import.meta.env.BASE_URL}src/assets/images/device_back_iphone13_1797449519754.jpg`,
    backAspectRatio: '3/4',
    tagline: 'A clean, modern and responsive calculator app built with precision and simplicity.',
    description:
      'Faithful iOS circular keypad geometry paired with the signature Alpine Green glass back and diagonal dual-camera array.',
    hardwareNotes:
      'Aerospace-grade anodized aluminum rails enclosing a matte green Ceramic Shield rear housing with diagonally arranged 12MP Wide and Ultra Wide optics.',
    specs: [
      { label: 'Processor', value: 'A15 Bionic · 5nm' },
      { label: 'Display', value: '6.1" Super Retina XDR' },
      { label: 'Rear Camera', value: 'Diagonal Dual 12MP' },
      { label: 'Finish', value: 'Alpine Green Glass' },
      { label: 'UI Engine', value: 'iOS Classic Circular Grid' },
    ],
    theme: {
      chassisBg: '#27382B',
      chassisBorder: '#47614C',
      screenBg: '#000000',
      displayText: '#FFFFFF',
      expressionText: '#8E8E93',
      digitBg: '#333333',
      digitHoverBg: '#444444',
      digitText: '#FFFFFF',
      utilityBg: '#A5A5A5',
      utilityHoverBg: '#BEBEBE',
      utilityText: '#000000',
      operatorBg: '#FF9F0A',
      operatorHoverBg: '#FFB340',
      operatorText: '#FFFFFF',
      operatorActiveBg: '#FFFFFF',
      operatorActiveText: '#FF9F0A',
      equalsBg: '#FF9F0A',
      equalsHoverBg: '#FFB340',
      equalsText: '#FFFFFF',
      keyShape: 'circle',
      osLabel: 'iOS 17 Calculator',
    },
  },
  {
    id: 'iphone-16-pro',
    indexNumber: '02',
    name: 'iPhone 16 Pro',
    brand: 'Apple',
    category: 'smartphone',
    categoryLabel: 'Smartphone',
    colorFinish: 'Desert Titanium',
    finishHex: '#C5B097',
    year: '2024',
    formFactor: 'iphone-island',
    backImage: `${import.meta.env.BASE_URL}src/assets/images/device_back_iphone16pro_1797449519877.jpg`,
    backAspectRatio: '3/4',
    tagline: 'Precision Grade 5 titanium engineering with iOS 18 scientific and history support.',
    description:
      'Updated Dynamic Island layout with live expression preview, inline backspace control, and Desert Titanium frosted rear glass.',
    hardwareNotes:
      'Micro-blasted Grade 5 titanium chassis with a triangular triple-lens Pro camera system, LiDAR depth scanner, and textured matte rear glass.',
    specs: [
      { label: 'Processor', value: 'A18 Pro · 3nm' },
      { label: 'Display', value: '6.3" LTPO ProMotion 120Hz' },
      { label: 'Rear Camera', value: '48MP Triple + LiDAR' },
      { label: 'Finish', value: 'Desert Titanium' },
      { label: 'UI Engine', value: 'iOS 18 Scientific & Tape' },
    ],
    theme: {
      chassisBg: '#8B7963',
      chassisBorder: '#C5B097',
      screenBg: '#09090B',
      displayText: '#FAFAFA',
      expressionText: '#A1A1AA',
      digitBg: '#27272A',
      digitHoverBg: '#3F3F46',
      digitText: '#FAFAFA',
      utilityBg: '#52525B',
      utilityHoverBg: '#71717A',
      utilityText: '#FAFAFA',
      operatorBg: '#F59E0B',
      operatorHoverBg: '#FBBF24',
      operatorText: '#FFFFFF',
      operatorActiveBg: '#FFFFFF',
      operatorActiveText: '#D97706',
      equalsBg: '#F59E0B',
      equalsHoverBg: '#FBBF24',
      equalsText: '#FFFFFF',
      keyShape: 'circle',
      osLabel: 'iOS 18 Pro Calculator',
    },
  },
  {
    id: 'galaxy-s24-ultra',
    indexNumber: '03',
    name: 'Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'smartphone',
    categoryLabel: 'Smartphone',
    colorFinish: 'Titanium Gray',
    finishHex: '#8C8984',
    year: '2024',
    formFactor: 'galaxy-ultra',
    backImage: `${import.meta.env.BASE_URL}src/assets/images/device_back_s24ultra_1797449519805.jpg`,
    backAspectRatio: '3/4',
    tagline: 'Architectural flat-edge One UI calculator with crisp green accent and live expression.',
    description:
      'Sharp rectangular silhouette mirroring One UI ergonomics, instant expression readout, and a five-ring vertical titanium camera back.',
    hardwareNotes:
      'Satin-finished titanium armor frame with flat 90-degree corners, individual floating metal lens rings, and Gorilla Armor glass back.',
    specs: [
      { label: 'Processor', value: 'Snapdragon 8 Gen 3' },
      { label: 'Display', value: '6.8" QHD+ Dynamic AMOLED' },
      { label: 'Rear Camera', value: '200MP Quad Telephoto' },
      { label: 'Finish', value: 'Titanium Gray' },
      { label: 'UI Engine', value: 'One UI 6.1 Clean Grid' },
    ],
    theme: {
      chassisBg: '#4A4845',
      chassisBorder: '#8C8984',
      screenBg: '#F9FAFB',
      displayText: '#111827',
      expressionText: '#6B7280',
      digitBg: '#FFFFFF',
      digitHoverBg: '#F3F4F6',
      digitText: '#111827',
      utilityBg: '#E5E7EB',
      utilityHoverBg: '#D1D5DB',
      utilityText: '#111827',
      operatorBg: '#E5E7EB',
      operatorHoverBg: '#D1D5DB',
      operatorText: '#15803D',
      operatorActiveBg: '#16A34A',
      operatorActiveText: '#FFFFFF',
      equalsBg: '#16A34A',
      equalsHoverBg: '#15803D',
      equalsText: '#FFFFFF',
      keyShape: 'circle',
      osLabel: 'One UI Calculator',
    },
  },
  {
    id: 'pixel-9-pro',
    indexNumber: '04',
    name: 'Pixel 9 Pro',
    brand: 'Google',
    category: 'smartphone',
    categoryLabel: 'Smartphone',
    colorFinish: 'Porcelain',
    finishHex: '#EAE5DA',
    year: '2024',
    formFactor: 'pixel-visor',
    backImage: `${import.meta.env.BASE_URL}src/assets/images/device_back_pixel9pro_1797449517962.jpg`,
    backAspectRatio: '3/4',
    tagline: 'Material You tonal keypad geometry paired with the signature sculpted camera visor.',
    description:
      'Expressive Material 3 rounded geometry with high-legibility tonal buttons, paired with the Porcelain glass and aluminum camera bar.',
    hardwareNotes:
      'Silky matte Porcelain rear glass contrasted by a polished flat-rail aluminum frame and floating horizontal pill-shaped triple camera bar.',
    specs: [
      { label: 'Processor', value: 'Google Tensor G4' },
      { label: 'Display', value: '6.3" Super Actua LTPO' },
      { label: 'Rear Camera', value: '50MP Triple Visor Array' },
      { label: 'Finish', value: 'Porcelain Satin Glass' },
      { label: 'UI Engine', value: 'Material You Expressive' },
    ],
    theme: {
      chassisBg: '#C8C2B8',
      chassisBorder: '#EAE5DA',
      screenBg: '#F6F4EF',
      displayText: '#1C1B1F',
      expressionText: '#625B71',
      digitBg: '#FFFFFF',
      digitHoverBg: '#EAE6DF',
      digitText: '#1C1B1F',
      utilityBg: '#E6E0D4',
      utilityHoverBg: '#DAD2C3',
      utilityText: '#1C1B1F',
      operatorBg: '#D8E2DC',
      operatorHoverBg: '#C6D6CD',
      operatorText: '#0F5132',
      operatorActiveBg: '#1E293B',
      operatorActiveText: '#FFFFFF',
      equalsBg: '#1E293B',
      equalsHoverBg: '#0F172A',
      equalsText: '#FFFFFF',
      keyShape: 'rounded-pill',
      osLabel: 'Material You Calc',
    },
  },
  {
    id: 'ipad-pro-m4',
    indexNumber: '05',
    name: 'iPad Pro M4',
    brand: 'Apple',
    category: 'tablet',
    categoryLabel: 'Tablet',
    colorFinish: 'Space Black',
    finishHex: '#2A2B2E',
    year: '2024',
    formFactor: 'ipad-pro',
    backImage: `${import.meta.env.BASE_URL}src/assets/images/device_back_ipadpro_1797449518974.jpg`,
    backAspectRatio: '3/4',
    tagline: 'Ultra-thin 5.1mm anodized workstation calculator with integrated live calculation tape.',
    description:
      'Built for tablet ergonomics with a generous dark-mode keypad, instant scientific strip, and Space Black aluminum unibody back.',
    hardwareNotes:
      '100% recycled Space Black aluminum enclosure at 5.1mm profile featuring a precision-milled square camera housing and magnetic Smart Connector.',
    specs: [
      { label: 'Processor', value: 'Apple M4 · 10-Core' },
      { label: 'Display', value: '13" Tandem OLED' },
      { label: 'Rear Camera', value: '12MP Wide + LiDAR' },
      { label: 'Finish', value: 'Space Black Aluminum' },
      { label: 'UI Engine', value: 'iPadOS Dual-Pane Calc' },
    ],
    theme: {
      chassisBg: '#18181B',
      chassisBorder: '#3F3F46',
      screenBg: '#0A0A0C',
      displayText: '#FFFFFF',
      expressionText: '#A1A1AA',
      digitBg: '#26262A',
      digitHoverBg: '#36363C',
      digitText: '#FFFFFF',
      utilityBg: '#52525B',
      utilityHoverBg: '#6B6B76',
      utilityText: '#FFFFFF',
      operatorBg: '#F59E0B',
      operatorHoverBg: '#FBBF24',
      operatorText: '#FFFFFF',
      operatorActiveBg: '#FFFFFF',
      operatorActiveText: '#D97706',
      equalsBg: '#F59E0B',
      equalsHoverBg: '#FBBF24',
      equalsText: '#FFFFFF',
      keyShape: 'soft-square',
      osLabel: 'iPadOS 18 Calculator',
    },
  },
  {
    id: 'macbook-pro-16',
    indexNumber: '06',
    name: 'MacBook Pro 16"',
    brand: 'Apple',
    category: 'laptop',
    categoryLabel: 'Laptop',
    colorFinish: 'Space Black',
    finishHex: '#252629',
    year: '2024',
    formFactor: 'macbook-pro',
    backImage: `${import.meta.env.BASE_URL}src/assets/images/device_back_macbookpro_1797449521740.jpg`,
    backAspectRatio: '4/3',
    tagline: 'Desktop macOS Calculator window inside a precision Space Black aluminum shell.',
    description:
      'Authentic macOS window chrome with full keyboard binding, scientific mode expansion, and dark anodized aluminum lid photography.',
    hardwareNotes:
      'Unibody Space Black anodized aluminum display enclosure with an anti-fingerprint seal, precision hinge assembly, and thermal exhaust slot.',
    specs: [
      { label: 'Processor', value: 'Apple M4 Max' },
      { label: 'Display', value: '16.2" Liquid Retina XDR' },
      { label: 'Enclosure', value: 'Anodized Aluminum Unibody' },
      { label: 'Finish', value: 'Space Black' },
      { label: 'UI Engine', value: 'macOS Sequoia Window' },
    ],
    theme: {
      chassisBg: '#1C1D20',
      chassisBorder: '#3A3C42',
      screenBg: '#1E1E20',
      displayText: '#FFFFFF',
      expressionText: '#9CA3AF',
      digitBg: '#525255',
      digitHoverBg: '#636366',
      digitText: '#FFFFFF',
      utilityBg: '#3A3A3C',
      utilityHoverBg: '#48484A',
      utilityText: '#FFFFFF',
      operatorBg: '#FF9F0A',
      operatorHoverBg: '#FFB340',
      operatorText: '#FFFFFF',
      operatorActiveBg: '#FFFFFF',
      operatorActiveText: '#FF9F0A',
      equalsBg: '#FF9F0A',
      equalsHoverBg: '#FFB340',
      equalsText: '#FFFFFF',
      keyShape: 'mac-tile',
      osLabel: 'macOS Calculator',
    },
  },
];
