// pages/cameras.js -- /cameras/ (scripts/seo_cameras.py): a camera's picture, from its publisher's own address, when the visitor asks. No words here.
export const address = (src, ms) => `${src}?t=${Math.floor(ms / 60000)}`; // one ask a minute at most
export function boot(doc = document) {
  for (const b of doc.querySelectorAll('[data-show]')) {
    const card = b.closest('section'), box = card.querySelector('[data-cam]'), failed = card.querySelector('[data-failed]');
    b.hidden = false;
    b.addEventListener('click', () => {
      const i = doc.createElement('img'); i.referrerPolicy = 'no-referrer'; i.alt = card.querySelector('h2').textContent; failed.hidden = true;
      i.onerror = () => { box.replaceChildren(); failed.hidden = false; };
      i.src = address(box.dataset.cam, Date.now()); box.replaceChildren(i);
    });
  }
}
if (typeof document !== 'undefined') boot();
