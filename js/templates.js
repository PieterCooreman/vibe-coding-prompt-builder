const Templates = {
  renderCategories(containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    const cats = I18N[currentLang].categories || I18N.en.categories;

    Object.entries(cats).forEach(([key, cat]) => {
      const card = document.createElement('div');
      card.className = 'category-card';
      card.dataset.category = key;
      card.innerHTML = `
        <div class="category-icon">${cat.icon}</div>
        <div class="category-name">${cat.name}</div>
        <div class="category-desc">${cat.desc}</div>
      `;
      container.appendChild(card);
    });
  },

  renderExamples(containerId, categoryKey) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    const examples = I18N[currentLang].examples?.[categoryKey] || I18N.en.examples?.[categoryKey] || [];

    examples.forEach(example => {
      const chip = document.createElement('button');
      chip.className = 'example-chip';
      chip.textContent = example;
      chip.type = 'button';
      container.appendChild(chip);
    });
  },

  renderCheckboxes(containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    const rules = I18N[currentLang].rules || I18N.en.rules;

    rules.forEach(rule => {
      const item = document.createElement('label');
      item.className = 'checkbox-item';
      item.innerHTML = `
        <input type="checkbox" value="${rule.id}">
        <div>
          <div class="checkbox-label">${rule.label}</div>
          <div class="checkbox-desc">${rule.desc}</div>
        </div>
      `;
      container.appendChild(item);
    });
  },

  renderLangSwitcher(containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    const langs = [
      { code: 'nl', label: 'NL' },
      { code: 'en', label: 'EN' },
      { code: 'fr', label: 'FR' },
      { code: 'de', label: 'DE' },
      { code: 'es', label: 'ES' }
    ];

    langs.forEach(lang => {
      const btn = document.createElement('button');
      btn.className = 'lang-btn' + (currentLang === lang.code ? ' active' : '');
      btn.textContent = lang.label;
      btn.dataset.lang = lang.code;
      btn.type = 'button';
      container.appendChild(btn);
    });
  },

  renderStepIndicator(containerId, currentStep) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    const steps = I18N[currentLang].steps || I18N.nl.steps;

    steps.forEach((step, i) => {
      const dot = document.createElement('div');
      dot.className = 'step-dot';
      if (i < currentStep) dot.classList.add('done');
      if (i === currentStep) dot.classList.add('active');
      dot.title = step;
      container.appendChild(dot);
    });
  },

  renderSavedList(containerId, prompts) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    if (!prompts || prompts.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'saved-item-meta';
      empty.textContent = t('saved_empty');
      container.appendChild(empty);
      return;
    }

    prompts.forEach((prompt, index) => {
      const item = document.createElement('div');
      item.className = 'saved-item';

      const catInfo = I18N[currentLang].categories?.[prompt.category] || I18N.en.categories?.[prompt.category] || {};
      const date = new Date(prompt.date).toLocaleDateString(currentLang === 'nl' ? 'nl-NL' : currentLang === 'fr' ? 'fr-FR' : currentLang === 'de' ? 'de-DE' : currentLang === 'es' ? 'es-ES' : 'en-EN');

      item.innerHTML = `
        <div class="saved-item-info">
          <div class="saved-item-title">${catInfo.icon || ''} ${catInfo.name || prompt.category} — ${prompt.taskDescription?.substring(0, 60) || '...'}${(prompt.taskDescription?.length || 0) > 60 ? '...' : ''}</div>
          <div class="saved-item-meta">${date} · ${prompt.techStack || '—'}</div>
        </div>
        <div class="saved-item-actions">
          <button class="use-btn" data-index="${index}">${t('btn_use')}</button>
          <button class="delete delete-btn" data-index="${index}">${t('btn_delete')}</button>
        </div>
      `;
      container.appendChild(item);
    });
  }
};
