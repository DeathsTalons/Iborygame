// Ibory offline worker. Bump CACHE on every release so phones pick up the new index.html.
const CACHE = "ibory-v0.3.10";
const PREF = "ibory-pref";
const LANG_FILES = ["lang/ar.js", "lang/es.js", "lang/vi.js", "lang/ru.js", "lang/zh.js", "lang/zh-TW.js", "lang/ja.js", "lang/ko.js"];
const FILES = ["./", "index.html", "cave.js", "history.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "badge-96.png"];
// 0.1.235: the art lives in art/ (it used to be base64 inside index.html). ART is built from art/FILES.json by art/tools/build_art.py; keep it in step.
const ART = ["art/af-ban-altar.png","art/af-ban-smelt.png","art/af-hall.png","art/af-tab-ascend.png","art/af-tab-smelt.png","art/al-cosmo.png","art/al-mem-courage.png","art/al-mem-cross.png","art/al-mem-freedom.png","art/al-mem-honor.png","art/al-mem-justice.png","art/al-mem-lion.png","art/al-mem-nation.png","art/al-mem-rose.png","art/al-mem-wisdom.png","art/al-sanc-halo.png","art/al-sanc-wings.png","art/al-uni-0.png","art/al-uni-1.png","art/al-uni-2.png","art/al-uni-3.png","art/al-war-inv.png","art/al-war-marks.png","art/al-war-pvp.png","art/al-warden.png","art/alb-arena.png","art/alb-arsenal.png","art/alb-city.png","art/alb-memorial.png","art/alb-sanctuary.png","art/alb-trade.png","art/alb-univ.png","art/alb-watch.png","art/alb-wh.png","art/ar-ban-ground-hp.png","art/ar-ban-ground-vet.png","art/ar-ban-mounted-hp.png","art/ar-ban-mounted-vet.png","art/ar-ban-ranged-hp.png","art/ar-ban-ranged-vet.png","art/ar-ban-siege-hp.png","art/ar-ban-siege-vet.png","art/ar-crest-ground.png","art/ar-crest-mounted.png","art/ar-crest-ranged.png","art/ar-crest-siege.png","art/ar-hall.png","art/ar-n-ground-atk.png","art/ar-n-ground-atk2.png","art/ar-n-ground-drill.png","art/ar-n-ground-grd.png","art/ar-n-mounted-atk.png","art/ar-n-mounted-atk2.png","art/ar-n-mounted-drill.png","art/ar-n-mounted-grd.png","art/ar-n-ranged-atk.png","art/ar-n-ranged-atk2.png","art/ar-n-ranged-drill.png","art/ar-n-ranged-grd.png","art/ar-n-siege-atk.png","art/ar-n-siege-atk2.png","art/ar-n-siege-drill.png","art/ar-n-siege-grd.png","art/ar-n-stores.png","art/b-aarch.png","art/b-academy.png","art/b-aforge.png","art/b-barracks.png","art/b-beacon.png","art/b-cottage.png","art/b-embassy.png","art/b-farm.png","art/b-feasting.png","art/b-forge.png","art/b-inn.png","art/b-ironmine.png","art/b-market.png","art/b-overlook.png","art/b-quarry.png","art/b-rally.png","art/b-sawmill.png","art/b-stable.png","art/b-townhall.png","art/b-walls.png","art/b-warehouse.png","art/b-workshop.png","art/chess/candy-cane.png","art/chess/classic-red-green.png","art/chess/elf.png","art/chess/gingerbread.png","art/chess/krampus.png","art/chess/new-years-eve.png","art/chess/nutcracker.png","art/chess/penguin.png","art/chess/polar-bear.png","art/chess/reindeer.png","art/chess/santa.png","art/chess/snowman.png","art/city-automaton.png","art/city-bughunter.png","art/city-forged.png","art/city-halloween.png","art/city-harvest.png","art/city-neon.png","art/city-paper.png","art/city-royal.png","art/dg-aegis.png","art/dg-brood.png","art/dg-cinder.png","art/dg-fly-aegis.png","art/dg-fly-brood.png","art/dg-fly-cinder.png","art/dg-fly-gale.png","art/dg-fly-ward.png","art/dg-gale.png","art/dg-ward.png","art/egg-aegis.png","art/egg-brood.png","art/egg-cinder.png","art/egg-gale.png","art/egg-ward.png","art/fairy-1.png","art/fairy-2.png","art/fairy-3.png","art/frame-automaton.png","art/frame-bughunter.png","art/frame-fire.png","art/frame-halloween.png","art/frame-leaf.png","art/frame-rock.png","art/frame-ruler.png","art/frame-ruler2.png","art/frame-warbringer.png","art/frame-warlord.png","art/frame-water.png","art/frost-1.png","art/frost-2.png","art/frost-3.png","art/hall-ach.png","art/hall-college.png","art/hall-lb.png","art/hall-quests.png","art/hall-war.png","art/hall-wheel.png","art/hero-abd-al-rahman-iii.jpg","art/hero-abdalonymus.jpg","art/hero-agamemnon.jpg","art/hero-alaric.jpg","art/hero-alexander-nevsky.jpg","art/hero-alexander-the-great.jpg","art/hero-alfonso-x-the-wise.jpg","art/hero-archimedes.jpg","art/hero-aretas-iv.jpg","art/hero-ashurbanipal.jpg","art/hero-atlas.jpg","art/hero-attila.jpg","art/hero-baldwin-iv.jpg","art/hero-belisarius.jpg","art/hero-boudica.jpg","art/hero-charlemagne.jpg","art/hero-charles-martel.jpg","art/hero-cleopatra-2.jpg","art/hero-constantine.jpg","art/hero-croesus.jpg","art/hero-cyrus-the-great.jpg","art/hero-darius-the-great.jpg","art/hero-dido.jpg","art/hero-dracula.jpg","art/hero-el-cid.jpg","art/hero-francesco-sforza.jpg","art/hero-frederick-barbarossa.jpg","art/hero-genghis-khan.jpg","art/hero-hadrian.jpg","art/hero-hammurabi.jpg","art/hero-hannibal-barca.jpg","art/hero-harald-hardrada.jpg","art/hero-hector.jpg","art/hero-hiram-i.jpg","art/hero-imhotep.jpg","art/hero-joan-of-arc.jpg","art/hero-julius-caesar.jpg","art/hero-justinian.jpg","art/hero-leonidas.jpg","art/hero-lysander.jpg","art/hero-marcus-aurelius.jpg","art/hero-minos.jpg","art/hero-nur-ad-din.jpg","art/hero-octavian.jpg","art/hero-odaenathus.jpg","art/hero-olga-of-kyiv.jpg","art/hero-otto-the-great.jpg","art/hero-periander.jpg","art/hero-pericles.jpg","art/hero-pliny-the-elder.jpg","art/hero-ptolemy-i-soter.jpg","art/hero-ramesses-ii.jpg","art/hero-richard-the-lionheart.jpg","art/hero-robert-the-bruce.jpg","art/hero-roland.jpg","art/hero-romulus.jpg","art/hero-saladin.jpg","art/hero-scipio-africanus.jpg","art/hero-seleucus-i-nicator.jpg","art/hero-sequoyah.jpg","art/hero-shapur-i.jpg","art/hero-shutruk-nakhunte.jpg","art/hero-spartacus.jpg","art/hero-stilicho.jpg","art/hero-sun-tzu.jpg","art/hero-themistocles.jpg","art/hero-theodora.jpg","art/hero-theodoric.jpg","art/hero-theseus.jpg","art/hero-thutmose-iii.jpg","art/hero-timur.jpg","art/hero-tomyris.jpg","art/hero-trajan.jpg","art/hero-ur-nammu.jpg","art/hero-vercingetorix.jpg","art/hero-wenceslaus-i.jpg","art/hero-william-the-conqueror.jpg","art/hero-william-wallace.jpg","art/hero-xerxes.jpg","art/hero-zenobia.jpg","art/items/_deco.png","art/items/_res.png","art/items/annals.png","art/items/banish.png","art/items/build50.png","art/items/codex.png","art/items/corselet.png","art/items/corselet2.png","art/items/cv_b_blood.png","art/items/cv_b_iron.png","art/items/cv_b_pennant.png","art/items/cv_b_spearb.png","art/items/cv_b_vanguard.png","art/items/cv_b_war.png","art/items/cv_r_bearer.png","art/items/cv_r_bellows.png","art/items/cv_r_crown.png","art/items/cv_r_fletch.png","art/items/cv_r_haft.png","art/items/cv_r_hunter.png","art/items/cv_r_line.png","art/items/cv_r_merc.png","art/items/cv_r_oath.png","art/items/cv_r_phalanx.png","art/items/cv_r_pincer.png","art/items/cv_r_purse.png","art/items/cv_r_reserves.png","art/items/cv_r_resolve.png","art/items/cv_r_resonance.png","art/items/cv_r_tower.png","art/items/cv_r_volley.png","art/items/cv_r_vulture.png","art/items/cv_r_wall.png","art/items/cv_r_wind.png","art/items/dstone.png","art/items/ensign.png","art/items/g_amulet.png","art/items/g_armor.png","art/items/g_belt.png","art/items/g_boots.png","art/items/g_cloak.png","art/items/g_gauntlets.png","art/items/g_greaves.png","art/items/g_helm.png","art/items/g_mount.png","art/items/g_pauldrons.png","art/items/g_ring.png","art/items/g_shield.png","art/items/g_talisman.png","art/items/g_weapon.png","art/items/ga_amulet.png","art/items/ga_armor.png","art/items/ga_belt.png","art/items/ga_boots.png","art/items/ga_cloak.png","art/items/ga_gauntlets.png","art/items/ga_greaves.png","art/items/ga_helm.png","art/items/ga_mount.png","art/items/ga_pauldrons.png","art/items/ga_ring.png","art/items/ga_shield.png","art/items/ga_talisman.png","art/items/ga_weapon.png","art/items/gemD.png","art/items/gemF.png","art/items/ingot.png","art/items/marchsp.png","art/items/medalbox.png","art/items/medalbox2.png","art/items/medalbox3.png","art/items/mithril.png","art/items/msize100.png","art/items/msize50.png","art/items/ore.png","art/items/orich.png","art/items/pk_allies.png","art/items/pk_banner.png","art/items/pk_bully.png","art/items/pk_infirm.png","art/items/pk_keep.png","art/items/primer.png","art/items/s15.png","art/items/s150.png","art/items/s480.png","art/items/s60.png","art/items/scale.png","art/items/script.png","art/items/starmetal.png","art/items/surgeon.png","art/items/teleport.png","art/items/tome.png","art/items/u_archer.png","art/items/u_ballista.png","art/items/u_cataphract.png","art/items/u_catapult.png","art/items/u_cavalry.png","art/items/u_pikeman.png","art/items/u_ram.png","art/items/u_scout.png","art/items/u_swordsman.png","art/items/u_transporter.png","art/items/u_warrior.png","art/items/u_worker.png","art/items/ue_archer.png","art/items/ue_ballista.png","art/items/ue_cataphract.png","art/items/ue_catapult.png","art/items/ue_cavalry.png","art/items/ue_pikeman.png","art/items/ue_ram.png","art/items/ue_swordsman.png","art/items/ue_warrior.png","art/items/warhorn.png","art/items/warhorn2.png","art/km-ai-1.png","art/km-ai-2.png","art/km-ai-3.png","art/km-ai-4.png","art/km-ai-5.png","art/km-ally.png","art/km-bully.png","art/km-chal.png","art/km-home-sub.png","art/km-home.png","art/km-npc-1.png","art/km-npc-2.png","art/km-npc-3.png","art/km-npc-4.png","art/km-npc-5.png","art/km-v-desert-0.png","art/km-v-desert-1.png","art/km-v-desert-2.png","art/km-v-flat-0.png","art/km-v-flat-1.png","art/km-v-flat-2.png","art/km-v-forest-0.png","art/km-v-forest-1.png","art/km-v-forest-2.png","art/km-v-grass-0.png","art/km-v-grass-1.png","art/km-v-grass-2.png","art/km-v-hill-0.png","art/km-v-hill-1.png","art/km-v-hill-2.png","art/km-v-lake-0.png","art/km-v-lake-1.png","art/km-v-lake-2.png","art/km-v-swamp-0.png","art/km-v-swamp-1.png","art/km-v-swamp-2.png","art/km-war.png","art/knight-1.png","art/knight-2.png","art/knight-3.png","art/march-automaton.png","art/march-bughunter.png","art/march-halloween.png","art/mon-behemoth-idle.png","art/mon-behemoth.png","art/mon-dragon.png","art/mon-ent.png","art/mon-eye.png","art/mon-goblin.png","art/mon-golem.png","art/mon-hydra-idle.png","art/mon-hydra.png","art/mon-mushroom.png","art/mon-skeleton.png","art/mon-titan.png","art/mon-troll-idle.png","art/mon-troll.png","art/mon-wyvern.png","art/pack-bridges.png","art/pack-castlewalls.png","art/pack-caves.png","art/pack-cottage.png","art/pack-farm.png","art/pack-flowers.png","art/pack-ruins.png","art/pack-temple.png","art/pack-undead.png","art/pack-village.png","art/pack-wild.png","art/road-road-px-brick.png","art/road-road-px-cobble.png","art/road-road-px-sand.png","art/road-road-px-slate.png","art/road-road-px-terra.png","art/skin/fonts/ChakraPetch-500.woff2","art/skin/fonts/ChakraPetch-700.woff2","art/skin/fonts/Nunito-Bold.woff2","art/skin/fonts/Nunito-Regular.woff2","art/skin/fonts/Orbitron-700.woff2","art/skin/fonts/PatrickHand-Regular.woff2","art/skin/fonts/Tiny5-Regular.woff2","art/skin/paper/sheet.png","art/skin/royal/button_danger_idle.png","art/skin/royal/button_ghost_idle.png","art/skin/royal/button_primary_active.png","art/skin/royal/button_primary_idle.png","art/skin/royal/panel.png","art/skin/royal/panel_blue.png","art/skin/royal/tab_on.png","art/skin/royal/tile_diaper.png","art/tile-hc12.png","art/tile-hc14.png","art/tile-hc16.png","art/tile-hc18.png","art/tile-npc10.png","art/vamp-1.png","art/vamp-2.png","art/vamp-3.png","art/wd-bulwark.png","art/wd-castle-ally.png","art/wd-castle-me.png","art/wd-castle-wild.png","art/wd-forge.png","art/wd-heroes.png","art/wd-masons.png","art/wd-observatory.png","art/wd-spring.png","art/wd-stables.png","art/wd-throne.png","art/wd-vault.png","art/wiz-1.png","art/wiz-2.png"];

self.addEventListener("install", (e) => {
  // the game files are fetched fresh; the art is copied over from the previous cache when its bytes are the same release-to-release (same URL = same picture), so an update costs the page, not 1.6 MB of art
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    await Promise.all(FILES.map((f) => fetch(new Request(f, { cache: "reload" })).then((r) => { if (!r.ok) throw new Error(f); return c.put(f, r); })));
    const old = (await caches.keys()).filter((k) => k !== CACHE && k.startsWith("ibory-v"));
    const prev = old.length ? await caches.open(old[old.length - 1]) : null;
    // 0.2.7: a language file is only downloaded by players who picked that language; if the old cache had it, fetch this release's copy now so it works offline
    await Promise.all(LANG_FILES.map(async (f) => {
      const had = prev ? await prev.match(f, { ignoreSearch: true }) : null; if (!had) return;
      const r = await fetch(new Request(f, { cache: "reload" })); if (r.ok) await c.put(f, r);
    }));
    const ART_BATCH = 12;
    for (let i = 0; i < ART.length; i += ART_BATCH) {
      await Promise.all(ART.slice(i, i + ART_BATCH).map(async (f) => {
        const hit = prev ? await prev.match(f) : null;
        if (hit) return c.put(f, hit);
        const r = await fetch(new Request(f, { cache: "reload" })); if (!r.ok) throw new Error(f); return c.put(f, r);
      }));
    }
  }).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== PREF).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // only the game's own files and its fonts are cached; live data (the high scores server) always goes to the network
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  if (/\/audio\//.test(u.pathname)) return; // 0.2.143: the Caves music streams (range requests), it isn't kept offline
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        // keep fonts and anything else the game pulls in for offline play
        if (res && (res.ok || res.type === "opaque")) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => (e.request.mode === "navigate" ? caches.match("index.html") : Response.error()));
    })
  );
});

