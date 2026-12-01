// Every stop of the trips named in window.__trips (the page's ?trips=), the scene alone, drawn once at 3200 x 1800.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (fn, ms, what) => { const t = Date.now(); while (!fn()) { if (Date.now() - t > ms) throw new Error('timed out: ' + what); await sleep(250); } };
await until(() => window.__srLayersReady === true && window.spaceRadar, 400000, 'the layers');
const sr = window.spaceRadar; if (sr.loadAfterFirstVisit) await sr.loadAfterFirstVisit().catch(() => {}); for (const k of ['wantNebulae', 'wantDeep']) try { if (sr[k]) await sr[k](); } catch (e) { console.warn(k, e); }
await sleep(6000); const { TOURS } = await import(new URL('js/data/tours.js', location.href).href); const out = [];
for (const id of new URLSearchParams(location.search).get('trips').split(',')) { const tour = TOURS.find((t) => t.id === id); if (!tour) { out.push({ id, error: 'no such trip' }); continue; }
  let plan; try { plan = await sr.trip.start(id); await until(() => sr.trip.state.phase === 'intro', 60000, id + ' intro'); } catch (e) { out.push({ id, error: String(e.message) }); continue; }
  const gone = new Set((plan.dropped || []).map((d) => d.id)), kept = tour.stops.filter((s) => !gone.has(s.id));
  for (let i = 0; i < kept.length; i++) { const row = { id, stop: kept[i].id }; try { sr.trip.jumpTo(i); sr.trip.play(); const t0 = Date.now(); await until(() => { const st = sr.trip.state; if (st.phase === 'flight' && Date.now() - t0 > 15000 && sr.cameraRig.finishFlight) sr.cameraRig.finishFlight(); return (st.phase === 'settle' || st.phase === 'dwell') && st.index === i; }, 120000, 'stop ' + kept[i].id); sr.trip.pause(); await sleep(9000);
    if (sr.viewShift) sr.viewShift.update = () => {}; if (sr.camera.clearViewOffset) sr.camera.clearViewOffset(); const f = sr.rendererApi.renderTo(3200, 1800); row.stage = sr.stage && sr.stage.worldId; row.shot = `${id}--${kept[i].id}`; let im = document.getElementById('__still'); if (!im) { im = document.createElement('img'); im.id = '__still'; im.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647;background:black'; document.body.append(im); } im.src = f.toDataURL('image/png'); await im.decode(); await window.cdpShot(row.shot); im.remove(); } catch (e) { row.error = String(e && e.message); } out.push(row); }
  try { sr.trip.stop('leave'); } catch (e) { console.warn(e); } await sleep(2500); }
return out;
