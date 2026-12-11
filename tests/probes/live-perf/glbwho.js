// Who fetches the tree builder's models and maps: the stack of every .glb and /tex/ fetch.
const seen = [];
const of = window.fetch;
window.fetch = function (u, o) { const s = String(u && u.url ? u.url : u); if (/\.glb|\/tex\//.test(s)) seen.push([Math.round(performance.now()), s.split('/').slice(-2).join('/'), String(new Error().stack).split('\n').slice(2, 12).map((l) => l.trim().replace(/https?:\/\/[^/]+/, '')).join(' <- ')]); return of.apply(this, arguments); };
const OI = window.Image; // TextureLoader uses an <img>
const setSrc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
Object.defineProperty(HTMLImageElement.prototype, 'src', { set(v) { if (/\/tex\//.test(String(v))) seen.push([Math.round(performance.now()), String(v).split('/').slice(-2).join('/'), String(new Error().stack).split('\n').slice(2, 12).map((l) => l.trim().replace(/https?:\/\/[^/]+/, '')).join(' <- ')]); setSrc.set.call(this, v); }, get() { return setSrc.get.call(this); }, configurable: true });
await new Promise((r) => setTimeout(r, 15000));
return { seen, tab: document.querySelector('[role=tab][aria-selected=true]') && document.querySelector('[role=tab][aria-selected=true]').textContent, tiles: [...document.querySelectorAll('.tb__tile')].filter((t) => t.getBoundingClientRect().height > 0).map((t) => t.dataset.id).slice(0, 30) };
