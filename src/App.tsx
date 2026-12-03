import { useEffect, useRef, useState } from 'react';
import { Download, Printer, ZoomIn, ZoomOut } from 'lucide-react';
import {
  BottleVolumeId,
  DEFAULT_ARTWORK_DATA,
  DEFAULT_LAYERS,
  LayerVisibility,
  PackagingArtworkData,
  PanelId,
  StudioView,
  VOLUME_PRESETS,
} from './types/packaging';
import { DielineSheet } from './components/DielineSheet';
import { InspectorSidebar } from './components/InspectorSidebar';
import { Box3DPreview } from './components/Box3DPreview';
import { PrintSpecsView } from './components/PrintSpecsView';
import { downloadStandaloneHtml } from './utils/exportArtwork';

export default function App() {
  const [activeView, setActiveView] = useState<StudioView>('dieline');
  const [artworkData, setArtworkData] =
    useState<PackagingArtworkData>(DEFAULT_ARTWORK_DATA);
  const [layers, setLayers] = useState<LayerVisibility>(DEFAULT_LAYERS);
  const [selectedPanel, setSelectedPanel] = useState<PanelId>('front');
  const [zoomMode, setZoomMode] = useState<'fit' | number>('fit');
  const [fitScale, setFitScale] = useState<number>(0.68);
  const [showExportMenu, setShowExportMenu] = useState<boolean>(false);

  const canvasViewportRef = useRef<HTMLDivElement | null>(null);
  const exportMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        exportMenuRef.current &&
        !exportMenuRef.current.contains(event.target as Node)
      ) {
        setShowExportMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const updateFitScale = () => {
      if (!canvasViewportRef.current) return;
      const rect = canvasViewportRef.current.getBoundingClientRect();
      const availW = Math.max(320, rect.width - 64);
      const availH = Math.max(400, rect.height - 88);
      const next = Math.min(availW / 1062, availH / 1242, 0.92);
      setFitScale(Math.max(0.32, Number(next.toFixed(3))));
    };

    updateFitScale();
    window.addEventListener('resize', updateFitScale);
    return () => window.removeEventListener('resize', updateFitScale);
  }, [activeView]);

  const effectiveScale = zoomMode === 'fit' ? fitScale : zoomMode;

  const handleSelectVolume = (volumeId: BottleVolumeId) => {
    const preset = VOLUME_PRESETS[volumeId];
    setArtworkData((prev) => ({
      ...prev,
      volumeId,
      netQtyLabel: preset.netQtyLabel,
      netQtyDetail: preset.netQtyDetail,
    }));
  };

  const handleToggleLayer = (key: keyof LayerVisibility) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleResetDefaults = () => {
    setArtworkData(DEFAULT_ARTWORK_DATA);
    setLayers(DEFAULT_LAYERS);
  };

  const handlePrint = () => {
    setShowExportMenu(false);
    if (activeView !== 'dieline') {
      setActiveView('dieline');
      setTimeout(() => window.print(), 120);
    } else {
      window.print();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EE] text-[#183A21]">
      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="no-print h-16 bg-[#FAF8F2] border-b border-[#183A21]/12 px-6 flex items-center justify-between gap-8 shrink-0 z-40">
        {/* Zone 1: Single-element Wordmark */}
        <button
          type="button"
          onClick={() => setActiveView('dieline')}
          className="font-display text-2xl font-bold tracking-tight text-[#183A21] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Dahimbe Farm
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="flex items-center gap-6 md:gap-8 text-sm font-medium">
          <button
            type="button"
            onClick={() => setActiveView('dieline')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeView === 'dieline'
                ? 'border-[#14311C] text-[#183A21]'
                : 'border-transparent text-[#183A21]/65 hover:text-[#183A21]'
            }`}
          >
            Dieline Sheet
          </button>
          <button
            type="button"
            onClick={() => setActiveView('3d-preview')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeView === '3d-preview'
                ? 'border-[#14311C] text-[#183A21]'
                : 'border-transparent text-[#183A21]/65 hover:text-[#183A21]'
            }`}
          >
            3D Box Preview
          </button>
          <button
            type="button"
            onClick={() => setActiveView('specs')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeView === 'specs'
                ? 'border-[#14311C] text-[#183A21]'
                : 'border-transparent text-[#183A21]/65 hover:text-[#183A21]'
            }`}
          >
            Print Specs
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div ref={exportMenuRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setShowExportMenu((v) => !v)}
            className="px-4 py-2 text-xs font-semibold tracking-wide bg-[#14311C] text-[#F7EFDC] rounded-md hover:bg-[#1D4327] transition-colors whitespace-nowrap shrink-0"
          >
            Export Sheet
          </button>

          {showExportMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-[#183A21]/15 rounded-md shadow-lg py-1.5 z-50">
              <button
                type="button"
                onClick={handlePrint}
                className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#183A21] hover:bg-[#FAF8F2] flex items-center gap-2.5"
              >
                <Printer className="w-3.5 h-3.5 text-[#8A6526]" />
                Print Press Sheet (PDF)
              </button>
              <button
                type="button"
                onClick={() => {
                  downloadStandaloneHtml(artworkData, layers);
                  setShowExportMenu(false);
                }}
                className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#183A21] hover:bg-[#FAF8F2] flex items-center gap-2.5"
              >
                <Download className="w-3.5 h-3.5 text-[#8A6526]" />
                Download Artwork HTML
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Workspace */}
      {activeView === 'dieline' && (
        <main className="flex-1 flex flex-col lg:flex-row min-h-0">
          {/* Left / Center Drafting Canvas */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Compact Canvas Zoom & Metadata Bar */}
            <div className="no-print bg-[#FAF8F2]/80 border-b border-[#183A21]/10 px-6 py-2.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#2E4733]">
                <span className="font-semibold text-[#183A21]">
                  {artworkData.productTitleLine1} {artworkData.productTitleLine2}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tech">
                  {VOLUME_PRESETS[artworkData.volumeId].boxDimsCm}
                </span>
                <span aria-hidden="true">·</span>
                <span className="hidden sm:inline">
                  Click any carton panel to inspect or edit copy
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setZoomMode(Math.max(0.4, Number((effectiveScale - 0.1).toFixed(2))))
                  }
                  aria-label="Zoom out"
                  className="p-1.5 rounded text-[#183A21]/75 hover:text-[#183A21] hover:bg-[#183A21]/8 transition-colors"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomMode('fit')}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    zoomMode === 'fit'
                      ? 'bg-[#14311C] text-[#F7EFDC]'
                      : 'text-[#183A21]/75 hover:bg-[#183A21]/8'
                  }`}
                >
                  Fit
                </button>
                <button
                  type="button"
                  onClick={() => setZoomMode(0.75)}
                  className={`px-2.5 py-1 text-xs font-mono-tech rounded transition-colors whitespace-nowrap ${
                    zoomMode === 0.75
                      ? 'bg-[#14311C] text-[#F7EFDC]'
                      : 'text-[#183A21]/75 hover:bg-[#183A21]/8'
                  }`}
                >
                  75%
                </button>
                <button
                  type="button"
                  onClick={() => setZoomMode(1)}
                  className={`px-2.5 py-1 text-xs font-mono-tech rounded transition-colors whitespace-nowrap ${
                    zoomMode === 1
                      ? 'bg-[#14311C] text-[#F7EFDC]'
                      : 'text-[#183A21]/75 hover:bg-[#183A21]/8'
                  }`}
                >
                  100%
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setZoomMode(Math.min(1.4, Number((effectiveScale + 0.1).toFixed(2))))
                  }
                  aria-label="Zoom in"
                  className="p-1.5 rounded text-[#183A21]/75 hover:text-[#183A21] hover:bg-[#183A21]/8 transition-colors"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Scrollable Artboard Container */}
            <div
              ref={canvasViewportRef}
              className="flex-1 drafting-canvas overflow-auto p-6 md:p-10 flex items-start justify-center print:p-0 print:bg-white print:overflow-visible"
            >
              <DielineSheet
                data={artworkData}
                layers={layers}
                selectedPanel={selectedPanel}
                onSelectPanel={setSelectedPanel}
                scale={effectiveScale}
              />
            </div>
          </div>

          {/* Right-hand Studio Inspector */}
          <InspectorSidebar
            data={artworkData}
            onChangeData={setArtworkData}
            onSelectVolume={handleSelectVolume}
            onResetDefaults={handleResetDefaults}
            layers={layers}
            onToggleLayer={handleToggleLayer}
            selectedPanel={selectedPanel}
            onSelectPanel={setSelectedPanel}
          />
        </main>
      )}

      {activeView === '3d-preview' && <Box3DPreview data={artworkData} />}

      {activeView === 'specs' && (
        <PrintSpecsView
          data={artworkData}
          layers={layers}
          onPrint={handlePrint}
        />
      )}
    </div>
  );
}
