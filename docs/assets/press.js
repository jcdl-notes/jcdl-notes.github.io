"use strict";
(() => {
  let press;
  let timer;
  function clearPress() {
    clearTimeout(timer);
    press?.target.classList.remove("touch-pressed");
    press = null;
  }
  document.addEventListener("pointerdown", event => {
    clearPress();
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    const target = event.target.closest("button:enabled, a[href]");
    if (!target) return;
    press = {target, id:event.pointerId, start:performance.now()};
    target.classList.add("touch-pressed");
  }, {passive:true});
  document.addEventListener("pointerup", event => {
    if (event.pointerId !== press?.id) return;
    // 快速轻点也要看得见反馈，不延迟原有点击动作。
    const remaining = 90 - (performance.now() - press.start);
    if (remaining > 0) timer = setTimeout(clearPress, remaining);
    else clearPress();
  }, {passive:true});
  document.addEventListener("pointercancel", clearPress);
  window.addEventListener("pagehide", clearPress);
  window.addEventListener("blur", clearPress);
})();
