// Prenos mape OneDrive/SharePoint (povezava z učilnice), npr. Algebra: "POVEZAVA NA ZAPISKE Z VAJ".
// Zaženi v zavihku, kjer je mapa odprta (vid prijavljen z UL računom). Nastavi pred zagonom:
//   window.OD = { course: 'Algebra 1', section: 'Vaje', name: 'Gradivo za ŠTUDENTE (ALG 1)',
//                 web: '/personal/<oseba>', root: '/personal/<oseba>/Documents/<pot do mape>', videos: false }
// Rezultat: onedrive-<datum>.zip v istem formatu kot crawler.js (manifest.partial = true),
// organize.py ga razvrsti enako, Učilnica.md pa pusti pri miru.
(() => {
  const C = window.OD, S = window.__od = { status: 'starting', files: 0, bytes: 0, errors: [] };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const crcT = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c; });
  const crc32 = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = crcT[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
  const parts = [], central = []; let offset = 0;
  const zipAdd = (name, data) => {
    const nb = new TextEncoder().encode(name), crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true);
    h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nb.length, true);
    parts.push(h, nb, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nb.length, true);
    c.setUint32(42, offset, true); central.push(c, nb); offset += 30 + nb.length + data.length;
  };
  const zipBlob = () => {
    const size = central.reduce((s, p) => s + p.byteLength, 0), n = central.length / 2;
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, n, true); e.setUint16(10, n, true); e.setUint32(12, size, true); e.setUint32(16, offset, true);
    return new Blob([...parts, ...central, e], { type: 'application/zip' });
  };
  const list = async p => (await fetch(`${C.web}/_api/web/GetFolderByServerRelativePath(decodedurl='${encodeURIComponent(p.replace(/'/g, "''"))}')?$expand=Files,Folders`,
    { headers: { Accept: 'application/json;odata=nometadata' } })).json();
  const run = async () => {
    const found = [];
    const walk = async p => { const j = await list(p); for (const f of j.Files) found.push({ rel: p.slice(C.root.length + 1), f }); for (const d of j.Folders) await walk(p + '/' + d.Name); };
    await walk(C.root);
    const item = { type: 'folder', modname: 'OneDrive', name: C.name, url: location.href.split('?')[0], files: [] };
    let n = 0;
    for (const { rel, f } of found) {
      if (!C.videos && /\.(mp4|mov|mkv|avi)$/i.test(f.Name)) continue;
      S.status = f.Name; await sleep(250);
      const r = await fetch(`${C.web}/_api/web/GetFileByServerRelativePath(decodedurl='${encodeURIComponent(f.ServerRelativeUrl.replace(/'/g, "''"))}')/$value`);
      if (!r.ok) { S.errors.push(`${r.status} ${f.Name}`); continue; }
      const data = new Uint8Array(await r.arrayBuffer());
      const path = `files/od/${++n}__${f.Name}`; zipAdd(path, data);
      item.files.push({ path, name: (rel ? rel + '/' : '') + f.Name }); S.files++; S.bytes += data.length;
    }
    const manifest = { site: location.origin, fetched: new Date().toISOString(), partial: true,
      courses: [{ id: 0, fullname: C.course, sections: [{ number: 0, title: C.section, items: [item] }] }] };
    zipAdd('manifest.json', new TextEncoder().encode(JSON.stringify(manifest, null, 1)));
    const a = document.createElement('a'); a.href = URL.createObjectURL(zipBlob());
    a.download = `onedrive-${manifest.fetched.slice(0, 10)}.zip`; document.body.appendChild(a); a.click();
    S.status = 'done: ' + a.download;
  };
  run().catch(e => { S.status = 'failed: ' + e.message; });
  return 'started';
})();
