// ui/surveyline.js -- the survey's credit and selection, in a line at the corner of the view (forge internal #21, DS-D05).
//
// Contract: createSurveyLine(doc?) -> { el, show(on, words), dispose() }
//   words = { lines: [string, ...], say: string }   (scene/deep/desi.js lineWords: copy/en.later.js deepCosmos)
//
// WHY. DESI DR1 is CC BY 4.0 and its galaxies cover about a third of the sky: a picture of them that does not say whose they are and
// that the dark rest was not observed is both an attribution missing and a lie about the universe. So while scene/deep/desi.js draws
// the points it shows this line, and hides it when they go; the layer, not a panel, decides, so the two can never disagree.
// WHERE. The scale badge's place (css/finishers.css): the top left of the scene area, under the search on a phone. The badge is
// on the Sun's stage only and this line on the Local Group's, so the two never meet. Not a control: nothing to press.
// Its words are read once by a screen reader (role status) as one sentence; the short lines are what the eye reads.

import { loadCss } from './latercss.js';

export function createSurveyLine(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc || !doc.body) return { el: null, show() {}, dispose() {} };
  const el = doc.createElement('div');
  el.className = 'sr-surveyline';
  el.hidden = true;
  const seen = doc.createElement('p');
  seen.className = 'sr-surveyline__lines';
  seen.setAttribute('aria-hidden', 'true');
  const said = doc.createElement('p');
  said.className = 'sr-hidden-text';
  said.setAttribute('role', 'status');
  said.setAttribute('aria-live', 'polite');
  el.append(seen, said);
  doc.body.appendChild(el);
  loadCss('finishers', doc);
  let last = '';
  return {
    el,
    show(on, words) {
      el.hidden = !on || !words;
      if (!on || !words) return;
      const key = words.lines.join('\n');
      if (key !== last) {
        last = key;
        seen.replaceChildren(...words.lines.map((l, i) => {
          const s = doc.createElement('span');
          s.className = i ? 'sr-surveyline__sub' : 'sr-surveyline__head';
          s.textContent = l;
          return s;
        }));
      }
      if (said.textContent !== words.say) said.textContent = words.say;
    },
    dispose() { el.remove(); },
  };
}
