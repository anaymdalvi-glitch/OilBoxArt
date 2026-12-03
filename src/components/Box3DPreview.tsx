import React, { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PackagingArtworkData, VOLUME_PRESETS } from '../types/packaging';
import { BotanicalCrest } from './BotanicalCrest';

interface Box3DPreviewProps {
  data: PackagingArtworkData;
}

interface CameraAngle {
  id: string;
  label: string;
  rx: number;
  ry: number;
}

const CAMERA_ANGLES: CameraAngle[] = [
  { id: 'iso', label: 'Three-Quarter', rx: -18, ry: -32 },
  { id: 'front', label: 'Front Face', rx: -4, ry: 0 },
  { id: 'left', label: 'Ingredients (Left)', rx: -6, ry: 90 },
  { id: 'right', label: 'Farm Story (Right)', rx: -6, ry: -90 },
  { id: 'back', label: 'Back Details', rx: -4, ry: 180 },
  { id: 'top', label: 'Top Crest', rx: -78, ry: 180 },
];

export const Box3DPreview: React.FC<Box3DPreviewProps> = ({ data }) => {
  const preset = VOLUME_PRESETS[data.volumeId];
  const [rotX, setRotX] = useState<number>(-18);
  const [rotY, setRotY] = useState<number>(-32);
  const [foldProgress, setFoldProgress] = useState<number>(100);
  const [lidOpen, setLidOpen] = useState<boolean>(false);
  const dragRef = useRef<{ startX: number; startY: number; baseRx: number; baseRy: number } | null>(
    null
  );

  // Panel dimensions in px preserving exact 4.6 x 4.6 x 11.4 proportions
  // Scale factor: 36px per cm (165.6px x 165.6px x 410.4px) -> rounded cleanly to 166 x 410
  const W = 166;
  const H = 410;
  const f = foldProgress / 100; // 0 = flat, 1 = assembled box

  const leftFoldAngle = 90 * f;
  const rightFoldAngle = -90 * f;
  const backFoldAngle = -90 * f;
  const bottomLidAngle = 90 * f;
  const topLidAngle = lidOpen ? -35 * f : -90 * f;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      baseRx: rotX,
      baseRy: rotY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setRotY(dragRef.current.baseRy + dx * 0.5);
    setRotX(Math.max(-85, Math.min(85, dragRef.current.baseRx - dy * 0.5)));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div className="flex-1 flex flex-col min-h-[calc(100vh-64px)] bg-[#EFECE4]">
      {/* Top Studio Controls Bar */}
      <div className="bg-[#FAF8F2] border-b border-[#183A21]/12 px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {CAMERA_ANGLES.map((cam) => {
            const active =
              Math.abs(rotX - cam.rx) < 3 && Math.abs(rotY - cam.ry) < 3;
            return (
              <button
                key={cam.id}
                type="button"
                onClick={() => {
                  setRotX(cam.rx);
                  setRotY(cam.ry);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#14311C] text-[#F7EFDC]'
                    : 'text-[#183A21]/75 hover:text-[#183A21] hover:bg-[#183A21]/8'
                }`}
              >
                {cam.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-5">
          <label className="flex items-center gap-3 text-xs font-medium text-[#183A21]">
            <span className="whitespace-nowrap">Fold Carton</span>
            <input
              type="range"
              min={0}
              max={100}
              value={foldProgress}
              onChange={(e) => setFoldProgress(Number(e.target.value))}
              className="w-28 accent-[#14311C] cursor-pointer"
            />
            <span className="font-mono-tech text-[11px] w-9 text-right text-[#183A21]/70">
              {foldProgress}%
            </span>
          </label>

          <button
            type="button"
            onClick={() => setLidOpen((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              lidOpen
                ? 'bg-[#D4AA5B]/20 border-[#B5893E] text-[#183A21]'
                : 'border-[#183A21]/20 text-[#183A21] hover:bg-[#183A21]/5'
            }`}
          >
            {lidOpen ? 'Close Top Lid' : 'Open Top Lid'}
          </button>

          <button
            type="button"
            onClick={() => {
              setRotX(-18);
              setRotY(-32);
              setFoldProgress(100);
              setLidOpen(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#183A21]/75 hover:text-[#183A21] rounded-md hover:bg-[#183A21]/8 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset View
          </button>
        </div>
      </div>

      {/* Interactive 3D Viewport */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="flex-1 drafting-canvas relative flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none p-8"
        style={{ perspective: '1600px' }}
      >
        {/* Floor Shadow */}
        <div
          style={{
            position: 'absolute',
            width: '260px',
            height: '260px',
            borderRadius: '999px',
            background:
              'radial-gradient(circle, rgba(20,49,28,0.22) 0%, rgba(20,49,28,0) 70%)',
            transform: 'translateY(215px) rotateX(75deg)',
            pointerEvents: 'none',
          }}
        />

        {/* 3D Carton Assembly anchored at Front Panel center */}
        <div
          style={{
            width: `${W}px`,
            height: `${H}px`,
            position: 'relative',
            transformStyle: 'preserve-3d',
            transform: `translateZ(${f * (W / 2)}px) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
            transition: dragRef.current ? 'none' : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* FRONT PANEL (Anchor Face) */}
          <div
            className="dieline-emerald-bg"
            style={{
              position: 'absolute',
              inset: 0,
              padding: '18px 14px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
              backfaceVisibility: 'visible',
              boxShadow: 'inset 0 0 0 1px rgba(212,170,91,0.25)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                border: '1px solid rgba(212, 170, 91, 0.5)',
                borderRadius: '3px',
                padding: '20px 12px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <p
                style={{
                  fontSize: '6.5px',
                  fontWeight: 600,
                  letterSpacing: '1.8px',
                  textTransform: 'uppercase',
                  color: '#D4AA5B',
                }}
              >
                {data.originKicker}
              </p>

              <div>
                <div style={{ width: '112px', margin: '8px auto 4px' }}>
                  <BotanicalCrest alt={`${data.brandName} Logo`} />
                </div>
                <div
                  className="dieline-rule-gold-dark"
                  style={{ width: '98px', margin: '8px auto' }}
                />
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '25px',
                    fontWeight: 600,
                    lineHeight: 1.05,
                    color: '#F7EFDC',
                    marginBottom: '4px',
                  }}
                >
                  {data.productTitleLine1}
                  <br />
                  {data.productTitleLine2}
                </h2>
                <p
                  style={{
                    fontSize: '6.5px',
                    fontWeight: 600,
                    letterSpacing: '1.8px',
                    textTransform: 'uppercase',
                    color: '#D4AA5B',
                  }}
                >
                  {data.productSubtitle}
                </p>
              </div>

              <span
                style={{
                  fontSize: '7.5px',
                  fontWeight: 600,
                  letterSpacing: '1.4px',
                  textTransform: 'uppercase',
                  color: '#F7EFDC',
                  padding: '4px 10px',
                  border: '1px solid rgba(212, 170, 91, 0.45)',
                  borderRadius: '999px',
                }}
              >
                {data.netQtyLabel}
              </span>
            </div>

            {/* BOTTOM LID hinged from bottom edge of Front Panel */}
            <div
              className="dieline-emerald-bg"
              style={{
                position: 'absolute',
                left: 0,
                top: `${H}px`,
                width: `${W}px`,
                height: `${W}px`,
                transformOrigin: 'top center',
                transform: `rotateX(${bottomLidAngle}deg)`,
                transformStyle: 'preserve-3d',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '14px',
                backfaceVisibility: 'visible',
                boxShadow: 'inset 0 0 0 1px rgba(212,170,91,0.2)',
              }}
            >
              <p
                style={{
                  fontSize: '6.5px',
                  fontWeight: 600,
                  letterSpacing: '1.8px',
                  textTransform: 'uppercase',
                  color: '#D4AA5B',
                  marginBottom: '6px',
                }}
              >
                {data.brandName}
              </p>
              <p style={{ fontSize: '7.5px', color: '#C7D1C2', lineHeight: 1.45 }}>
                {data.bottomAddressLine1}
                <br />
                {data.bottomAddressLine2}
              </p>
            </div>
          </div>

          {/* LEFT PANEL hinged on left edge of Front Panel */}
          <div
            className="dieline-parchment-bg"
            style={{
              position: 'absolute',
              top: 0,
              left: `-${W}px`,
              width: `${W}px`,
              height: `${H}px`,
              transformOrigin: 'right center',
              transform: `rotateY(${leftFoldAngle}deg)`,
              padding: '20px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              backfaceVisibility: 'visible',
              boxShadow: 'inset 0 0 0 1px rgba(24,58,33,0.12)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                border: '1px solid rgba(181, 137, 62, 0.55)',
                borderRadius: '3px',
                padding: '16px 12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: '6.5px',
                    fontWeight: 700,
                    letterSpacing: '1.8px',
                    textTransform: 'uppercase',
                    color: '#8A6526',
                    marginBottom: '6px',
                  }}
                >
                  Ingredients
                </p>
                <p style={{ fontSize: '8.5px', lineHeight: 1.55, color: '#2E4733' }}>
                  {data.ingredients}
                </p>
                <div className="dieline-rule-gold" style={{ margin: '10px 0' }} />
                <p
                  style={{
                    fontSize: '6.5px',
                    fontWeight: 700,
                    letterSpacing: '1.8px',
                    textTransform: 'uppercase',
                    color: '#8A6526',
                    marginBottom: '6px',
                  }}
                >
                  How to Apply
                </p>
                <p style={{ fontSize: '8.5px', lineHeight: 1.55, color: '#2E4733' }}>
                  {data.howToApply}
                </p>
              </div>
              <div>
                <div className="dieline-rule-gold" style={{ margin: '10px 0' }} />
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '6.5px',
                    fontWeight: 700,
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase',
                    color: '#183A21',
                    background: 'rgba(24, 58, 33, 0.08)',
                    border: '1px solid rgba(24, 58, 33, 0.2)',
                    padding: '4px 7px',
                    borderRadius: '3px',
                  }}
                >
                  {data.safetyNotice}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL hinged on right edge of Front Panel (carries BACK PANEL & TOP LID) */}
          <div
            className="dieline-parchment-bg"
            style={{
              position: 'absolute',
              top: 0,
              left: `${W}px`,
              width: `${W}px`,
              height: `${H}px`,
              transformOrigin: 'left center',
              transform: `rotateY(${rightFoldAngle}deg)`,
              transformStyle: 'preserve-3d',
              padding: '20px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              backfaceVisibility: 'visible',
              boxShadow: 'inset 0 0 0 1px rgba(24,58,33,0.12)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                border: '1px solid rgba(181, 137, 62, 0.55)',
                borderRadius: '3px',
                padding: '16px 12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: '6.5px',
                    fontWeight: 700,
                    letterSpacing: '1.8px',
                    textTransform: 'uppercase',
                    color: '#8A6526',
                    marginBottom: '6px',
                  }}
                >
                  From Our Farm
                </p>
                <p style={{ fontSize: '8.5px', lineHeight: 1.55, color: '#2E4733' }}>
                  {data.fromOurFarm}
                </p>
                <div className="dieline-rule-gold" style={{ margin: '10px 0' }} />
                <p
                  style={{
                    fontSize: '6.5px',
                    fontWeight: 700,
                    letterSpacing: '1.8px',
                    textTransform: 'uppercase',
                    color: '#8A6526',
                    marginBottom: '6px',
                  }}
                >
                  Storage
                </p>
                <p style={{ fontSize: '8.5px', lineHeight: 1.55, color: '#2E4733' }}>
                  {data.storage}
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontSize: '6.5px',
                    fontWeight: 700,
                    letterSpacing: '1.8px',
                    textTransform: 'uppercase',
                    color: '#8A6526',
                    marginBottom: '2px',
                  }}
                >
                  Net Quantity
                </p>
                <p style={{ fontSize: '9.5px', fontWeight: 700, color: '#183A21' }}>
                  {data.netQtyDetail}
                </p>
              </div>
            </div>

            {/* BACK PANEL hinged on right edge of Right Panel */}
            <div
              className="dieline-parchment-bg"
              style={{
                position: 'absolute',
                top: 0,
                left: `${W}px`,
                width: `${W}px`,
                height: `${H}px`,
                transformOrigin: 'left center',
                transform: `rotateY(${backFoldAngle}deg)`,
                transformStyle: 'preserve-3d',
                padding: '20px 14px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                backfaceVisibility: 'visible',
                boxShadow: 'inset 0 0 0 1px rgba(24,58,33,0.12)',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  border: '1px solid rgba(181, 137, 62, 0.55)',
                  borderRadius: '3px',
                  padding: '16px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <p
                    style={{
                      fontSize: '6.5px',
                      fontWeight: 700,
                      letterSpacing: '1.8px',
                      textTransform: 'uppercase',
                      color: '#8A6526',
                      marginBottom: '6px',
                    }}
                  >
                    Product Details
                  </p>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: '18px',
                      fontWeight: 700,
                      color: '#183A21',
                      lineHeight: 1.1,
                      marginBottom: '3px',
                    }}
                  >
                    {data.productTitleLine1} {data.productTitleLine2}
                  </h3>
                  <p style={{ fontSize: '8px', color: '#2E4733', marginBottom: '6px' }}>
                    {data.productSubtitle}
                  </p>
                  <div className="dieline-rule-gold" style={{ margin: '8px 0' }} />
                  <p
                    style={{
                      fontSize: '6.5px',
                      fontWeight: 700,
                      letterSpacing: '1.8px',
                      textTransform: 'uppercase',
                      color: '#8A6526',
                      marginBottom: '5px',
                    }}
                  >
                    Ingredients
                  </p>
                  <p style={{ fontSize: '8px', lineHeight: 1.5, color: '#2E4733' }}>
                    {data.ingredients}
                  </p>
                </div>

                <div>
                  <div className="dieline-rule-gold" style={{ margin: '8px 0' }} />
                  <p
                    style={{
                      fontSize: '6.5px',
                      fontWeight: 700,
                      letterSpacing: '1.8px',
                      textTransform: 'uppercase',
                      color: '#8A6526',
                      marginBottom: '5px',
                    }}
                  >
                    Grown &amp; Packed By
                  </p>
                  <p
                    style={{
                      fontSize: '8.5px',
                      fontWeight: 700,
                      letterSpacing: '1.2px',
                      textTransform: 'uppercase',
                      color: '#183A21',
                      marginBottom: '3px',
                    }}
                  >
                    {data.brandName}
                  </p>
                  <p
                    style={{
                      fontSize: '7.5px',
                      lineHeight: 1.45,
                      color: '#2E4733',
                      marginBottom: '8px',
                    }}
                  >
                    {data.backAddressLine1}
                    <br />
                    {data.backAddressLine2}
                    <br />
                    {data.backAddressLine3}
                  </p>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '6.5px',
                      fontWeight: 700,
                      letterSpacing: '1.2px',
                      textTransform: 'uppercase',
                      color: '#183A21',
                      background: 'rgba(24, 58, 33, 0.08)',
                      border: '1px solid rgba(24, 58, 33, 0.2)',
                      padding: '4px 7px',
                      borderRadius: '3px',
                    }}
                  >
                    {data.safetyNotice}
                  </span>
                </div>
              </div>

              {/* TOP LID hinged from top edge of Back Panel */}
              <div
                className="dieline-emerald-bg"
                style={{
                  position: 'absolute',
                  left: 0,
                  top: `-${W}px`,
                  width: `${W}px`,
                  height: `${W}px`,
                  transformOrigin: 'bottom center',
                  transform: `rotateX(${topLidAngle}deg)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '16px',
                  backfaceVisibility: 'visible',
                  boxShadow: 'inset 0 0 0 1px rgba(212,170,91,0.2)',
                }}
              >
                <div style={{ width: '94px' }}>
                  <BotanicalCrest alt={`${data.brandName} Crest`} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Interactive Hint */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs text-[#183A21]/65 bg-[#FAF8F2]/90 border border-[#183A21]/12 px-4 py-2 rounded-md pointer-events-none whitespace-nowrap">
          Drag anywhere to orbit · {preset.boxDimsCm} folding carton
        </div>
      </div>
    </div>
  );
};
