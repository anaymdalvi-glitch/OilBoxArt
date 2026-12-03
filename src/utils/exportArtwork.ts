import {
  HOTLINKED_LOGO_URL,
  LayerVisibility,
  PackagingArtworkData,
  VOLUME_PRESETS,
} from '../types/packaging';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildStandaloneDielineHtml(
  data: PackagingArtworkData,
  layers: LayerVisibility
): string {
  const preset = VOLUME_PRESETS[data.volumeId];

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(data.brandName)} — ${escapeHtml(data.productTitleLine1)} ${escapeHtml(data.productTitleLine2)} Box Artwork &amp; Cutting Marks (${escapeHtml(preset.id)})</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1062px;
      height: 1242px;
      margin: 0;
      padding: 0;
      background: #FFFFFF;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
      font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    .sheet { position: relative; width: 1062px; height: 1242px; background: #FFFFFF; }
    .spec-strip {
      position: absolute; top: 72px; left: 112px;
      display: flex; flex-direction: column; align-items: flex-start; gap: 6px;
      font-size: 9.5px; font-weight: 600; letter-spacing: 0.5px; color: #444444; z-index: 20;
    }
    .legend-row { display: flex; align-items: center; gap: 16px; }
    .legend-item { display: inline-flex; align-items: center; gap: 6px; }
    .swatch-cut { width: 16px; height: 2px; background: #D92B6B; display: inline-block; }
    .swatch-fold { width: 16px; height: 0; border-top: 1.5px dashed #008B9A; display: inline-block; }
    .panel { position: absolute; overflow: hidden; }
    .glue-flap { left: 36px; top: 336px; width: 70px; height: 570px; background: #F7F7F5; display: flex; align-items: center; justify-content: center; }
    .glue-text { transform: rotate(-90deg); font-size: 9px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #888888; white-space: nowrap; }
    .emerald-bg { background: radial-gradient(circle at 50% 42%, #1D4327 0%, #14311C 68%, #0E2314 100%); color: #F7EFDC; }
    .parchment-bg { background: linear-gradient(180deg, #FCF8EE 0%, #F5EDE0 100%); color: #183A21; }
    .left-panel { left: 106px; top: 336px; width: 230px; height: 570px; padding: 28px 20px; display: flex; flex-direction: column; justify-content: space-between; }
    .front-panel { left: 336px; top: 336px; width: 230px; height: 570px; padding: 26px 20px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; }
    .right-panel { left: 566px; top: 336px; width: 230px; height: 570px; padding: 28px 20px; display: flex; flex-direction: column; justify-content: space-between; }
    .back-panel { left: 796px; top: 336px; width: 230px; height: 570px; padding: 28px 20px; display: flex; flex-direction: column; justify-content: space-between; }
    .inner-box { width: 100%; height: 100%; border: 1px solid rgba(181, 137, 62, 0.55); border-radius: 4px; padding: 22px 16px; display: flex; flex-direction: column; justify-content: space-between; }
    .front-inner { width: 100%; height: 100%; border: 1px solid rgba(212, 170, 91, 0.5); border-radius: 4px; padding: 28px 16px 22px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; }
    .top-lid { left: 796px; top: 106px; width: 230px; height: 230px; display: flex; align-items: center; justify-content: center; padding: 20px; }
    .top-tuck { left: 796px; top: 36px; width: 230px; height: 70px; background: #14311C; border-top-left-radius: 34px; border-top-right-radius: 34px; }
    .bottom-lid { left: 336px; top: 906px; width: 230px; height: 230px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 20px; }
    .bottom-tuck { left: 336px; top: 1136px; width: 230px; height: 70px; background: #14311C; border-bottom-left-radius: 34px; border-bottom-right-radius: 34px; }
    .dust-flap { background: #F4ECDA; }
    .dust-top-left { left: 106px; top: 176px; width: 230px; height: 160px; }
    .dust-top-right { left: 566px; top: 176px; width: 230px; height: 160px; }
    .dust-bot-left { left: 106px; top: 906px; width: 230px; height: 160px; }
    .dust-bot-right { left: 566px; top: 906px; width: 230px; height: 160px; }
    .kicker { font-size: 9px; font-weight: 700; letter-spacing: 2.2px; text-transform: uppercase; color: #8A6526; margin-bottom: 8px; }
    .kicker-gold { font-size: 8.5px; font-weight: 600; letter-spacing: 2.4px; text-transform: uppercase; color: #D4AA5B; }
    .copy { font-size: 11.5px; line-height: 1.6; color: #2E4733; }
    .rule-gold { width: 100%; height: 1px; background: linear-gradient(90deg, transparent, #B5893E, transparent); margin: 14px 0; }
    .rule-gold-dark { width: 140px; height: 1px; background: linear-gradient(90deg, transparent, #D4AA5B, transparent); margin: 12px auto; }
    .front-logo { width: 158px; margin: 12px auto 6px; }
    .front-logo img { width: 100%; height: auto; display: block; }
    .lid-logo { width: 132px; }
    .lid-logo img { width: 100%; height: auto; display: block; }
    .product-title { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 34px; font-weight: 600; line-height: 1.05; color: #F7EFDC; margin-bottom: 6px; }
    .net-qty { font-size: 10.5px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #F7EFDC; padding: 6px 14px; border: 1px solid rgba(212, 170, 91, 0.45); border-radius: 999px; }
    .back-title { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 24px; font-weight: 700; color: #183A21; line-height: 1.1; margin-bottom: 4px; }
    .company-name { font-size: 11px; font-weight: 700; letter-spacing: 1.6px; text-transform: uppercase; color: #183A21; margin-bottom: 4px; }
    .badge-pill { display: inline-block; font-size: 8.5px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #183A21; background: rgba(24, 58, 33, 0.08); border: 1px solid rgba(24, 58, 33, 0.2); padding: 5px 10px; border-radius: 4px; align-self: flex-start; }
    .dieline-svg { position: absolute; inset: 0; width: 1062px; height: 1242px; pointer-events: none; z-index: 30; }
  </style>
</head>
<body>
  <div class="sheet" role="img" aria-label="${escapeHtml(data.brandName)} ${escapeHtml(preset.id)} folding box artwork with cutting and fold marks">
    ${
      layers.specHeader
        ? `<div class="spec-strip">
      <span>BOX DIELINE: ${escapeHtml(preset.boxDimsCm)} (Fits ${escapeHtml(preset.id)} Bottle: ${escapeHtml(preset.bottleDimsCm)})</span>
      <div class="legend-row">
        <span class="legend-item"><span class="swatch-cut"></span> Cut Line</span>
        <span class="legend-item"><span class="swatch-fold"></span> Crease / Fold Line</span>
      </div>
    </div>`
        : ''
    }
    <div class="panel glue-flap"><span class="glue-text">Glue Flap (${preset.glueFlapCm} cm)</span></div>
    <div class="panel dust-flap dust-top-left"></div>
    <div class="panel dust-flap dust-top-right"></div>
    <div class="panel dust-flap dust-bot-left"></div>
    <div class="panel dust-flap dust-bot-right"></div>
    <div class="panel top-tuck"></div>
    <div class="panel top-lid emerald-bg">
      <div class="lid-logo"><img src="${HOTLINKED_LOGO_URL}" alt="${escapeHtml(data.brandName)} Crest" referrerpolicy="no-referrer"></div>
    </div>
    <div class="panel bottom-lid emerald-bg">
      <p class="kicker-gold" style="margin-bottom: 8px;">${escapeHtml(data.brandName)}</p>
      <p style="font-size: 10px; color: #C7D1C2; line-height: 1.5;">${escapeHtml(data.bottomAddressLine1)}<br>${escapeHtml(data.bottomAddressLine2)}</p>
    </div>
    <div class="panel bottom-tuck"></div>
    <div class="panel left-panel parchment-bg">
      <div class="inner-box">
        <div>
          <p class="kicker">Ingredients</p>
          <p class="copy">${escapeHtml(data.ingredients)}</p>
          <div class="rule-gold"></div>
          <p class="kicker">How to Apply</p>
          <p class="copy">${escapeHtml(data.howToApply)}</p>
        </div>
        <div>
          <div class="rule-gold"></div>
          <span class="badge-pill">${escapeHtml(data.safetyNotice)}</span>
        </div>
      </div>
    </div>
    <div class="panel front-panel emerald-bg">
      <div class="front-inner">
        <p class="kicker-gold">${escapeHtml(data.originKicker)}</p>
        <div>
          <div class="front-logo"><img src="${HOTLINKED_LOGO_URL}" alt="${escapeHtml(data.brandName)} Logo" referrerpolicy="no-referrer"></div>
          <div class="rule-gold-dark"></div>
          <h1 class="product-title">${escapeHtml(data.productTitleLine1)}<br>${escapeHtml(data.productTitleLine2)}</h1>
          <p class="kicker-gold">${escapeHtml(data.productSubtitle)}</p>
        </div>
        <span class="net-qty">${escapeHtml(data.netQtyLabel)}</span>
      </div>
    </div>
    <div class="panel right-panel parchment-bg">
      <div class="inner-box">
        <div>
          <p class="kicker">From Our Farm</p>
          <p class="copy">${escapeHtml(data.fromOurFarm)}</p>
          <div class="rule-gold"></div>
          <p class="kicker">Storage</p>
          <p class="copy">${escapeHtml(data.storage)}</p>
        </div>
        <div>
          <p class="kicker" style="margin-bottom: 2px;">Net Quantity</p>
          <p style="font-size: 13px; font-weight: 700; color: #183A21;">${escapeHtml(data.netQtyDetail)}</p>
        </div>
      </div>
    </div>
    <div class="panel back-panel parchment-bg">
      <div class="inner-box">
        <div>
          <p class="kicker">Product Details</p>
          <h2 class="back-title">${escapeHtml(data.productTitleLine1)} ${escapeHtml(data.productTitleLine2)}</h2>
          <p class="copy" style="font-size: 10.5px; margin-bottom: 10px;">${escapeHtml(data.productSubtitle)}</p>
          <div class="rule-gold"></div>
          <p class="kicker">Ingredients</p>
          <p class="copy" style="font-size: 10.5px;">${escapeHtml(data.ingredients)}</p>
        </div>
        <div>
          <div class="rule-gold"></div>
          <p class="kicker">Grown &amp; Packed By</p>
          <p class="company-name">${escapeHtml(data.brandName)}</p>
          <p class="copy" style="font-size: 10.5px; line-height: 1.5; margin-bottom: 12px;">${escapeHtml(data.backAddressLine1)}<br>${escapeHtml(data.backAddressLine2)}<br>${escapeHtml(data.backAddressLine3)}</p>
          <span class="badge-pill">${escapeHtml(data.safetyNotice)}</span>
        </div>
      </div>
    </div>
    <svg class="dieline-svg" viewBox="0 0 1062 1242" xmlns="http://www.w3.org/2000/svg">
      ${
        layers.cutLines
          ? `<path d="M 106,336 L 36,350 L 36,892 L 106,906 L 106,1054 L 118,1066 L 324,1066 L 336,1054 L 336,1136 Q 336,1206 366,1206 L 536,1206 Q 566,1206 566,1136 L 566,1054 L 578,1066 L 784,1066 L 796,1054 L 796,906 L 1026,906 L 1026,336 L 1026,106 Q 1026,36 996,36 L 826,36 Q 796,36 796,106 L 796,188 L 784,176 L 578,176 L 566,188 L 566,336 L 336,336 L 336,188 L 324,176 L 118,176 L 106,188 Z" fill="none" stroke="#D92B6B" stroke-width="1.4"></path>`
          : ''
      }
      ${
        layers.foldLines
          ? `<g stroke="#008B9A" stroke-width="1.1" stroke-dasharray="5 4" fill="none">
        <line x1="106" y1="336" x2="106" y2="906"></line>
        <line x1="336" y1="336" x2="336" y2="906"></line>
        <line x1="566" y1="336" x2="566" y2="906"></line>
        <line x1="796" y1="336" x2="796" y2="906"></line>
        <line x1="106" y1="336" x2="336" y2="336"></line>
        <line x1="566" y1="336" x2="1026" y2="336"></line>
        <line x1="106" y1="906" x2="796" y2="906"></line>
        <line x1="796" y1="106" x2="1026" y2="106"></line>
        <line x1="336" y1="1136" x2="566" y2="1136"></line>
      </g>`
          : ''
      }
      ${
        layers.cropMarks
          ? `<g stroke="#111111" stroke-width="1" fill="none">
        <line x1="16" y1="36" x2="30" y2="36"></line><line x1="36" y1="16" x2="36" y2="30"></line>
        <line x1="1032" y1="36" x2="1046" y2="36"></line><line x1="1026" y1="16" x2="1026" y2="30"></line>
        <line x1="16" y1="1206" x2="30" y2="1206"></line><line x1="36" y1="1212" x2="36" y2="1226"></line>
        <line x1="1032" y1="1206" x2="1046" y2="1206"></line><line x1="1026" y1="1212" x2="1026" y2="1226"></line>
        <line x1="106" y1="16" x2="106" y2="28"></line><line x1="336" y1="16" x2="336" y2="28"></line>
        <line x1="566" y1="16" x2="566" y2="28"></line><line x1="796" y1="16" x2="796" y2="28"></line>
        <line x1="106" y1="1214" x2="106" y2="1226"></line><line x1="336" y1="1214" x2="336" y2="1226"></line>
        <line x1="566" y1="1214" x2="566" y2="1226"></line><line x1="796" y1="1214" x2="796" y2="1226"></line>
      </g>`
          : ''
      }
    </svg>
  </div>
</body>
</html>`;
}

export function downloadStandaloneHtml(
  data: PackagingArtworkData,
  layers: LayerVisibility
): void {
  const html = buildStandaloneDielineHtml(data, layers);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `Dahimbe_Farm_Box_Artwork_${data.volumeId}.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
