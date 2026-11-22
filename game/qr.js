/* qr.js — draws the Power Law QR code as an SVG string.
 * Uses the qrcode-generator library (loaded from cdnjs) only to compute the QR modules; the
 * styling (rounded corner markers with a blue centre, logo in the middle) is drawn here.
 * The logo covers a small centre area, so error correction level H (30%) is used.
 * Generated in the browser: no QR web service ever sees the link.
 */
(function (root) {
  'use strict';

  function modules(text, ecc) {
    if (typeof root.qrcode !== 'function') throw new Error('QR library not loaded');
    const qr = root.qrcode(0, ecc);
    qr.addData(text, 'Byte');
    qr.make();
    const n = qr.getModuleCount();
    return { n, dark: (r, c) => qr.isDark(r, c) };
  }

  // Bars icon (the game's logo), drawn in a box of size s at (x, y).
  function logoBars(x, y, s, color) {
    const w = s * 0.16, gap = s * 0.06, base = y + s * 0.86;
    const heights = [0.22, 0.38, 0.56, 0.78];
    let left = x + (s - (4 * w + 3 * gap)) / 2;
    return heights.map((h) => {
      const r = `<rect x="${left.toFixed(2)}" y="${(base - s * h).toFixed(2)}" width="${w.toFixed(2)}" height="${(s * h).toFixed(2)}" rx="${(w * 0.3).toFixed(2)}" fill="${color}"/>`;
      left += w + gap;
      return r;
    }).join('');
  }

  /**
   * svg(text, options) → SVG markup.
   * options: size (px, default 320), fg, bg, accent (colors), logo (default true), margin (modules, default 4),
   *          title (accessible name)
   */
  function svg(text, options) {
    const o = Object.assign({ size: 320, fg: '#0b0b0b', bg: '#ffffff', accent: '#2a78d6', logo: true, margin: 4, style: 'square', dot: 0.5, title: 'QR code' }, options || {});
    const m = modules(text, o.logo ? 'H' : 'M');
    const n = m.n, M = o.margin, total = n + 2 * M;
    const finders = [[0, 0], [0, n - 7], [n - 7, 0]];
    const inFinder = (r, c) => finders.some(([fr, fc]) => r >= fr && r < fr + 7 && c >= fc && c < fc + 7);
    let L = o.logo ? Math.max(5, Math.round(n * 0.2)) : 0;
    if (L % 2 === 0) L += 1;
    const l0 = Math.floor((n - L) / 2);
    const inLogo = (r, c) => o.logo && r >= l0 && r < l0 + L && c >= l0 && c < l0 + L;

    const parts = [];
    parts.push(`<rect width="${total}" height="${total}" rx="${(total * 0.04).toFixed(2)}" fill="${o.bg}"/>`);
    // data modules: plain squares (merged into one path) scan most reliably; 'dots' looks softer but
    // some decoders miss it, so it isn't the default
    let d = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (!m.dark(r, c) || inFinder(r, c) || inLogo(r, c)) continue;
        if (o.style === 'dots') {
          const R = o.dot;
          d += `M${(c + M + 0.5).toFixed(2)} ${(r + M + 0.5 - R).toFixed(3)}a${R} ${R} 0 1 1 0 ${2 * R}a${R} ${R} 0 1 1 0-${2 * R}z`;
        } else {
          d += `M${c + M} ${r + M}h1v1h-1z`;
        }
      }
    }
    parts.push(`<path d="${d}" fill="${o.fg}" shape-rendering="crispEdges"/>`);
    // finder patterns: rounded ring + accent centre
    for (const [fr, fc] of finders) {
      const x = fc + M, y = fr + M;
      parts.push(`<path fill-rule="evenodd" fill="${o.fg}" d="M${x + 1.6} ${y}h3.8a1.6 1.6 0 0 1 1.6 1.6v3.8a1.6 1.6 0 0 1-1.6 1.6h-3.8a1.6 1.6 0 0 1-1.6-1.6v-3.8a1.6 1.6 0 0 1 1.6-1.6z M${x + 1.9} ${y + 1}h3.2a0.9 0.9 0 0 1 0.9 0.9v3.2a0.9 0.9 0 0 1-0.9 0.9h-3.2a0.9 0.9 0 0 1-0.9-0.9v-3.2a0.9 0.9 0 0 1 0.9-0.9z"/>`);
      parts.push(`<rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="0.8" fill="${o.accent}"/>`);
    }
    // logo
    if (o.logo) {
      const x = l0 + M, y = l0 + M;
      parts.push(`<rect x="${x + 0.15}" y="${y + 0.15}" width="${L - 0.3}" height="${L - 0.3}" rx="${(L * 0.22).toFixed(2)}" fill="${o.accent}"/>`);
      parts.push(logoBars(x + L * 0.14, y + L * 0.12, L * 0.72, o.bg));
    }
    const t = String(o.title).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${o.size}" height="${o.size}" role="img" aria-label="${t}" shape-rendering="geometricPrecision"><title>${t}</title>${parts.join('')}</svg>`;
  }

  // The public address of the game page (no query or hash). `seed` adds ?seed= so the scanner gets the same deals.
  function gameUrl(seed) {
    // A configured public address wins (needed when the page runs inside a host that frames it).
    const configured = root.POWER_LAW_PUBLIC_URL;
    const u = new URL(configured || root.location.href);
    u.hash = '';
    u.search = '';
    if (!configured) u.pathname = u.pathname.replace(/qr\.html$/, '').replace(/index\.html$/, '');
    if (seed) u.searchParams.set('seed', seed);
    return u.toString();
  }

  const isLocal = () => !root.POWER_LAW_PUBLIC_URL && (root.location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(root.location.hostname));

  root.PowerLawQR = { svg, gameUrl, isLocal };
})(typeof window !== 'undefined' ? window : this);
