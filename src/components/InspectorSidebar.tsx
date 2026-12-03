import React from 'react';
import { RotateCcw } from 'lucide-react';
import {
  BottleVolumeId,
  LayerVisibility,
  PackagingArtworkData,
  PANEL_METADATA,
  PanelId,
  VOLUME_PRESETS,
} from '../types/packaging';

interface InspectorSidebarProps {
  data: PackagingArtworkData;
  onChangeData: (next: PackagingArtworkData) => void;
  onSelectVolume: (vol: BottleVolumeId) => void;
  onResetDefaults: () => void;
  layers: LayerVisibility;
  onToggleLayer: (key: keyof LayerVisibility) => void;
  selectedPanel: PanelId;
  onSelectPanel: (panel: PanelId) => void;
}

const PANEL_OPTIONS: { id: PanelId; shortLabel: string }[] = [
  { id: 'front', shortLabel: 'Front' },
  { id: 'left', shortLabel: 'Left' },
  { id: 'right', shortLabel: 'Right' },
  { id: 'back', shortLabel: 'Back' },
  { id: 'top-lid', shortLabel: 'Top Lid' },
  { id: 'bottom-lid', shortLabel: 'Bottom' },
];

export const InspectorSidebar: React.FC<InspectorSidebarProps> = ({
  data,
  onChangeData,
  onSelectVolume,
  onResetDefaults,
  layers,
  onToggleLayer,
  selectedPanel,
  onSelectPanel,
}) => {
  const preset = VOLUME_PRESETS[data.volumeId];
  const panelInfo = PANEL_METADATA[selectedPanel];

  const updateField = (key: keyof PackagingArtworkData, value: string) => {
    onChangeData({ ...data, [key]: value });
  };

  return (
    <aside className="w-full lg:w-[340px] xl:w-[368px] shrink-0 bg-[#FAF8F2] border-t lg:border-t-0 lg:border-l border-[#183A21]/12 flex flex-col overflow-y-auto no-print">
      {/* Carton Variant Selector */}
      <section className="p-5 border-b border-[#183A21]/10">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6526]">
            Carton Size Variant
          </h2>
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#183A21]/70 hover:text-[#183A21] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3 h-3" />
            Reset 100 ml
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EFECE4] rounded-md">
          {(['50ml', '100ml', '200ml'] as BottleVolumeId[]).map((vid) => {
            const active = data.volumeId === vid;
            return (
              <button
                key={vid}
                type="button"
                onClick={() => onSelectVolume(vid)}
                className={`py-2 px-2 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#14311C] text-[#F7EFDC]'
                    : 'text-[#183A21]/75 hover:text-[#183A21]'
                }`}
              >
                {vid.replace('ml', ' ml')}
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-[#2E4733]">
          <span className="font-mono-tech">{preset.boxDimsCm}</span>
          <span className="text-[#2E4733]/70">Fits {preset.bottleDimsCm}</span>
        </div>
      </section>

      {/* Press Layers */}
      <section className="p-5 border-b border-[#183A21]/10">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6526] mb-3">
          Dieline &amp; Print Marks
        </h2>

        <div className="space-y-2.5">
          <label className="flex items-center justify-between cursor-pointer text-sm text-[#183A21]">
            <span className="flex items-center gap-2.5">
              <span className="w-4 h-0.5 bg-[#D92B6B] inline-block" />
              Cut Line Perimeter
            </span>
            <input
              type="checkbox"
              checked={layers.cutLines}
              onChange={() => onToggleLayer('cutLines')}
              className="w-4 h-4 accent-[#14311C] rounded cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer text-sm text-[#183A21]">
            <span className="flex items-center gap-2.5">
              <span className="w-4 h-0 border-t-[1.5px] border-dashed border-[#008B9A] inline-block" />
              Crease / Fold Lines
            </span>
            <input
              type="checkbox"
              checked={layers.foldLines}
              onChange={() => onToggleLayer('foldLines')}
              className="w-4 h-4 accent-[#14311C] rounded cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer text-sm text-[#183A21]">
            <span className="flex items-center gap-2.5">
              <span className="w-4 h-px bg-[#111111] inline-block" />
              Corner &amp; Panel Crop Marks
            </span>
            <input
              type="checkbox"
              checked={layers.cropMarks}
              onChange={() => onToggleLayer('cropMarks')}
              className="w-4 h-4 accent-[#14311C] rounded cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer text-sm text-[#183A21]">
            <span className="flex items-center gap-2.5">
              <span className="w-4 h-2.5 border border-[#444444]/40 inline-block" />
              Spec Header &amp; Legend
            </span>
            <input
              type="checkbox"
              checked={layers.specHeader}
              onChange={() => onToggleLayer('specHeader')}
              className="w-4 h-4 accent-[#14311C] rounded cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer text-sm text-[#183A21]">
            <span className="flex items-center gap-2.5">
              <span className="w-4 h-2.5 border border-[#008B9A]/50 bg-[#008B9A]/10 inline-block" />
              Panel Guide Labels
            </span>
            <input
              type="checkbox"
              checked={layers.panelGuides}
              onChange={() => onToggleLayer('panelGuides')}
              className="w-4 h-4 accent-[#14311C] rounded cursor-pointer"
            />
          </label>
        </div>
      </section>

      {/* Panel Artwork Inspector & Live Copy Editor */}
      <section className="p-5 flex-1">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6526] mb-3">
          Panel Artwork Inspector
        </h2>

        <div className="grid grid-cols-3 gap-1 p-1 bg-[#EFECE4] rounded-md mb-4">
          {PANEL_OPTIONS.map((opt) => {
            const active = selectedPanel === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectPanel(opt.id)}
                className={`py-1.5 px-2 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-[#183A21] shadow-xs'
                    : 'text-[#183A21]/70 hover:text-[#183A21]'
                }`}
              >
                {opt.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="pb-4 mb-4 border-b border-[#183A21]/10">
          <p className="font-display text-lg font-bold text-[#183A21] leading-snug">
            {panelInfo.name}
          </p>
          <p className="text-xs text-[#2E4733]/75 mt-1">
            {panelInfo.dimensions100ml} · {panelInfo.surface}
          </p>
          <p className="text-xs text-[#2E4733] mt-2 leading-relaxed">
            {panelInfo.description}
          </p>
        </div>

        {/* Context-Sensitive Fields */}
        {selectedPanel === 'front' && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Origin Kicker
              </label>
              <input
                type="text"
                value={data.originKicker}
                onChange={(e) => updateField('originKicker', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-medium text-[#183A21] mb-1">
                  Title Line 1
                </label>
                <input
                  type="text"
                  value={data.productTitleLine1}
                  onChange={(e) => updateField('productTitleLine1', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#183A21] mb-1">
                  Title Line 2
                </label>
                <input
                  type="text"
                  value={data.productTitleLine2}
                  onChange={(e) => updateField('productTitleLine2', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Product Subtitle
              </label>
              <input
                type="text"
                value={data.productSubtitle}
                onChange={(e) => updateField('productSubtitle', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Net Quantity Badge
              </label>
              <input
                type="text"
                value={data.netQtyLabel}
                onChange={(e) => updateField('netQtyLabel', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
          </div>
        )}

        {selectedPanel === 'left' && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Ingredients
              </label>
              <textarea
                rows={3}
                value={data.ingredients}
                onChange={(e) => updateField('ingredients', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                How to Apply
              </label>
              <textarea
                rows={4}
                value={data.howToApply}
                onChange={(e) => updateField('howToApply', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Safety Notice
              </label>
              <input
                type="text"
                value={data.safetyNotice}
                onChange={(e) => updateField('safetyNotice', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
          </div>
        )}

        {selectedPanel === 'right' && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                From Our Farm
              </label>
              <textarea
                rows={4}
                value={data.fromOurFarm}
                onChange={(e) => updateField('fromOurFarm', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Storage Instructions
              </label>
              <textarea
                rows={3}
                value={data.storage}
                onChange={(e) => updateField('storage', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Net Quantity Detail
              </label>
              <input
                type="text"
                value={data.netQtyDetail}
                onChange={(e) => updateField('netQtyDetail', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
          </div>
        )}

        {selectedPanel === 'back' && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Grown &amp; Packed By
              </label>
              <input
                type="text"
                value={data.brandName}
                onChange={(e) => updateField('brandName', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Address Line 1
              </label>
              <input
                type="text"
                value={data.backAddressLine1}
                onChange={(e) => updateField('backAddressLine1', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Address Line 2
              </label>
              <input
                type="text"
                value={data.backAddressLine2}
                onChange={(e) => updateField('backAddressLine2', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Address Line 3
              </label>
              <input
                type="text"
                value={data.backAddressLine3}
                onChange={(e) => updateField('backAddressLine3', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
          </div>
        )}

        {(selectedPanel === 'top-lid' || selectedPanel === 'glue-flap') && (
          <div className="space-y-3 text-xs text-[#2E4733] leading-relaxed">
            <p>
              {selectedPanel === 'top-lid'
                ? 'Top lid carries the centered Dahimbe Farm botanical crest with a 1.4 cm (70 px) rounded friction tuck tongue.'
                : 'Side glue flap remains unprinted matte board (#F7F7F5) with 14 px tapered lead-in edges for clean folding and hot-melt or cold-PVA adhesion.'}
            </p>
            <button
              type="button"
              onClick={() => onSelectPanel('front')}
              className="px-3 py-2 text-xs font-medium bg-[#14311C] text-[#F7EFDC] rounded-md hover:bg-[#1D4327] transition-colors"
            >
              Edit Front Panel Copy
            </button>
          </div>
        )}

        {selectedPanel === 'bottom-lid' && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Bottom Brand Label
              </label>
              <input
                type="text"
                value={data.brandName}
                onChange={(e) => updateField('brandName', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Origin Line 1
              </label>
              <input
                type="text"
                value={data.bottomAddressLine1}
                onChange={(e) => updateField('bottomAddressLine1', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#183A21] mb-1">
                Origin Line 2
              </label>
              <input
                type="text"
                value={data.bottomAddressLine2}
                onChange={(e) => updateField('bottomAddressLine2', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#183A21]/18 rounded-md text-[#183A21] focus:outline-none focus:border-[#14311C]"
              />
            </div>
          </div>
        )}
      </section>
    </aside>
  );
};
