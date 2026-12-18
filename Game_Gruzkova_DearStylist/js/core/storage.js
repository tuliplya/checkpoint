window.DS = window.DS || {};
DS.Store = {
  get(key, def) {
    try {
      const v = localStorage.getItem('ds_' + key);
      return v === null ? def : JSON.parse(v);
    } catch (e) {
      return def;
    }
  },
  
  set(key, value) {
    try {
      localStorage.setItem('ds_' + key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('Не удалось сохранить', key, e);
      return false;
    }
  },
  remove(key) {
    localStorage.removeItem('ds_' + key);
  }
};
