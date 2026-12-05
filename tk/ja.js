// Japanese helpers: content is written as 漢字[かな] so every kanji word carries its reading.
// From that we get the plain display text, a romaji line, and answer checking that accepts kana, romaji or kanji.
const JA = (() => {
  const T = { あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o', か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go', さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo', た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do', な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no', は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho', ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po', ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo', ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'n', ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゔ: 'vu' };
  const Y = { ゃ: 'ya', ゅ: 'yu', ょ: 'yo' };
  const kata = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  function kana2ro(s) {
    s = kata(s); let out = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i], n = s[i + 1];
      if (c === 'っ') { const nx = kana2ro(s.slice(i + 1, i + 3)); out += nx.startsWith('ch') ? 't' : nx[0] && /[bcdfghjkmpqrstvwxz]/.test(nx[0]) ? nx[0] : ''; continue; }
      if (c === 'ー') { const m = out.match(/[aeiou](?=[^aeiou]*$)/); out += m ? m[0] : ''; continue; }
      if (T[c] && n && Y[n] && /[きぎしじちぢにひびぴみり]/.test(c)) { const b = T[c]; out += /^(shi|chi|ji)$/.test(b) ? b.slice(0, -1) + Y[n].slice(1) : b.slice(0, -1) + Y[n]; i++; continue; }
      if ((c === 'ふ' || c === 'ヴ') && n && /[ぁぃぇぉ]/.test(n)) { out += 'f' + T[n]; i++; continue; }
      if (c === 'て' && n === 'ぃ') { out += 'ti'; i++; continue; }
      out += T[c] != null ? T[c] : c;
    }
    return out;
  }
  const READ = {}, WREAD = {}, SEGS = {}; let WK = [];
  const KAN = /([㐀-鿿々〆ヶ〇]+)\[([^\]]+)\]/g, JP = /[぀-ヿ㐀-鿿]/;
  // "切符[きっぷ] を ください" → display "切符をください", reading "きっぷ を ください", words ["切符","を","ください"]
  function prep(s) {
    if (typeof s !== 'string' || !(s.includes('[') || /[぀-ヿ]/.test(s))) return s;
    s.replace(KAN, (_, k, r) => { WREAD[k] = r; });
    const chunks = s.trim().split(/ +/), disp = chunks.map((c) => c.replace(KAN, '$1')).join('').replace(/ /g, ''), rd = chunks.map((c) => c.replace(KAN, '$2')).join(' ');
    READ[disp] = rd; SEGS[disp] = chunks.map((c) => c.replace(KAN, '$1')); return disp;
  }
  function walk(o) { if (Array.isArray(o)) { o.forEach((v, i) => (typeof v === 'string' ? (o[i] = prep(v)) : walk(v))); return; } if (o && typeof o === 'object') for (const k in o) { const v = o[k]; if (typeof v === 'string') o[k] = prep(v); else if (typeof v === 'object') walk(v); } }
  function frames(F) { for (const k in F) F[k] = F[k].map((f) => (typeof f === 'string' ? f.split(' | ').map((p, i) => (i === 2 ? p.split(',').map(prep).join(',') : p.split('___').map((x) => prep(x.trim()) || '').join('___'))).join(' | ') : f)); }
  function done() { WK = Object.keys(WREAD).sort((a, b) => b.length - a.length); }
  const toKana = (s) => { if (READ[s]) return READ[s].replace(/ /g, ''); for (const k of WK) if (s.includes(k)) s = s.split(k).join(WREAD[k]); return s; };
  const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('ja', { granularity: 'word' }) : null;
  const parts = (s) => (seg ? [...seg.segment(s)].map((x) => [x.segment, x.isWordLike]) : s.split(/([、。？！\s]+)/).map((x) => [x, /\S/.test(x) && !/^[、。？！]+$/.test(x)]));
  const PART = { は: 'wa', へ: 'e', を: 'o' };
  const punc = (w) => w.replace(/・/g, ' / ').replace(/[、]/g, ',').replace(/[。]/g, '.').replace(/[？]/g, '?').replace(/[！]/g, '!').replace(/[「」『』]/g, '"').replace(/[～〜]/g, '~');
  function ro(s) { // romaji line, words spaced
    if (!s) return '';
    if (READ[s]) return READ[s].split(' ').map((w) => { const m = w.match(/^(.*?)([、。？！]*)$/); return (PART[m[1]] || punc(kana2ro(m[1]))) + punc(m[2]); }).join(' ').replace(/ ([,.?!])/g, '$1');
    return parts(s).map(([w, isw]) => (isw ? PART[w] || kana2ro(toKana(w)) : w.replace(/[、]/g, ',').replace(/[。]/g, '.').replace(/[？]/g, '?').replace(/[！]/g, '!').replace(/[「」『』]/g, '"').replace(/[～〜]/g, '~').replace(/\s+/g, ' '))).join(' ').replace(/ ([,.?!])/g, '$1').replace(/\s+/g, ' ').replace(/" /g, '"').trim();
  }
  function nrm(s) { // for comparing what someone typed with an answer
    s = (s || '').normalize('NFKC').toLowerCase(); s = toKana(s); s = kana2ro(s);
    return s.replace(/[^a-z0-9㐀-鿿]/g, '').replace(/wo/g, 'o').replace(/ou|oo/g, 'o').replace(/uu/g, 'u').replace(/aa/g, 'a').replace(/ii/g, 'i').replace(/ee|ei/g, 'e').replace(/nn/g, 'n').replace(/m(?=[bp])/g, 'n');
  }
  function lev(a, b) { const m = a.length, n = b.length; if (!m || !n) return Math.max(m, n); let p = [...Array(n + 1).keys()]; for (let i = 1; i <= m; i++) { const q = [i]; for (let j = 1; j <= n; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[n]; }
  const close = (n, answer) => { if (answer.includes('___')) { const ps = answer.split('___').map(nrm).filter(Boolean); let at = 0; return !!n && ps.every((p) => { const i = n.indexOf(p, at); if (i < 0) return false; at = i + p.length; return true; }); } const t = nrm(answer); if (!n || !t) return false; return 1 - lev(n, t) / Math.max(n.length, t.length) >= 0.72; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const words = (s) => (SEGS[s] ? SEGS[s].map((w) => { const m = w.match(/^(.*?)([、。？！「」]*)$/); return (m[1] ? `<span class="w" data-w="${esc(m[1])}">${esc(m[1])}</span>` : '') + esc(m[2]); }).join('') : parts(s).map(([w, isw]) => (isw ? `<span class="w" data-w="${esc(w)}">${esc(w)}</span>` : esc(w))).join(''));
  return { prep, walk, frames, done, SEGS, ro, nrm, close, words, kana2ro, READ, WREAD };
})();
