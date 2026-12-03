import React from 'react';
import {
  LayerVisibility,
  PackagingArtworkData,
  PanelId,
  VOLUME_PRESETS,
} from '../types/packaging';
import { BotanicalCrest } from './BotanicalCrest';

interface DielineSheetProps {
  data: PackagingArtworkData;
  layers: LayerVisibility;
  selectedPanel: PanelId | null;
  onSelectPanel: (panel: PanelId) => void;
  scale: number;
}

export const DielineSheet: React.FC<DielineSheetProps> = ({
  data,
  layers,
  selectedPanel,
  onSelectPanel,
  scale,
}) => {
  const preset = VOLUME_PRESETS[data.volumeId];

  const getPanelSelectionClass = (id: PanelId) => {
    const isSelected = selectedPanel === id;
    return `cursor-pointer transition-shadow duration-150 ${
      isSelected
        ? 'ring-2 ring-[#D92B6B] ring-inset z-20'
        : 'hover:ring-1 hover:ring-[#008B9A]/70 hover:ring-inset'
    }`;
  };

  return (
    <div
      style={{
        width: `${1062 * scale}px`,
        height: `${1242 * scale}px`,
      }}
      className="relative shrink-0 mx-auto print:!w-[1062px] print:!h-[1242px]"
    >
      <div
        role="img"
        aria-label={`${data.brandName} ${preset.id} ${data.productTitleLine1} ${data.productTitleLine2} folding box artwork with cutting and fold marks`}
        style={{
          width: '1062px',
          height: '1242px',
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="print-only-sheet relative bg-white shadow-[0_20px_60px_-15px_rgba(24,58,33,0.16)] ring-1 ring-[#183A21]/10 overflow-hidden select-none print:shadow-none print:ring-0"
      >
        {/* Dieline Spec & Legend */}
        {layers.specHeader && (
          <div
            style={{
              position: 'absolute',
              top: '72px',
              left: '112px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '6px',
              fontSize: '9.5px',
              fontWeight: 600,
              letterSpacing: '0.5px',
              color: '#444444',
              zIndex: 20,
            }}
          >
            <span>
              BOX DIELINE: {preset.boxDimsCm} (Fits {preset.id} Bottle:{' '}
              {preset.bottleDimsCm})
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    width: '16px',
                    height: '2px',
                    background: '#D92B6B',
                    display: 'inline-block',
                  }}
                />
                Cut Line
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    width: '16px',
                    height: 0,
                    borderTop: '1.5px dashed #008B9A',
                    display: 'inline-block',
                  }}
                />
                Crease / Fold Line
              </span>
            </div>
          </div>
        )}

        {/* Glue Flap */}
        <button
          type="button"
          onClick={() => onSelectPanel('glue-flap')}
          title="Select Glue Flap"
          style={{
            position: 'absolute',
            left: '36px',
            top: '336px',
            width: '70px',
            height: '570px',
            background: '#F7F7F5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
          className={getPanelSelectionClass('glue-flap')}
        >
          <span
            style={{
              transform: 'rotate(-90deg)',
              fontSize: '9px',
              fontWeight: 600,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#888888',
              whiteSpace: 'nowrap',
            }}
          >
            Glue Flap ({preset.glueFlapCm} cm)
          </span>
        </button>

        {/* Dust Flaps */}
        <div
          style={{
            position: 'absolute',
            left: '106px',
            top: '176px',
            width: '230px',
            height: '160px',
            background: '#F4ECDA',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '566px',
            top: '176px',
            width: '230px',
            height: '160px',
            background: '#F4ECDA',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '106px',
            top: '906px',
            width: '230px',
            height: '160px',
            background: '#F4ECDA',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '566px',
            top: '906px',
            width: '230px',
            height: '160px',
            background: '#F4ECDA',
          }}
        />

        {/* Top Lid & Tuck (above Back Panel) */}
        <div
          style={{
            position: 'absolute',
            left: '796px',
            top: '36px',
            width: '230px',
            height: '70px',
            background: '#14311C',
            borderTopLeftRadius: '34px',
            borderTopRightRadius: '34px',
          }}
        />
        <button
          type="button"
          onClick={() => onSelectPanel('top-lid')}
          title="Select Top Lid"
          style={{
            position: 'absolute',
            left: '796px',
            top: '106px',
            width: '230px',
            height: '230px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            overflow: 'hidden',
          }}
          className={`dieline-emerald-bg ${getPanelSelectionClass('top-lid')}`}
        >
          <div style={{ width: '132px' }}>
            <BotanicalCrest alt={`${data.brandName} Crest`} />
          </div>
        </button>

        {/* Bottom Lid & Tuck (below Front Panel) */}
        <button
          type="button"
          onClick={() => onSelectPanel('bottom-lid')}
          title="Select Bottom Lid"
          style={{
            position: 'absolute',
            left: '336px',
            top: '906px',
            width: '230px',
            height: '230px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '20px',
            overflow: 'hidden',
          }}
          className={`dieline-emerald-bg ${getPanelSelectionClass('bottom-lid')}`}
        >
          <p
            style={{
              fontSize: '8.5px',
              fontWeight: 600,
              letterSpacing: '2.4px',
              textTransform: 'uppercase',
              color: '#D4AA5B',
              marginBottom: '8px',
            }}
          >
            {data.brandName}
          </p>
          <p
            style={{
              fontSize: '10px',
              color: '#C7D1C2',
              lineHeight: 1.5,
            }}
          >
            {data.bottomAddressLine1}
            <br />
            {data.bottomAddressLine2}
          </p>
        </button>
        <div
          style={{
            position: 'absolute',
            left: '336px',
            top: '1136px',
            width: '230px',
            height: '70px',
            background: '#14311C',
            borderBottomLeftRadius: '34px',
            borderBottomRightRadius: '34px',
          }}
        />

        {/* Left Side Panel */}
        <button
          type="button"
          onClick={() => onSelectPanel('left')}
          title="Select Left Side Panel"
          style={{
            position: 'absolute',
            left: '106px',
            top: '336px',
            width: '230px',
            height: '570px',
            padding: '28px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            textAlign: 'left',
            overflow: 'hidden',
          }}
          className={`dieline-parchment-bg ${getPanelSelectionClass('left')}`}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              border: '1px solid rgba(181, 137, 62, 0.55)',
              borderRadius: '4px',
              padding: '22px 16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <p
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '2.2px',
                  textTransform: 'uppercase',
                  color: '#8A6526',
                  marginBottom: '8px',
                }}
              >
                Ingredients
              </p>
              <p
                style={{
                  fontSize: '11.5px',
                  lineHeight: 1.6,
                  color: '#2E4733',
                }}
              >
                {data.ingredients}
              </p>
              <div className="dieline-rule-gold" style={{ margin: '14px 0' }} />
              <p
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '2.2px',
                  textTransform: 'uppercase',
                  color: '#8A6526',
                  marginBottom: '8px',
                }}
              >
                How to Apply
              </p>
              <p
                style={{
                  fontSize: '11.5px',
                  lineHeight: 1.6,
                  color: '#2E4733',
                }}
              >
                {data.howToApply}
              </p>
            </div>
            <div>
              <div className="dieline-rule-gold" style={{ margin: '14px 0' }} />
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '8.5px',
                  fontWeight: 700,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: '#183A21',
                  background: 'rgba(24, 58, 33, 0.08)',
                  border: '1px solid rgba(24, 58, 33, 0.2)',
                  padding: '5px 10px',
                  borderRadius: '4px',
                }}
              >
                {data.safetyNotice}
              </span>
            </div>
          </div>
        </button>

        {/* Front Panel */}
        <button
          type="button"
          onClick={() => onSelectPanel('front')}
          title="Select Front Panel"
          style={{
            position: 'absolute',
            left: '336px',
            top: '336px',
            width: '230px',
            height: '570px',
            padding: '26px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
            overflow: 'hidden',
          }}
          className={`dieline-emerald-bg ${getPanelSelectionClass('front')}`}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              border: '1px solid rgba(212, 170, 91, 0.5)',
              borderRadius: '4px',
              padding: '28px 16px 22px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <p
              style={{
                fontSize: '8.5px',
                fontWeight: 600,
                letterSpacing: '2.4px',
                textTransform: 'uppercase',
                color: '#D4AA5B',
              }}
            >
              {data.originKicker}
            </p>

            <div>
              <div style={{ width: '158px', margin: '12px auto 6px' }}>
                <BotanicalCrest alt={`${data.brandName} Logo`} />
              </div>
              <div
                className="dieline-rule-gold-dark"
                style={{ margin: '12px auto' }}
              />
              <h1
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '34px',
                  fontWeight: 600,
                  lineHeight: 1.05,
                  color: '#F7EFDC',
                  marginBottom: '6px',
                }}
              >
                {data.productTitleLine1}
                <br />
                {data.productTitleLine2}
              </h1>
              <p
                style={{
                  fontSize: '8.5px',
                  fontWeight: 600,
                  letterSpacing: '2.4px',
                  textTransform: 'uppercase',
                  color: '#D4AA5B',
                }}
              >
                {data.productSubtitle}
              </p>
            </div>

            <span
              style={{
                fontSize: '10.5px',
                fontWeight: 600,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: '#F7EFDC',
                padding: '6px 14px',
                border: '1px solid rgba(212, 170, 91, 0.45)',
                borderRadius: '999px',
              }}
            >
              {data.netQtyLabel}
            </span>
          </div>
        </button>

        {/* Right Side Panel */}
        <button
          type="button"
          onClick={() => onSelectPanel('right')}
          title="Select Right Side Panel"
          style={{
            position: 'absolute',
            left: '566px',
            top: '336px',
            width: '230px',
            height: '570px',
            padding: '28px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            textAlign: 'left',
            overflow: 'hidden',
          }}
          className={`dieline-parchment-bg ${getPanelSelectionClass('right')}`}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              border: '1px solid rgba(181, 137, 62, 0.55)',
              borderRadius: '4px',
              padding: '22px 16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <p
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '2.2px',
                  textTransform: 'uppercase',
                  color: '#8A6526',
                  marginBottom: '8px',
                }}
              >
                From Our Farm
              </p>
              <p
                style={{
                  fontSize: '11.5px',
                  lineHeight: 1.6,
                  color: '#2E4733',
                }}
              >
                {data.fromOurFarm}
              </p>
              <div className="dieline-rule-gold" style={{ margin: '14px 0' }} />
              <p
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '2.2px',
                  textTransform: 'uppercase',
                  color: '#8A6526',
                  marginBottom: '8px',
                }}
              >
                Storage
              </p>
              <p
                style={{
                  fontSize: '11.5px',
                  lineHeight: 1.6,
                  color: '#2E4733',
                }}
              >
                {data.storage}
              </p>
            </div>
            <div>
              <p
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '2.2px',
                  textTransform: 'uppercase',
                  color: '#8A6526',
                  marginBottom: '2px',
                }}
              >
                Net Quantity
              </p>
              <p
                style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#183A21',
                }}
              >
                {data.netQtyDetail}
              </p>
            </div>
          </div>
        </button>

        {/* Back Panel */}
        <button
          type="button"
          onClick={() => onSelectPanel('back')}
          title="Select Back Panel"
          style={{
            position: 'absolute',
            left: '796px',
            top: '336px',
            width: '230px',
            height: '570px',
            padding: '28px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            textAlign: 'left',
            overflow: 'hidden',
          }}
          className={`dieline-parchment-bg ${getPanelSelectionClass('back')}`}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              border: '1px solid rgba(181, 137, 62, 0.55)',
              borderRadius: '4px',
              padding: '22px 16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <p
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '2.2px',
                  textTransform: 'uppercase',
                  color: '#8A6526',
                  marginBottom: '8px',
                }}
              >
                Product Details
              </p>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '24px',
                  fontWeight: 700,
                  color: '#183A21',
                  lineHeight: 1.1,
                  marginBottom: '4px',
                }}
              >
                {data.productTitleLine1} {data.productTitleLine2}
              </h2>
              <p
                style={{
                  fontSize: '10.5px',
                  lineHeight: 1.6,
                  color: '#2E4733',
                  marginBottom: '10px',
                }}
              >
                {data.productSubtitle}
              </p>
              <div className="dieline-rule-gold" style={{ margin: '14px 0' }} />
              <p
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '2.2px',
                  textTransform: 'uppercase',
                  color: '#8A6526',
                  marginBottom: '8px',
                }}
              >
                Ingredients
              </p>
              <p
                style={{
                  fontSize: '10.5px',
                  lineHeight: 1.6,
                  color: '#2E4733',
                }}
              >
                {data.ingredients}
              </p>
            </div>

            <div>
              <div className="dieline-rule-gold" style={{ margin: '14px 0' }} />
              <p
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '2.2px',
                  textTransform: 'uppercase',
                  color: '#8A6526',
                  marginBottom: '8px',
                }}
              >
                Grown &amp; Packed By
              </p>
              <p
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '1.6px',
                  textTransform: 'uppercase',
                  color: '#183A21',
                  marginBottom: '4px',
                }}
              >
                {data.brandName}
              </p>
              <p
                style={{
                  fontSize: '10.5px',
                  lineHeight: 1.5,
                  color: '#2E4733',
                  marginBottom: '12px',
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
                  fontSize: '8.5px',
                  fontWeight: 700,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: '#183A21',
                  background: 'rgba(24, 58, 33, 0.08)',
                  border: '1px solid rgba(24, 58, 33, 0.2)',
                  padding: '5px 10px',
                  borderRadius: '4px',
                }}
              >
                {data.safetyNotice}
              </span>
            </div>
          </div>
        </button>

        {/* Optional Panel Guides Overlay (Studio Helper, Hidden in Print) */}
        {layers.panelGuides && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 25,
            }}
            className="print:hidden"
          >
            {[
              { label: 'TOP LID', left: 796, top: 112 },
              { label: 'LEFT PANEL', left: 114, top: 342 },
              { label: 'FRONT PANEL', left: 344, top: 342 },
              { label: 'RIGHT PANEL', left: 574, top: 342 },
              { label: 'BACK PANEL', left: 804, top: 342 },
              { label: 'BOTTOM LID', left: 344, top: 912 },
              { label: 'DUST FLAP', left: 114, top: 184 },
              { label: 'DUST FLAP', left: 574, top: 184 },
            ].map((item, idx) => (
              <span
                key={idx}
                style={{
                  position: 'absolute',
                  left: `${item.left}px`,
                  top: `${item.top}px`,
                  fontSize: '8px',
                  fontFamily: 'IBM Plex Mono, monospace',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  color: '#008B9A',
                  background: 'rgba(255,255,255,0.88)',
                  padding: '2px 5px',
                  borderRadius: '2px',
                }}
              >
                {item.label}
              </span>
            ))}
          </div>
        )}

        {/* Exact Dieline SVG: Cut Lines (Solid Magenta), Fold Lines (Dashed Cyan), Crop Marks (Black) */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '1062px',
            height: '1242px',
            pointerEvents: 'none',
            zIndex: 30,
          }}
          viewBox="0 0 1062 1242"
          xmlns="http://www.w3.org/2000/svg"
        >
          {layers.cutLines && (
            <path
              d="
                M 106,336
                L 36,350 L 36,892 L 106,906
                L 106,1054 L 118,1066 L 324,1066 L 336,1054
                L 336,1136
                Q 336,1206 366,1206 L 536,1206 Q 566,1206 566,1136
                L 566,1054 L 578,1066 L 784,1066 L 796,1054
                L 796,906
                L 1026,906
                L 1026,336
                L 1026,106
                Q 1026,36 996,36 L 826,36 Q 796,36 796,106
                L 796,188 L 784,176 L 578,176 L 566,188
                L 566,336
                L 336,336
                L 336,188 L 324,176 L 118,176 L 106,188
                Z
              "
              fill="none"
              stroke="#D92B6B"
              strokeWidth="1.4"
            />
          )}

          {layers.foldLines && (
            <g
              stroke="#008B9A"
              strokeWidth="1.1"
              strokeDasharray="5 4"
              fill="none"
            >
              {/* Vertical panel folds */}
              <line x1="106" y1="336" x2="106" y2="906" />
              <line x1="336" y1="336" x2="336" y2="906" />
              <line x1="566" y1="336" x2="566" y2="906" />
              <line x1="796" y1="336" x2="796" y2="906" />

              {/* Horizontal body-to-flap folds */}
              <line x1="106" y1="336" x2="336" y2="336" />
              <line x1="566" y1="336" x2="1026" y2="336" />
              <line x1="106" y1="906" x2="796" y2="906" />

              {/* Top & Bottom tuck tongue folds */}
              <line x1="796" y1="106" x2="1026" y2="106" />
              <line x1="336" y1="1136" x2="566" y2="1136" />
            </g>
          )}

          {layers.cropMarks && (
            <g stroke="#111111" strokeWidth="1" fill="none">
              {/* Top-left sheet crop */}
              <line x1="16" y1="36" x2="30" y2="36" />
              <line x1="36" y1="16" x2="36" y2="30" />
              {/* Top-right sheet crop */}
              <line x1="1032" y1="36" x2="1046" y2="36" />
              <line x1="1026" y1="16" x2="1026" y2="30" />
              {/* Bottom-left sheet crop */}
              <line x1="16" y1="1206" x2="30" y2="1206" />
              <line x1="36" y1="1212" x2="36" y2="1226" />
              {/* Bottom-right sheet crop */}
              <line x1="1032" y1="1206" x2="1046" y2="1206" />
              <line x1="1026" y1="1212" x2="1026" y2="1226" />

              {/* Panel division tick marks along top & bottom */}
              <line x1="106" y1="16" x2="106" y2="28" />
              <line x1="336" y1="16" x2="336" y2="28" />
              <line x1="566" y1="16" x2="566" y2="28" />
              <line x1="796" y1="16" x2="796" y2="28" />

              <line x1="106" y1="1214" x2="106" y2="1226" />
              <line x1="336" y1="1214" x2="336" y2="1226" />
              <line x1="566" y1="1214" x2="566" y2="1226" />
              <line x1="796" y1="1214" x2="796" y2="1226" />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
