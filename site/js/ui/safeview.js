// ui/safeview.js -- turning the commercial-safe view on and off (data/safe.js says what it leaves out and why).
//
// Loaded on first use: the share sheet's row, srMap.safe (ui/mapapi.js), or an address with ?safe=1 (main.js).
// Most of what the view leaves out is read by the scene each frame (data/safe.js hides()); the one thing that is a
// visitor's own setting, the What to show layer of upcoming launches (Launch Library 2, no licence), is switched here
// and put back as it was when the view is turned off. A model not cleared for paid use already on screen stays until that object is
// opened again; every one placed after the switch is left out.
//
// Contract: applySafe(ctx, on) -> on

import { setSafe, safeOn, SAFE } from '../data/safe.js';

let before = null; // {layerId: wasOn} while the view is on

export function applySafe(ctx, on) {
  const next = setSafe(on);
  const canLayers = ctx && typeof ctx.setLayerOn === 'function' && typeof ctx.isLayerOn === 'function';
  if (next && canLayers && !before) {
    before = {};
    for (const id of SAFE.layers) { before[id] = !!ctx.isLayerOn(id); if (before[id]) ctx.setLayerOn(id, false); }
  } else if (!next && before) {
    if (canLayers) for (const [id, was] of Object.entries(before)) if (was) ctx.setLayerOn(id, true);
    before = null;
  }
  return safeOn();
}
