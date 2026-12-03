import React, { useState } from 'react';
import { Check, Copy, Download, Printer } from 'lucide-react';
import {
  LayerVisibility,
  PackagingArtworkData,
  VOLUME_PRESETS,
} from '../types/packaging';
import { downloadStandaloneHtml } from '../utils/exportArtwork';

interface PrintSpecsViewProps {
  data: PackagingArtworkData;
  layers: LayerVisibility;
  onPrint: () => void;
}

const COLOR_SWATCHES = [
  { name: 'Emerald Radial Center', hex: '#1D4327', role: 'Front & Lid Midtone', darkText: false },
  { name: 'Deep Forest Emerald', hex: '#14311C', role: 'Tuck Tongue & Primary Brand', darkText: false },
  { name: 'Shadow Canopy', hex: '#0E2314', role: 'Emerald Vignette Edge', darkText: false },
  { name: 'Warm Cream Parchment', hex: '#FCF8EE', role: 'Side & Back Panel Top', darkText: true },
  { name: 'Aged Linen Parchment', hex: '#F5EDE0', role: 'Side & Back Panel Base', darkText: true },
  { name: 'Burnished Gold', hex: '#D4AA5B', role: 'Kickers & Emerald Rules', darkText: true },
  { name: 'Antique Brass Rule', hex: '#B5893E', role: 'Parchment Borders & Rules', darkText: false },
  { name: 'Die-Cut Magenta', hex: '#D92B6B', role: 'Outer Cut Perimeter (1.4 px)', darkText: false },
  { name: 'Crease Cyan', hex: '#008B9A', role: 'Dashed Fold Lines (5 4)', darkText: false },
];