// 0.2.7: notifications in the player's language. The page tells us its language (message {iboryLang}); we keep it in the cache, and
// translate a push's title (and body, except private messages, which are what a player typed) from the cached language file:
// exact lines, lines with their numbers taken out, then the file's {0} templates. Anything unknown stays in English.
self.addEventListener("message", (e) => {
  if (e.data && e.data.iboryLang) e.waitUntil(caches.open(PREF).then((c) => c.put("lang", new Response(String(e.data.iboryLang)))));
});
async function pushLang() { try { const r = await (await caches.open(PREF)).match("lang"); return r ? await r.text() : "en"; } catch (x) { return "en"; } }
let DICT = null;
async function dict(lang) {
  if (DICT && DICT.lang === lang) return DICT;
  const r = await caches.match("lang/" + lang + ".js", { ignoreSearch: true }); if (!r) return null;
  const t = await r.text(), a = t.indexOf("I18N.load("), b = t.lastIndexOf(");"); if (a < 0 || b < a) return null;
  const d = JSON.parse(t.slice(a + 10, b)), tpl = [];
  for (const k in d) if (/\{\d+\}/.test(k)) { const order = []; const re = new RegExp("^" + k.split(/(\{\d+\})/).map((p) => { const m = p.match(/^\{(\d+)\}$/); if (m) { order.push(+m[1]); return "(.+?)"; } return p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("") + "$"); tpl.push({ k, re, order, lit: k.replace(/\{\d+\}/g, "").length }); }
  tpl.sort((x, y) => y.lit - x.lit);
  return (DICT = { lang, d, tpl });
}
function trPush(D, s, depth) {
  s = String(s || "").trim(); if (!s || !/[A-Za-z]/.test(s)) return s;
  if (D.d[s] != null) return D.d[s];
  const nums = [], k2 = s.replace(/[-+]?\d[\d,]*(?:\.\d+)?[kMB]?(?![A-Za-z]{2})/g, (m) => { nums.push(m); return "{" + (nums.length - 1) + "}"; });
  if (D.d[k2] != null) return D.d[k2].replace(/\{(\d+)\}/g, (m, i) => "\u2066" + nums[i] + "\u2069");
  if ((depth || 0) < 2) for (const t of D.tpl) { if (t.lit < 4) break; const m = t.re.exec(s); if (!m) continue;
    const v = []; t.order.forEach((slot, i) => { v[slot] = trPush(D, m[i + 1], (depth || 0) + 1); });
    return D.d[t.k].replace(/\{(\d+)\}/g, (x, i) => (/[\u0600-\u06ff]/.test(v[i] || "") ? v[i] : "\u2066" + v[i] + "\u2069")); }
  return s;
}
async function localPush(m) {
  try { const lang = await pushLang(); if (lang === "en") return m; const D = await dict(lang); if (!D) return m;
    return Object.assign({}, m, { t: trPush(D, m.t || "Ibory"), b: m.k === "dm" ? m.b : trPush(D, m.b) }); } catch (x) { return m; }
}

// 0.1.206: pushes from the server (rally calls and results, private messages). If Ibory is open on screen it already shows these itself,
// so nothing pops up; otherwise the phone shows the notification.
self.addEventListener("push", (e) => {
  let m = {}; try { m = e.data ? e.data.json() : {}; } catch (x) { m = { b: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
    if (m.k !== "test" && cs.some((c) => c.visibilityState === "visible")) return;
    return localPush(m).then((m) => self.registration.showNotification(m.t || "Ibory", { body: m.b || "", icon: "icon-192.png", badge: "badge-96.png", tag: m.tag || "ibory-" + (m.k || "push"), renotify: true, data: { k: m.k || "" } }));
  }));
});

// tapping a game notification brings Ibory back to the front (and to the rallies or your messages)
self.addEventListener("notificationclick", (e) => {
  e.notification.close(); const k = (e.notification.data && e.notification.data.k) || "";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
    if (cs.length) { cs[0].postMessage({ ibory: "open", k }); return cs[0].focus(); }
    return self.clients.openWindow("./" + (k ? "#go-" + k : ""));
  }));
});
