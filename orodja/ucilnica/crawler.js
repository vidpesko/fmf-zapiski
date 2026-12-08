// Učilnica FMF crawler: runs inside a logged-in tab of https://ucilnica.fmf.uni-lj.si
// Collects every file of the chosen courses and downloads ONE zip:
//   ucilnica-<YYYY-MM-DD>.zip  =  manifest.json + files/<courseId>/<n>__<filename>
// organize.py then sorts the files into Matematika/<Predmet>/<Kategorija>/.
// Usage (in page): window.UCL_COURSES = [2,3]  (optional, default = all enrolled); then paste this file.
(() => {
  const S = window.__ucl = { status: 'starting', log: [], files: 0, bytes: 0, errors: [] };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const DELAY = 250; // ms between requests (be gentle with the server)
  const call = async (m, a) => {
    const r = await fetch(`/lib/ajax/service.php?sesskey=${M.cfg.sesskey}&info=${m}`,
      { method: 'POST', body: JSON.stringify([{ index: 0, methodname: m, args: a }]) });
    const j = (await r.json())[0]; if (j.error) throw new Error(m + ': ' + j.exception.message); return j.data;
  };
  const getDoc = async url => { await sleep(DELAY); const r = await fetch(url); return { doc: new DOMParser().parseFromString(await r.text(), 'text/html'), url: r.url }; };
  const text = el => { if (!el) return ''; el = el.cloneNode(true); el.querySelectorAll('script,style,.sr-only,.accesshide').forEach(x => x.remove()); el.querySelectorAll('br,p,div,li,h1,h2,h3,h4,h5,tr').forEach(x => x.append('\n')); return el.textContent.replace(/[ \t\u00a0]+/g, ' ').replace(/ *\n[ \n]*/g, '\n').trim(); };
  const fileLinks = (root) => [...new Set([...root.querySelectorAll('a[href*="pluginfile.php"], img[src*="pluginfile.php"]')]
      .map(a => (a.href || a.src).split('?')[0]))]
      .filter(u => !/\/user\/icon|\/theme\/|\/core_admin\/|\/f[12]$/.test(u));
  const nameFromUrl = u => decodeURIComponent(u.split('/').pop());

  // ---- tiny store-only zip writer (UTF-8 names) ----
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
    c.setUint32(42, offset, true); central.push(c, nb);
    offset += 30 + nb.length + data.length;
  };
  const zipBlob = () => {
    const size = central.reduce((s, p) => s + p.byteLength, 0), n = central.length / 2;
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, n, true); e.setUint16(10, n, true); e.setUint32(12, size, true); e.setUint32(16, offset, true);
    return new Blob([...parts, ...central, e], { type: 'application/zip' });
  };

  const seen = new Map(); // url -> zip path (same file linked twice is stored once)
  let n = 0;
  const grab = async (courseId, url, hintName) => {
    if (seen.has(url)) return seen.get(url);
    await sleep(DELAY);
    const r = await fetch(url);
    if (!r.ok) { S.errors.push(`${r.status} ${hintName || nameFromUrl(url)}`); return null; }
    const data = new Uint8Array(await r.arrayBuffer());
    const fname = (hintName || nameFromUrl(r.url.split('?')[0])).replace(/[\/\\:*?"<>|]/g, '-');
    const path = `files/${courseId}/${++n}__${fname}`;
    zipAdd(path, data); seen.set(url, path); S.files++; S.bytes += data.length;
    return path;
  };

  const run = async () => {
    const all = (await call('core_course_get_enrolled_courses_by_timeline_classification',
      { classification: 'all', limit: 0, offset: 0, sort: 'fullname' })).courses;
    const want = window.UCL_COURSES || all.map(c => c.id);
    const manifest = { site: location.origin, fetched: new Date().toISOString(), courses: [] };
    for (const c of all.filter(c => want.includes(c.id))) {
      S.status = `course ${c.fullname}`;
      const st = JSON.parse(await call('core_courseformat_get_state', { courseid: c.id }));
      const course = { id: c.id, fullname: c.fullname, shortname: c.shortname, sections: [] };
      // course page: section summaries + labels (text & media areas)
      const { doc: cdoc } = await getDoc(`/course/view.php?id=${c.id}`);
      for (const sec of st.section) {
        const sEl = cdoc.querySelector(`[data-id="${sec.id}"][data-for="section"], #section-${sec.number}`);
        const s = { number: sec.number, title: sec.title, summary: text(sEl && sEl.querySelector('.summarytext, .summary')), items: [] };
        for (const sf of fileLinks(sEl ? (sEl.querySelector('.summarytext, .summary') || document.createElement('div')) : document.createElement('div'))) {
          const p = await grab(c.id, sf); if (p) s.items.push({ type: 'summaryfile', name: nameFromUrl(sf), files: [{ path: p, name: nameFromUrl(sf) }] });
        }
        for (const cmid of sec.cmlist) {
          const cm = st.cm.find(x => x.id == cmid); if (!cm) continue;
          const it = { cmid: cm.id, type: cm.module, modname: cm.modname, name: cm.name, files: [] };
          S.status = `${c.shortname}: ${cm.name}`;
          try {
            if (cm.module === 'resource') {
              const p = await grab(c.id, `/mod/resource/view.php?id=${cm.id}&redirect=1`);
              if (p) it.files.push({ path: p, name: p.split('__').slice(1).join('__') });
            } else if (cm.module === 'folder') {
              const { doc } = await getDoc(`/mod/folder/view.php?id=${cm.id}`);
              for (const u of fileLinks(doc.querySelector('[role=main]') || doc)) {
                const sub = decodeURIComponent((u.split('/mod_folder/content/')[1] || '').split('/').slice(1).join('/')) || nameFromUrl(u);
                const p = await grab(c.id, u); if (p) it.files.push({ path: p, name: sub });
              }
            } else if (cm.module === 'url') {
              const { doc } = await getDoc(`/mod/url/view.php?id=${cm.id}&forceview=1`);
              const a = [...(doc.querySelector('[role=main]') || doc).querySelectorAll('a[href]')].find(a => !a.href.startsWith(location.origin));
              it.url = a ? a.href : null;
            } else if (cm.module === 'label') {
              const el = cdoc.querySelector(`#module-${cm.id}`);
              it.text = text(el);
              for (const u of fileLinks(el || document.createElement('div'))) { const p = await grab(c.id, u); if (p) it.files.push({ path: p, name: nameFromUrl(u) }); }
            } else if (cm.module === 'forum') {
              const { doc } = await getDoc(`/mod/forum/view.php?id=${cm.id}`);
              const ds = [...new Set([...doc.querySelectorAll('a[href*="discuss.php?d="]')].map(a => a.href.split('#')[0]))];
              it.posts = []; const seenPosts = new Set();
              for (const d of ds) {
                const { doc: dd } = await getDoc(d);
                let posts = [...dd.querySelectorAll('[data-region="post"]')]; if (!posts.length) posts = [...dd.querySelectorAll('.forumpost')];
                for (const post of posts) {
                  const pid = post.getAttribute('data-post-id') || post.id || text(post).slice(0, 200);
                  if (seenPosts.has(pid)) continue; seenPosts.add(pid);
                  const subj = text(post.querySelector('[data-region-content="forum-post-core-subject"], .subject, h3, h4'));
                  const time = post.querySelector('time'); const body = post.querySelector('.post-content-container, .posting');
                  const files = [];
                  for (const u of fileLinks(post)) { const p = await grab(c.id, u); if (p) files.push({ path: p, name: nameFromUrl(u) }); }
                  it.posts.push({ subject: subj, time: time ? time.getAttribute('datetime') : '', text: text(body), files });
                  it.files.push(...files);
                }
              }
            } else if (!['choice', 'quiz', 'feedback', 'attendance', 'zoom', 'bigbluebuttonbn'].includes(cm.module)) {
              // page, assign, book, ... : keep the text and any attached files
              const { doc } = await getDoc(`/mod/${cm.module}/view.php?id=${cm.id}`);
              const main = doc.querySelector('[role=main]') || doc.body;
              it.text = text(main.querySelector('.activity-description, #intro, .box.generalbox, .no-overflow') || main);
              for (const u of fileLinks(main)) { const p = await grab(c.id, u); if (p) it.files.push({ path: p, name: nameFromUrl(u) }); }
            }
          } catch (e) { S.errors.push(`${c.shortname}/${cm.name}: ${e.message}`); }
          s.items.push(it);
        }
        course.sections.push(s);
      }
      manifest.courses.push(course);
    }
    zipAdd('manifest.json', new TextEncoder().encode(JSON.stringify(manifest, null, 1)));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(zipBlob()); a.download = `ucilnica-${manifest.fetched.slice(0, 10)}.zip`;
    document.body.appendChild(a); a.click();
    S.status = `done: ${a.download}`;
  };
  run().catch(e => { S.status = 'failed: ' + e.message; });
  return 'started';
})();
