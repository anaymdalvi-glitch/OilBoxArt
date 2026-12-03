export type StudioView = 'dieline' | '3d-preview' | 'specs';

export type PanelId =
  | 'front'
  | 'back'
  | 'left'
  | 'right'
  | 'top-lid'
  | 'bottom-lid'
  | 'glue-flap';

export type BottleVolumeId = '50ml' | '100ml' | '200ml';

export interface VolumePreset {
  id: BottleVolumeId;
  label: string;
  netQtyLabel: string;
  netQtyDetail: string;
  boxDimsCm: string;
  bottleDimsCm: string;
  widthCm: number;
  depthCm: number;
  heightCm: number;
  glueFlapCm: number;
}

export const VOLUME_PRESETS: Record<BottleVolumeId, VolumePreset> = {
  '50ml': {
    id: '50ml',
    label: '50 ml Travel Carton',
    netQtyLabel: 'Net Qty: 50 ml',
    netQtyDetail: '50 ml (Amber Glass)',
    boxDimsCm: '3.8 × 3.8 × 9.6 cm',
    bottleDimsCm: '3.5 × 9.2 cm',
    widthCm: 3.8,
    depthCm: 3.8,
    heightCm: 9.6,
    glueFlapCm: 1.2,
  },
  '100ml': {
    id: '100ml',
    label: '100 ml Standard Carton',
    netQtyLabel: 'Net Qty: 100 ml',
    netQtyDetail: '100 ml (Glass Bottle)',
    boxDimsCm: '4.6 × 4.6 × 11.4 cm',
    bottleDimsCm: '4.3 × 11 cm',
    widthCm: 4.6,
    depthCm: 4.6,
    heightCm: 11.4,
    glueFlapCm: 1.4,
  },
  '200ml': {
    id: '200ml',
    label: '200 ml Apothecary Carton',
    netQtyLabel: 'Net Qty: 200 ml',
    netQtyDetail: '200 ml (Glass Bottle)',
    boxDimsCm: '5.6 × 5.6 × 14.2 cm',
    bottleDimsCm: '5.2 × 13.7 cm',
    widthCm: 5.6,
    depthCm: 5.6,
    heightCm: 14.2,
    glueFlapCm: 1.6,
  },
};

export interface PackagingArtworkData {
  volumeId: BottleVolumeId;
  brandName: string;
  originKicker: string;
  productTitleLine1: string;
  productTitleLine2: string;
  productSubtitle: string;
  netQtyLabel: string;
  netQtyDetail: string;
  ingredients: string;
  howToApply: string;
  fromOurFarm: string;
  storage: string;
  bottomAddressLine1: string;
  bottomAddressLine2: string;
  backAddressLine1: string;
  backAddressLine2: string;
  backAddressLine3: string;
  safetyNotice: string;
}

export const DEFAULT_ARTWORK_DATA: PackagingArtworkData = {
  volumeId: '100ml',
  brandName: 'Dahimbe Farm',
  originKicker: 'Small-Batch • Ratnagiri',
  productTitleLine1: 'Herbal',
  productTitleLine2: 'Hair Oil',
  productSubtitle: 'Pure Botanical Infusion',
  netQtyLabel: 'Net Qty: 100 ml',
  netQtyDetail: '100 ml (Glass Bottle)',
  ingredients:
    'Pure coconut oil, fresh hibiscus leaves, curry leaves, and fenugreek (methi).',
  howToApply:
    'Gently massage into hair roots twice a week. Leave on for at least an hour or overnight before washing.',
  fromOurFarm:
    'Slow-infused in small batches using farm-grown botanicals and pure coconut oil for natural daily scalp and hair nourishment.',
  storage:
    'Store in a cool, dry place away from direct sunlight. Keep cap tightly closed after use.',
  bottomAddressLine1: 'Village Dahimbe, Tal. Mandangad',
  bottomAddressLine2: 'Dist. Ratnagiri – 415203',
  backAddressLine1: 'Dahimbe Farm, Village Dahimbe,',
  backAddressLine2: 'Taluka Mandangad,',
  backAddressLine3: 'Dist. Ratnagiri – 415203',
  safetyNotice: 'For External Use Only',
};

export interface LayerVisibility {
  cutLines: boolean;
  foldLines: boolean;
  cropMarks: boolean;
  specHeader: boolean;
  panelGuides: boolean;
}

export const DEFAULT_LAYERS: LayerVisibility = {
  cutLines: true,
  foldLines: true,
  cropMarks: true,
  specHeader: true,
  panelGuides: false,
};

export const PANEL_METADATA: Record<
  PanelId,
  {
    name: string;
    dimensions100ml: string;
    surface: string;
    description: string;
  }
> = {
  front: {
    name: 'Front Display Panel',
    dimensions100ml: '4.6 × 11.4 cm (230 × 570 px)',
    surface: 'Emerald Radial Ink · Gold Foil Rule',
    description: 'Primary retail face featuring crest mark, product title, and net quantity.',
  },
  back: {
    name: 'Back Panel',
    dimensions100ml: '4.6 × 11.4 cm (230 × 570 px)',
    surface: 'Warm Parchment · Deep Forest Text',
    description: 'Product details, full botanical ingredient disclosure, and grower address.',
  },
  left: {
    name: 'Left Side Panel',
    dimensions100ml: '4.6 × 11.4 cm (230 × 570 px)',
    surface: 'Warm Parchment · Gold Hairline Rules',
    description: 'Ingredients list, application ritual instructions, and external use notice.',
  },
  right: {
    name: 'Right Side Panel',
    dimensions100ml: '4.6 × 11.4 cm (230 × 570 px)',
    surface: 'Warm Parchment · Gold Hairline Rules',
    description: 'Small-batch infusion story, storage guidance, and bottle quantity detail.',
  },
  'top-lid': {
    name: 'Top Tuck Lid',
    dimensions100ml: '4.6 × 4.6 cm (230 × 230 px)',
    surface: 'Emerald Radial Ink · Centered Crest',
    description: 'Top closure panel with centered Dahimbe Farm emblem and 1.4 cm tuck tongue.',
  },
  'bottom-lid': {
    name: 'Bottom Tuck Lid',
    dimensions100ml: '4.6 × 4.6 cm (230 × 230 px)',
    surface: 'Emerald Radial Ink · Origin Address',
    description: 'Base closure panel carrying Mandangad, Ratnagiri farm origin coordinates.',
  },
  'glue-flap': {
    name: 'Side Glue Flap',
    dimensions100ml: '1.4 × 11.4 cm (70 × 570 px)',
    surface: 'Unprinted Matte Board (#F7F7F5)',
    description: 'Unvarnished adhesive seam tab with tapered 14 px lead-in edges.',
  },
};

export const HOTLINKED_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBRvoBKU2t9Gm_HfYyrkzxHoYOrRp1_Kc8q_Z5GFTl_DXKP3P3APBNDD_erKlmk80z7eOPRVEj5tlfk_ZkrFsGoMUb4LGdvEKc6I8r63KtGjLBNwOB4ls5-qdOX4UM4Ms40lrO-ruezmu-XAjnoggBaKrcHYTZt2ff0gkdhnq35fkQsOYJ_9hlB_7sQ7eCspJit2QvQYKCHnylNMJzjK-d5dU3dMJUWH9-PDmY2dzlxuUpciwETzOCQAYzpNLE';
