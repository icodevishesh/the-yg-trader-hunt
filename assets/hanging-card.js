// Interactive Hanging ID Card ("STARTING SOON · TRADERS HUNT · PHASE 2")
(function () {
  var ROPE_LENGTH = 40;
  var ROPE_COLOR = '#c6fb3d';
  var CARD_BG = '#c6fb3d';
  var TEXT_COLOR = '#0c0e0d';
  var CARD_EYEBROW = 'STARTING SOON';
  var CARD_NAME = 'TRADERS HUNT';
  var CARD_ROLE = 'PHASE 2';

  var SPRING_K = 0;
  var DAMPING = 0.92;
  var GRAVITY = 3000;
  var MASS = 1;
  var L = ROPE_LENGTH + 100;

  function buildLanyardSvg(length, color) {
    var clampY = length;
    var ringY = length + 10;
    var hookY = length + 18;
    var totalH = length + 38;
    return (
      '<svg width="44" height="' + totalH + '" viewBox="0 0 44 ' + totalH + '" style="display:block;margin:0 auto;overflow:visible;">' +
        '<defs>' +
          '<linearGradient id="ygMetalDark" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#71717a"/>' +
            '<stop offset="35%" stop-color="#27272a"/>' +
            '<stop offset="70%" stop-color="#52525b"/>' +
            '<stop offset="100%" stop-color="#18181b"/>' +
          '</linearGradient>' +
          '<linearGradient id="ygHookDark" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#52525b"/>' +
            '<stop offset="40%" stop-color="#18181b"/>' +
            '<stop offset="100%" stop-color="#3f3f46"/>' +
          '</linearGradient>' +
          '<linearGradient id="ygStrapHighlight" x1="0%" y1="0%" x2="100%" y2="0%">' +
            '<stop offset="0%" stop-color="#000000" stop-opacity="0.25"/>' +
            '<stop offset="25%" stop-color="#ffffff" stop-opacity="0.2"/>' +
            '<stop offset="75%" stop-color="#ffffff" stop-opacity="0.08"/>' +
            '<stop offset="100%" stop-color="#000000" stop-opacity="0.3"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect x="12" y="0" width="20" height="' + (clampY + 4) + '" rx="2" fill="' + color + '"/>' +
        '<rect x="12" y="0" width="20" height="' + (clampY + 4) + '" rx="2" fill="url(#ygStrapHighlight)"/>' +
        '<line x1="13.5" y1="0" x2="13.5" y2="' + (clampY + 4) + '" stroke="#0c0e0d" stroke-opacity="0.22" stroke-width="0.75" stroke-dasharray="3 2"/>' +
        '<line x1="30.5" y1="0" x2="30.5" y2="' + (clampY + 4) + '" stroke="#0c0e0d" stroke-opacity="0.22" stroke-width="0.75" stroke-dasharray="3 2"/>' +
        '<rect x="10" y="' + clampY + '" width="24" height="10" rx="2.5" fill="url(#ygMetalDark)" stroke="#18181b" stroke-width="0.8"/>' +
        '<circle cx="13.5" cy="' + (clampY + 5) + '" r="1.3" fill="#a1a1aa"/>' +
        '<circle cx="30.5" cy="' + (clampY + 5) + '" r="1.3" fill="#a1a1aa"/>' +
        '<path d="M 15 ' + (clampY + 9) + ' C 15 ' + (ringY + 6) + ', 29 ' + (ringY + 6) + ', 29 ' + (clampY + 9) + '" fill="none" stroke="url(#ygMetalDark)" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="19" y="' + (ringY + 2) + '" width="6" height="6" rx="1" fill="url(#ygMetalDark)"/>' +
        '<path d="M 20 ' + (ringY + 7) + ' L 20 ' + (hookY + 6) + ' C 20 ' + (hookY + 15) + ', 24 ' + (hookY + 15) + ', 24 ' + (hookY + 6) + ' L 24 ' + (ringY + 7) + '" fill="none" stroke="url(#ygHookDark)" stroke-width="3.5" stroke-linecap="round"/>' +
        '<line x1="20.5" y1="' + (hookY + 1) + '" x2="20.5" y2="' + (hookY + 10) + '" stroke="#d4d4d8" stroke-width="1.2"/>' +
      '</svg>'
    );
  }

  function mount(root) {
    if (!root || root.dataset.mounted === '1') return;
    root.dataset.mounted = '1';

    root.innerHTML =
      '<div style="display:flex;flex-direction:column;align-items:center;user-select:none;-webkit-user-select:none;touch-action:none;">' +
        '<div style="width:14px;height:14px;border-radius:9999px;background:#c6fb3d;border:2px solid #0c0e0d;box-shadow:0 4px 10px rgba(0,0,0,0.6),0 0 12px rgba(198,251,61,0.45);position:relative;z-index:10;"></div>' +
        '<div id="yg-card-pendulum" style="display:flex;flex-direction:column;align-items:center;cursor:grab;transform:rotate(0deg);transform-origin:top center;will-change:transform;margin-top:-6px;">' +
          '<div style="pointer-events:none;">' + buildLanyardSvg(ROPE_LENGTH, ROPE_COLOR) + '</div>' +
          '<div style="position:relative;width:220px;border-radius:16px;overflow:hidden;box-shadow:0 24px 48px -8px rgba(0,0,0,0.85),0 0 32px rgba(198,251,61,0.3),inset 0 1px 0 rgba(255,255,255,0.65);border:2px solid #0c0e0d;background:' + CARD_BG + ';pointer-events:none;margin-top:-16px;">' +
            '<div style="display:flex;justify-content:center;padding:12px 0 4px;">' +
              '<div style="width:34px;height:10px;border-radius:9999px;background:#0c0e0d;border:1px solid rgba(12,14,13,0.4);display:flex;align-items:center;justify-content:center;">' +
                '<div style="width:24px;height:4px;border-radius:9999px;background:#000000;opacity:0.9;"></div>' +
              '</div>' +
            '</div>' +
            '<div style="padding:18px 16px 26px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;text-transform:uppercase;">' +
              '<span style="display:inline-block;padding:4px 10px;border-radius:9999px;background:#0c0e0d;color:' + CARD_BG + ';font-size:10px;font-weight:800;letter-spacing:0.14em;line-height:1;">' + CARD_EYEBROW + '</span>' +
              '<p style="margin:4px 0 0;font-size:19px;font-weight:800;color:' + TEXT_COLOR + ';letter-spacing:-0.01em;line-height:1.15;">' + CARD_NAME + '</p>' +
              '<p style="margin:0;font-size:13px;font-weight:700;color:' + TEXT_COLOR + ';letter-spacing:0.12em;">' + CARD_ROLE + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var pendulum = document.getElementById('yg-card-pendulum');
    if (!pendulum) return;

    var state = { angle: 0, vel: 0 };
    var rafId = null;
    var prevTime = null;
    var prevAngle = 0;
    var isDragging = false;
    var dragStartX = 0;
    var dragAngle0 = 0;

    function applyTransform() {
      pendulum.style.transform = 'rotate(' + (state.angle * (180 / Math.PI)).toFixed(3) + 'deg)';
    }

    function tick(now) {
      if (prevTime === null) prevTime = now;
      var dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      if (!isDragging) {
        var torque = -(GRAVITY / L) * Math.sin(state.angle) - (DAMPING / MASS) * state.vel - (SPRING_K / MASS) * state.angle;
        state.vel += torque * dt;
        state.angle += state.vel * dt;
        applyTransform();
        if (Math.abs(state.angle) > 0.001 || Math.abs(state.vel) > 0.001) {
          rafId = requestAnimationFrame(tick);
        } else {
          state.angle = 0;
          state.vel = 0;
          applyTransform();
          rafId = null;
        }
      } else {
        if (dt > 0) state.vel = (state.angle - prevAngle) / dt;
        prevAngle = state.angle;
        rafId = requestAnimationFrame(tick);
      }
    }

    function startPhysics() {
      if (rafId) cancelAnimationFrame(rafId);
      prevTime = null;
      rafId = requestAnimationFrame(tick);
    }

    pendulum.addEventListener('pointerdown', function (e) {
      pendulum.setPointerCapture(e.pointerId);
      pendulum.style.cursor = 'grabbing';
      isDragging = true;
      dragStartX = e.clientX;
      dragAngle0 = state.angle;
      prevAngle = state.angle;
      startPhysics();
    });

    pendulum.addEventListener('pointermove', function (e) {
      if (!isDragging) return;
      var dx = e.clientX - dragStartX;
      var next = Math.max(-1.4, Math.min(1.4, dragAngle0 - dx / L));
      state.angle = next;
      applyTransform();
    });

    function release(e) {
      if (!isDragging) return;
      try { pendulum.releasePointerCapture(e.pointerId); } catch (_) {}
      pendulum.style.cursor = 'grab';
      isDragging = false;
    }

    pendulum.addEventListener('pointerup', release);
    pendulum.addEventListener('pointercancel', release);

    pendulum.addEventListener('click', function () {
      if (Math.abs(state.vel) < 0.1 && Math.abs(state.angle) < 0.05) {
        state.vel = 4.0;
        startPhysics();
      }
    });

    // Subtle entrance swing to draw attention without distracting
    state.vel = 1.6;
    startPhysics();
  }

  function init() {
    var root = document.getElementById('hanging-card-root');
    if (!root) { setTimeout(init, 200); return; }
    mount(root);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
