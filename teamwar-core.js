/* Team War core: config, gift parsing, scoring. Plain script (no modules) so the
   overlay also works when opened straight from disk. Exposes window.TeamWar,
   and module.exports for Node tests. */
(function (root) {
  const DEFAULTS = {
    red:  { name: 'PUNISHERS', color: '#ff2d55' },
    blue: { name: 'HELPERS',   color: '#2d9bff' },
    font: 'Bebas Neue',
    textColor: '#ffffff',
    plateOpacity: 0.78,
    scale: 1,
    position: 'top',          // top | bottom
    roundSeconds: 0,          // 0 = no rounds, one endless battle (default)
    autoNextRound: false,     // false: after a round ends, wait for "Start round"
    winBanner: 'WINS THE ROUND',
    showBoards: true,
    boardSize: 3,
    keepBoardsBetweenRounds: true,
    redGifts: ['Rose', 'Finger Heart', 'Doughnut', 'Cap', 'Hand Hearts', 'Confetti', 'Corgi', 'Money Gun'],
    blueGifts: ['TikTok', 'Galaxy', 'Shield', 'Heart Me', 'Ice Cream Cone'],
    unknownGifts: 'ignore',   // ignore | red | blue
    engineUrl: '',            // optional local gift relay; leave empty to read TikFinity directly
    tikfinityUrl: 'ws://localhost:21213/',
    hostUsername: '',         // your TikTok @name: lets you type !teamreset / !roundstart / !roundend in chat
    modCommands: true,        // moderators can use those commands too
    resetOnLive: true,        // start a new battle each time the stream goes live
    controlKey: '',           // private remote-control channel (ntfy.sh topic); settings fills it in
  };

  const FONTS = ['Bebas Neue', 'Anton', 'Oswald', 'Russo One', 'Bangers', 'Teko', 'Rajdhani', 'Press Start 2P', 'Bahnschrift'];

  function merge(base, over) {
    const out = Array.isArray(base) ? base.slice() : { ...base };
    for (const k of Object.keys(over || {})) {
      const v = over[k];
      out[k] = v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object'
        ? merge(base[k], v) : v;
    }
    return out;
  }

  // Config travels in the URL hash, so a link is the whole setup (no server, no account).
  function encodeConfig(cfg) {
    const json = JSON.stringify(cfg);
    const b64 = typeof btoa === 'function'
      ? btoa(unescape(encodeURIComponent(json)))
      : Buffer.from(json, 'utf8').toString('base64');
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeConfig(str) {
    if (!str) return merge(DEFAULTS, {});
    try {
      const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
      const json = typeof atob === 'function'
        ? decodeURIComponent(escape(atob(b64)))
        : Buffer.from(b64, 'base64').toString('utf8');
      return merge(DEFAULTS, JSON.parse(json));
    } catch (e) {
      return merge(DEFAULTS, {});
    }
  }

  // TikFinity message -> { user, avatar, giftName, diamonds, count } or null.
  // Field names are assumed until confirmed against a real gift.
  // Main names follow TikTok-Live-Connector (what TikFinity forwards); the
  // fallbacks cover nested / snake_case variants seen in other TikFinity tools.
  function parseTikfinity(msg) {
    if (!msg || msg.event !== 'gift') return null;
    const d = msg.data || msg;
    const g = d.giftDetails || d.gift || {};
    const u = d.user || {};
    const pick = (...vals) => vals.find((v) => v !== undefined && v !== null && v !== '');
    const giftType = Number(pick(d.giftType, g.giftType, d.gift_type));
    const repeatEnd = pick(d.repeatEnd, d.repeat_end) === true;
    if (giftType === 1 && !repeatEnd) return null; // streak still going; count it when it ends
    return {
      user: pick(d.uniqueId, u.uniqueId, d.nickname, u.nickname) || 'someone',
      avatar: pick(d.profilePictureUrl, u.profilePictureUrl) || '',
      giftName: pick(d.giftName, g.giftName, d.gift_name) || '',
      diamonds: Number(pick(d.diamondCount, g.diamondCount, d.diamond_count, d.coins)) || 0,
      count: Number(pick(d.repeatCount, d.repeat_count, d.comboCount)) || 1,
    };
  }

  // Remote control: control.html posts one word to https://ntfy.sh/<controlKey>,
  // the overlay listens there. Only these exact words do anything.
  const RELAY = 'https://ntfy.sh/';
  const REMOTE_ACTIONS = ['reset', 'startRound', 'endRound'];
  function makeControlKey() {
    const abc = 'abcdefghijklmnopqrstuvwxyz0123456789';
    const bytes = new Uint8Array(24);
    (root.crypto || require('node:crypto').webcrypto).getRandomValues(bytes);
    return 'teamwar-' + Array.from(bytes, (b) => abc[b % abc.length]).join('');
  }
  function parseRemote(data) {
    let m;
    try { m = JSON.parse(data); } catch (e) { return null; }
    if (!m || m.event !== 'message') return null;
    const word = String(m.message || '').trim();
    return REMOTE_ACTIONS.includes(word) ? word : null;
  }

  // Call on every TikFinity live-status update. Returns true when a new stream just
  // started (offline -> live) and the battle should reset. Unknown -> live (e.g. the
  // overlay refreshed mid-stream) keeps the scores.
  function liveChange(cfg, state, isLive) {
    const was = state.lastLive;
    state.lastLive = isLive === true;
    return !!cfg.resetOnLive && was === false && isLive === true;
  }

  // Streamer/mod chat commands -> 'reset' | 'startRound' | 'endRound' | null.
  const COMMANDS = { '!teamreset': 'reset', '!roundstart': 'startRound', '!roundend': 'endRound' };
  function parseCommand(cfg, msg) {
    if (!msg || msg.event !== 'chat') return null;
    const d = msg.data || msg;
    const action = COMMANDS[String(d.comment || '').trim().toLowerCase()];
    if (!action) return null;
    const who = String(d.uniqueId || (d.user && d.user.uniqueId) || '').toLowerCase();
    const host = String(cfg.hostUsername || '').replace(/^@/, '').toLowerCase();
    const isHost = host && who === host;
    const isMod = cfg.modCommands && (d.isModerator === true || (d.userIdentity && d.userIdentity.isModeratorOfAnchor === true));
    return isHost || isMod ? action : null;
  }

  // engineKinds: optional { giftName: 'punish' | 'help' } from an optional gift relay.
  function teamFor(cfg, giftName, engineKinds) {
    if (engineKinds && engineKinds[giftName]) return engineKinds[giftName] === 'help' ? 'blue' : 'red';
    if (cfg.redGifts.includes(giftName)) return 'red';
    if (cfg.blueGifts.includes(giftName)) return 'blue';
    return cfg.unknownGifts === 'red' || cfg.unknownGifts === 'blue' ? cfg.unknownGifts : null;
  }

  function points(gift) {
    return Math.max(1, gift.diamonds) * Math.max(1, gift.count);
  }

  function newState(cfg, now) {
    return {
      round: 1,
      wins: { red: 0, blue: 0 },
      points: { red: 0, blue: 0 },
      users: { red: {}, blue: {} },
      roundEndsAt: cfg.roundSeconds > 0 ? now + cfg.roundSeconds * 1000 : 0,
      lastWinner: null,
      roundOver: false,
    };
  }

  function addGift(state, team, gift) {
    const p = points(gift);
    state.points[team] += p;
    const u = state.users[team][gift.user] || { points: 0, avatar: '' };
    u.points += p;
    if (gift.avatar) u.avatar = gift.avatar;
    state.users[team][gift.user] = u;
    return p;
  }

  function board(state, team, n) {
    return Object.entries(state.users[team])
      .map(([name, u]) => ({ name, points: u.points, avatar: u.avatar }))
      .sort((a, b) => b.points - a.points)
      .slice(0, n);
  }

  // Red's share of the bar, 0..1. Even split when nobody has scored.
  function share(state) {
    const total = state.points.red + state.points.blue;
    return total ? state.points.red / total : 0.5;
  }

  // Settles the current round now. Returns 'red' | 'blue' | 'tie'.
  // Timed rounds then wait for startRound (or restart at once with autoNextRound).
  function endRound(cfg, state, now) {
    const { red, blue } = state.points;
    const winner = red === blue ? 'tie' : red > blue ? 'red' : 'blue';
    if (winner !== 'tie') state.wins[winner] += 1;
    state.lastWinner = winner;
    state.points = { red: 0, blue: 0 };
    if (!cfg.keepBoardsBetweenRounds) state.users = { red: {}, blue: {} };
    if (cfg.roundSeconds > 0 && !cfg.autoNextRound) {
      state.roundOver = true;
      state.roundEndsAt = 0;
    } else {
      state.round += 1;
      state.roundOver = false;
      state.roundEndsAt = cfg.roundSeconds > 0 ? now + cfg.roundSeconds * 1000 : 0;
    }
    return winner;
  }

  // Starts the next timed round (after a round ended and is waiting).
  function startRound(cfg, state, now) {
    if (state.roundOver) state.round += 1;
    state.roundOver = false;
    state.roundEndsAt = cfg.roundSeconds > 0 ? now + cfg.roundSeconds * 1000 : 0;
  }

  // Ends the round if its time is up. Returns 'red' | 'blue' | 'tie' | null.
  function checkRound(cfg, state, now) {
    if (!state.roundEndsAt || now < state.roundEndsAt) return null;
    return endRound(cfg, state, now);
  }

  const api = { DEFAULTS, FONTS, merge, encodeConfig, decodeConfig, parseTikfinity, teamFor, points, newState, addGift, board, share, checkRound, endRound, startRound, parseCommand, liveChange, makeControlKey, parseRemote, RELAY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TeamWar = api;
})(typeof window !== 'undefined' ? window : globalThis);
