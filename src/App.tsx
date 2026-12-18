import React, { useState } from 'react';
import { DEVICES, DeviceModel } from './data/devices';
import { Navbar } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { DevicePortfolioGrid } from './components/DevicePortfolioGrid';
import { BackGallerySection } from './components/BackGallerySection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [selectedDevice, setSelectedDevice] = useState<DeviceModel>(DEVICES[0]);
  const [inspectedDevice, setInspectedDevice] = useState<DeviceModel | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  const handleLoadIntoStage = (device: DeviceModel) => {
    setSelectedDevice(device);
    const stage = document.getElementById('featured-stage');
    if (stage) {
      stage.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-white text-neutral-900 flex flex-col">
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main className="flex-1">
        <HeroShowcase
          devices={DEVICES}
          selectedDevice={selectedDevice}
          onSelectDevice={setSelectedDevice}
          onOpenProjectModal={(device) => setInspectedDevice(device)}
        />

        <DevicePortfolioGrid
          devices={DEVICES}
          selectedDeviceId={selectedDevice.id}
          onUseDeviceCalculator={handleLoadIntoStage}
          onInspectDevice={(device) => setInspectedDevice(device)}
        />

        <BackGallerySection
          devices={DEVICES}
          onInspectDevice={(device) => setInspectedDevice(device)}
        />

        {/* Minimal Plain Professional About & Architecture Section */}
        <section id="about-portfolio" className="bg-[#FAFAFA] py-14 sm:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-14 xl:px-6">
            <div className="grid grid-cols-1 desk:grid-cols-12 gap-8 sm:gap-10 items-start">
              <div className="desk:col-span-5 sm:text-center desk:text-left">
                <p className="text-xs font-medium text-amber-600 mb-2">
                  Design Philosophy
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-900">
                  Built for Precision &amp; Hardware Fidelity
                </h2>
              </div>

              <div className="desk:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white border border-neutral-200/80 rounded-xl p-5">
                  <h3 className="font-display text-sm font-bold text-neutral-900">
                    Deterministic Math
                  </h3>
                  <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                    Zero floating-point drift on decimal arithmetic, chained operations, scientific trigonometry, and graceful divide-by-zero recovery.
                  </p>
                </div>

                <div className="bg-white border border-neutral-200/80 rounded-xl p-5">
                  <h3 className="font-display text-sm font-bold text-neutral-900">
                    OS-Accurate Grids
                  </h3>
                  <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                    Each device mirrors its platform visual language—from iOS circular pads to Samsung One UI and Google Material You geometry.
                  </p>
                </div>

                <div className="bg-white border border-neutral-200/80 rounded-xl p-5">
                  <h3 className="font-display text-sm font-bold text-neutral-900">
                    Back &amp; Front Pairing
                  </h3>
                  <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                    Every interactive calculator is presented alongside a studio elevation of its rear enclosure, camera layout, and finish material.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-neutral-200/80 py-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-14 xl:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <span>CalcStudio · Multi-Device Calculator Portfolio</span>
          <div className="flex items-center gap-6">
            <a href="#featured-stage" className="hover:text-neutral-900 transition-colors">
              Featured
            </a>
            <a href="#devices-gallery" className="hover:text-neutral-900 transition-colors">
              Devices
            </a>
            <a href="#hardware-archive" className="hover:text-neutral-900 transition-colors">
              Back Views
            </a>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="hover:text-neutral-900 transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </footer>

      <ProjectDetailModal
        device={inspectedDevice}
        onClose={() => setInspectedDevice(null)}
        onActivateInHero={handleLoadIntoStage}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
