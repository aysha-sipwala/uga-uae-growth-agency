window.__io = null;
window.IntersectionObserver = function (cb) { var s = { cb: cb, targets: [] }; this.observe = function (t) { s.targets.push(t); if (s.targets.length === 2 && s.targets.every(function (el) { return el.classList.contains('formcard'); })) window.__io = s; }; this.unobserve = function () { }; this.disconnect = function () { }; };
