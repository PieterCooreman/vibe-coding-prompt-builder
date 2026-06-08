const Storage = {
  KEY: 'pb_saved_prompts',

  getAll() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || [];
    } catch {
      return [];
    }
  },

  save(promptData) {
    const prompts = this.getAll();
    prompts.unshift({
      ...promptData,
      date: new Date().toISOString()
    });
    localStorage.setItem(this.KEY, JSON.stringify(prompts));
    return prompts;
  },

  remove(index) {
    const prompts = this.getAll();
    prompts.splice(index, 1);
    localStorage.setItem(this.KEY, JSON.stringify(prompts));
    return prompts;
  },

  clear() {
    localStorage.removeItem(this.KEY);
  }
};

const ThemeStorage = {
  KEY: 'pb_theme',

  get() {
    return localStorage.getItem(this.KEY) || 'light';
  },

  set(theme) {
    localStorage.setItem(this.KEY, theme);
  }
};
