// scroll to the source link that was dead and picture it with a ring round it
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await wait(1200);
document.querySelectorAll('[data-sr-consent-dialog], .sr-consent, dialog[open]').forEach((d) => d.remove && d.remove());
const pat = new URLSearchParams(location.search).get('link') || '';
const a = [...document.querySelectorAll('a[href]')].find((x) => x.origin !== location.origin && (x.href.includes(pat) || decodeURIComponent(x.href).includes(pat)));
if (a) { a.closest('details') && (a.closest('details').open = true); a.scrollIntoView({ block: 'center' }); a.style.outline = '3px solid #ff9f43'; a.style.outlineOffset = '3px'; }
await wait(800); await window.cdpShot('link');
return { found: !!a, href: a ? a.href : '' };
