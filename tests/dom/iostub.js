window.__io = null;
window.IntersectionObserver = function (cb) { var s = { cb: cb, targets: [] }; this.observe = function (t) { s.targets.push(t); if (t.classList && t.classList.contains('formcard')) window.__io = s; }; this.unobserve = function () { }; this.disconnect = function () { }; };