export const PrintSpecsView: React.FC<PrintSpecsViewProps> = ({
  data,
  layers,
  onPrint,
}) => {
  const preset = VOLUME_PRESETS[data.volumeId];
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  const panelRows = [
    {
      panel: 'Glue Flap (Left Seam)',
      physical: `${preset.glueFlapCm.toFixed(1)} × ${preset.heightCm.toFixed(1)} cm`,
      canvas: '70 × 570 px',
      coords: 'x: 36–106, y: 336–906',
      finish: 'Unprinted / Adhesive Safe',
    },
    {
      panel: 'Left Side Panel',
      physical: `${preset.depthCm.toFixed(1)} × ${preset.heightCm.toFixed(1)} cm`,
      canvas: '230 × 570 px',
      coords: 'x: 106–336, y: 336–906',
      finish: 'Parchment · Matte Coating',
    },
    {
      panel: 'Front Display Panel',
      physical: `${preset.widthCm.toFixed(1)} × ${preset.heightCm.toFixed(1)} cm`,
      canvas: '230 × 570 px',
      coords: 'x: 336–566, y: 336–906',
      finish: 'Emerald · Gold Foil Accent',
    },
    {
      panel: 'Right Side Panel',
      physical: `${preset.depthCm.toFixed(1)} × ${preset.heightCm.toFixed(1)} cm`,
      canvas: '230 × 570 px',
      coords: 'x: 566–796, y: 336–906',
      finish: 'Parchment · Matte Coating',
    },
    {
      panel: 'Back Panel',
      physical: `${preset.widthCm.toFixed(1)} × ${preset.heightCm.toFixed(1)} cm`,
      canvas: '230 × 570 px',
      coords: 'x: 796–1026, y: 336–906',
      finish: 'Parchment · Matte Coating',
    },
    {
      panel: 'Top Lid + Tuck Tongue',
      physical: `${preset.widthCm.toFixed(1)} × ${(preset.depthCm + preset.glueFlapCm).toFixed(1)} cm`,
      canvas: '230 × 300 px',
      coords: 'x: 796–1026, y: 36–336',
      finish: 'Emerald · Centered Crest',
    },
    {
      panel: 'Bottom Lid + Tuck Tongue',
      physical: `${preset.widthCm.toFixed(1)} × ${(preset.depthCm + preset.glueFlapCm).toFixed(1)} cm`,
      canvas: '230 × 300 px',
      coords: 'x: 336–566, y: 906–1206',
      finish: 'Emerald · Origin Address',
    },
    {
      panel: 'Dust Flaps (×4)',
      physical: `${preset.depthCm.toFixed(1)} × 3.2 cm`,
      canvas: '230 × 160 px',
      coords: 'x: 106–336 & 566–796',
      finish: 'Solid Cream (#F4ECDA)',
    },
  ];

  return (
    <div className="flex-1 bg-[#F6F4EE] py-10 px-6 md:px-10 overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#183A21]/14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6526] mb-2">
              Production Handoff · {preset.label}
            </p>
            <h1 className="font-display text-4xl font-semibold text-[#183A21] leading-tight text-balance">
              {data.brandName} — {data.productTitleLine1} {data.productTitleLine2} Print
              Specifications
            </h1>
            <p className="text-sm text-[#2E4733] mt-2 max-w-2xl leading-relaxed">
              Reverse-tuck folding carton dieline calibrated for a {preset.id} glass
              apothecary bottle ({preset.bottleDimsCm}) with a 3 mm internal clearance
              allowance.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => downloadStandaloneHtml(data, layers)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md border border-[#183A21]/25 text-[#183A21] bg-white hover:bg-[#FAF8F2] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Download HTML Sheet
            </button>
            <button
              type="button"
              onClick={onPrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md bg-[#14311C] text-[#F7EFDC] hover:bg-[#1D4327] transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Press Sheet
            </button>
          </div>
        </div>

        {/* Key Structural Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-8 border-b border-[#183A21]/14">
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-[#8A6526] font-semibold">
              Finished Carton
            </p>
            <p className="font-mono-tech text-lg font-semibold text-[#183A21] mt-1">
              {preset.boxDimsCm}
            </p>
            <p className="text-xs text-[#2E4733]/75 mt-0.5">W × D × H outer box</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-[#8A6526] font-semibold">
              Flat Sheet Size
            </p>
            <p className="font-mono-tech text-lg font-semibold text-[#183A21] mt-1">
              1062 × 1242 px
            </p>
            <p className="text-xs text-[#2E4733]/75 mt-0.5">50 px = 1.0 cm scale</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-[#8A6526] font-semibold">
              Recommended Stock
            </p>
            <p className="text-lg font-semibold text-[#183A21] mt-1">
              350 GSM SBS
            </p>
            <p className="text-xs text-[#2E4733]/75 mt-0.5">Virgin ivory paperboard</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-[#8A6526] font-semibold">
              Carton Style
            </p>
            <p className="text-lg font-semibold text-[#183A21] mt-1">
              Reverse Tuck End
            </p>
            <p className="text-xs text-[#2E4733]/75 mt-0.5">
              {preset.glueFlapCm} cm tapered glue seam
            </p>
          </div>
        </div>

        {/* Panel Coordinates & Dimensions Table */}
        <section>
          <h2 className="font-display text-2xl font-semibold text-[#183A21] mb-4">
            Panel Geometry &amp; Dieline Coordinates
          </h2>
          <div className="bg-white border border-[#183A21]/12 rounded-md overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#183A21]/12 bg-[#FAF8F2] text-xs font-semibold uppercase tracking-[0.1em] text-[#8A6526]">
                  <th className="py-3 px-4">Panel / Flap</th>
                  <th className="py-3 px-4">Physical Size</th>
                  <th className="py-3 px-4">Artwork Canvas</th>
                  <th className="py-3 px-4">SVG Coordinates</th>
                  <th className="py-3 px-4">Surface &amp; Finish</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#183A21]/10 text-sm text-[#183A21]">
                {panelRows.map((row) => (
                  <tr key={row.panel} className="hover:bg-[#FAF8F2]/70 transition-colors">
                    <td className="py-3 px-4 font-medium">{row.panel}</td>
                    <td className="py-3 px-4 font-mono-tech text-xs">{row.physical}</td>
                    <td className="py-3 px-4 font-mono-tech text-xs">{row.canvas}</td>
                    <td className="py-3 px-4 font-mono-tech text-xs text-[#2E4733]">
                      {row.coords}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#2E4733]">{row.finish}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Brand & Press Color Palette */}
        <section>
          <h2 className="font-display text-2xl font-semibold text-[#183A21] mb-4">
            Ink &amp; Dieline Color Specification
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {COLOR_SWATCHES.map((swatch) => {
              const copied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  className="text-left bg-white border border-[#183A21]/12 rounded-md p-3.5 hover:border-[#183A21]/35 transition-colors flex items-center gap-3.5"
                >
                  <span
                    style={{ backgroundColor: swatch.hex }}
                    className="w-11 h-11 rounded shrink-0 border border-[#183A21]/15"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#183A21] truncate">
                      {swatch.name}
                    </p>
                    <p className="text-xs text-[#2E4733]/75 truncate">{swatch.role}</p>
                    <p className="font-mono-tech text-xs text-[#8A6526] mt-1 inline-flex items-center gap-1.5">
                      {swatch.hex}
                      {copied ? (
                        <Check className="w-3 h-3 text-[#14311C]" />
                      ) : (
                        <Copy className="w-3 h-3 opacity-60" />
                      )}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
