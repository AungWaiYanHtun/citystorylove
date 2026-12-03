/* Connects the Mini App to the Cloudflare Worker game room (Durable Object). */
(function () {
  const tg = window.Telegram?.WebApp;
  const API = (window.VIDEOSPACE_CONFIG?.GAME_API_URL || "").replace(/\/$/, "");
  const root = document.getElementById("game-root");
  if (!root) return;
  if (!API) { root.innerHTML = "<p style='text-align:center;opacity:.7'>GAME_API_URL is empty in config.js</p>"; return; }
  if (!tg?.initData) { root.innerHTML = "<p style='text-align:center;opacity:.7'>Open in Telegram to play.</p>"; return; }

  root.innerHTML = `
    <div style="text-align:center;padding:10px;font-size:14px">
      <p id="g-status" style="margin:6px 0">Connecting…</p>
      <p style="margin:6px 0 12px">Online: <b id="g-online">0</b></p>
      <button id="g-tap" class="button button-gold" style="font-size:16px;padding:12px 30px">👆 Tap</button>
      <h3 style="margin-top:16px;font-size:16px">🏆 Top 10</h3>
      <ol id="g-top" style="text-align:left;max-width:320px;margin:0 auto"></ol>
    </div>`;
  const $ = (id) => document.getElementById(id);
  let ws;
  function draw(top) {
    $("g-top").innerHTML = (top || []).map((r) => `<li>${String(r.name).replace(/</g, "&lt;")} — ${r.score}</li>`).join("");
  }
  function connect() {
    ws = new WebSocket(API.replace(/^http/, "ws") + "/api/room/main?init=" + encodeURIComponent(tg.initData));
    ws.onopen = () => ($("g-status").textContent = "Connected ✅");
    ws.onclose = () => { $("g-status").textContent = "Reconnecting…"; setTimeout(connect, 2000); };
    ws.onmessage = (e) => {
      const d = JSON.parse(e.data);
      if (d.players) $("g-online").textContent = d.players.length;
      if (d.top) draw(d.top);
    };
  }
  $("g-tap").onclick = () => { if (ws?.readyState === 1) { ws.send(JSON.stringify({ t: "tap" })); tg.HapticFeedback?.impactOccurred("light"); } };
  connect();
})();
