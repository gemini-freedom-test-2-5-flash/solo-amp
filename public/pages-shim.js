(function () {
  const STORAGE_KEY = "solo_amp_presets_v1";
  const SEED_DATA = [
  {
    "id": "f9fa1220",
    "name": "Platinum Pulse",
    "created_at": "2026-12-20 05:07:03 UTC",
    "bpm": 118,
    "skin": "audion",
    "synth": {
      "wave": "sawtooth",
      "cutoff": 2600,
      "res": 4.5,
      "delay": 28
    },
    "pattern": {
      "lead": [
        1,
        0,
        1,
        0,
        0,
        1,
        0,
        1,
        1,
        0,
        0,
        1,
        0,
        1,
        1,
        0
      ],
      "bass": [
        1,
        0,
        0,
        1,
        0,
        0,
        1,
        0,
        1,
        0,
        1,
        0,
        0,
        1,
        0,
        1
      ],
      "hat": [
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ],
      "snare": [
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        1
      ],
      "kick": [
        1,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        1,
        0,
        1,
        0
      ]
    }
  }
];
  const origFetch = window.fetch.bind(window);

  const isLocalServer =
    (window.location.protocol === 'http:' || window.location.protocol === 'https:') &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '::1');

  function makeId() {
    if (window.crypto && window.crypto.randomUUID) {
      return window.crypto.randomUUID().slice(0, 8);
    }
    return Math.random().toString(16).slice(2, 10);
  }

  function jsonResp(payload, status = 200) {
    return new Response(JSON.stringify(payload), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  function loadItems() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return JSON.parse(JSON.stringify(SEED_DATA));
  }

  function saveItems(items) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_) {}
  }

  function handleStaticApi(pathname, method, bodyText) {
    if (pathname === '/api/health' && method === 'GET') {
      return jsonResp({ status: 'ok', app: 'SoloAmp', mode: 'pages' }, 200);
    }
    if (pathname === '/api/presets' && method === 'GET') {
      return jsonResp({ presets: loadItems() }, 200);
    }
    if (pathname === '/api/presets' && method === 'POST') {
      let body = {};
      try {
        body = bodyText ? JSON.parse(bodyText) : {};
      } catch (_) {
        return jsonResp({ error: 'Invalid JSON' }, 400);
      }
      const items = loadItems();
      const item = (() => {
        const name = String(body.name || '').trim().slice(0, 48);
        if (!name) return null;
        const created_at = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
        return {
          id: makeId(),
          name,
          created_at,
          bpm: Number(body.bpm || 118),
          skin: String(body.skin || 'audion'),
          synth: body.synth || {},
          pattern: body.pattern || [],
        };
      })();
      if (!item) return jsonResp({ error: 'Invalid payload' }, 400);
      items.unshift(item);
      const trimmed = items.slice(0, 40);
      saveItems(trimmed);
      return jsonResp({ preset: item, presets: trimmed }, 201);
    }
    if (pathname.startsWith('/api/presets/') && method === 'DELETE') {
      const id = decodeURIComponent(pathname.slice('/api/presets/'.length));
      const items = loadItems().filter((x) => String(x.id) !== id);
      saveItems(items);
      return jsonResp({ deleted: id, presets: items }, 200);
    }
    return null;
  }

  window.fetch = async function (input, init) {
    const rawUrl = typeof input === 'string' ? input : (input && input.url) || '';
    let url;
    try {
      url = new URL(rawUrl, window.location.href);
    } catch (_) {
      return origFetch(input, init);
    }
    const apiIdx = url.pathname.indexOf('/api/');
    if (apiIdx === -1) {
      return origFetch(input, init);
    }
    const apiPath = url.pathname.slice(apiIdx);
    const method = ((init && init.method) || (typeof input !== 'string' && input && input.method) || 'GET').toUpperCase();
    const bodyText = init && typeof init.body === 'string' ? init.body : '';

    if (!isLocalServer) {
      const res = handleStaticApi(apiPath, method, bodyText);
      if (res) return res;
    }

    try {
      const live = await origFetch(input, init);
      if (live.ok || (live.status !== 404 && live.status !== 405 && live.status !== 501)) {
        return live;
      }
    } catch (_) {}

    const fallback = handleStaticApi(apiPath, method, bodyText);
    return fallback || jsonResp({ error: 'Endpoint unavailable in static mode' }, 404);
  };
})();
