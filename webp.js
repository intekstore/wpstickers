// Joins still WebP frames into one animated WebP. frames: [{data:Uint8Array, ms}]
function animatedWebp(frames, size) {
  const le = (n, b) => Array.from({length: b}, (_, i) => (n >> (8 * i)) & 255);
  const txt = s => [...s].map(c => c.charCodeAt(0));
  const join = a => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length } return o };
  const chunk = (id, body) => join([txt(id), le(body.length, 4), body, body.length % 2 ? [0] : []]);
  const inner = d => { // image chunks of a still WebP
    const out = []; let p = 12;
    while (p + 8 <= d.length) {
      const id = String.fromCharCode(...d.slice(p, p + 4)), n = (d[p+4] | d[p+5] << 8 | d[p+6] << 16 | d[p+7] << 24) >>> 0;
      const end = p + 8 + n + (n % 2);
      if (['ALPH', 'VP8 ', 'VP8L'].includes(id)) out.push(d.slice(p, end));
      p = end;
    }
    return join(out);
  };
  const dim = [...le(size - 1, 3), ...le(size - 1, 3)];
  const body = join([txt('WEBP'), chunk('VP8X', [0x12, 0, 0, 0, ...dim]), chunk('ANIM', [0, 0, 0, 0, 0, 0]),
    ...frames.map(f => chunk('ANMF', join([[0, 0, 0, 0, 0, 0], dim, le(f.ms, 3), [2], inner(f.data)])))]);
  return join([txt('RIFF'), le(body.length, 4), body]);
}
if (typeof module !== 'undefined') module.exports = animatedWebp;
