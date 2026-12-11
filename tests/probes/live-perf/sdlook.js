// Save-Data on (savedata-on.js is put in front): the starter's spacecraft are planets, the chip is there, no model is fetched.
await new Promise((r) => setTimeout(r, 25000));
const s = window.__tree && window.__tree.stage;
const chip = [...document.querySelectorAll('.ui-chip')].find((c) => /spacecraft/i.test(c.textContent || ''));
await cdpShot('savedata');
return { craftInState: s ? [...s.state.hang, ...s.state.orbit].filter((x) => /^craft-/.test(x.o)).length : null, chip: chip ? chip.textContent.trim() + ' ' + Math.round(chip.getBoundingClientRect().height) + 'px' : null, glb: performance.getEntriesByType('resource').filter((r) => /\.glb/.test(r.name)).length, kb: Math.round(performance.getEntriesByType('resource').reduce((t, r) => t + r.transferSize, 0) / 1024) };
