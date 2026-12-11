// Prepended to the flow probe for one run: the browser says Save-Data before the app reads it.
try { Object.defineProperty(navigator, 'connection', { configurable: true, value: { saveData: true, effectiveType: '4g', addEventListener() {} } }); } catch (e) { }
