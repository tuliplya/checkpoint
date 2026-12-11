/* Таймер раунда с паузой. Считает по реальному времени, поэтому не «плывёт» при подтормаживании страницы. */
window.DS = window.DS || {};
DS.Timer = class {
  constructor(seconds, onTick, onEnd) {
    this.total = seconds;
    this.left = seconds;
    this.onTick = onTick;
    this.onEnd = onEnd;
    this.id = null;
  }
  start() {
    if (this.id) return;
    this.last = performance.now();
    this.id = setInterval(() => {
      const now = performance.now();
      this.left = Math.max(0, this.left - (now - this.last) / 1000);
      this.last = now;
      if (this.onTick) this.onTick(this.left, this.total);
      if (this.left <= 0) {
        this.stop();
        if (this.onEnd) this.onEnd();
      }
    }, 100);
    if (this.onTick) this.onTick(this.left, this.total);
  }
  pause() {
    if (this.id) {
      clearInterval(this.id);
      this.id = null;
    }
  }
  resume() {
    this.start();
  }
  stop() {
    this.pause();
  }
  get running() {
    return !!this.id;
  }
};
