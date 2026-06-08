(function () {
  'use strict';

  let currentStep = 0;
  const totalSteps = 5;

  let wizardData = {
    category: null,
    techStack: [],
    projectDesc: '',
    taskDescription: '',
    rules: [],
    customRules: '',
    aiType: 'free'
  };

  // === DOM Ready ===
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    loadTheme();
    renderUI();
    bindEvents();
    loadSavedPrompts();
  }

  // === Render ===
  function renderUI() {
    Templates.renderLangSwitcher('langSwitcher');
    Templates.renderStepIndicator('stepIndicator', currentStep);
    Templates.renderCategories('categoryGrid');
    Templates.renderCheckboxes('checkboxGroup');
    renderTechChips();
    updateNavButtons();
    applyTranslations();
    bindCategoryCards();
    bindExampleChips();
    bindTechChips();
    bindCheckboxes();
    bindAIToggle();
    updateAISelection();
  }

  function renderTechChips() {
    const container = document.getElementById('techChips');
    container.innerHTML = '';
    const clusters = I18N[currentLang]?.tech_clusters || I18N.en.tech_clusters;

    clusters.forEach(cluster => {
      const group = document.createElement('div');
      group.className = 'tech-cluster';

      const label = document.createElement('span');
      label.className = 'tech-cluster-label';
      label.textContent = cluster.name;
      group.appendChild(label);

      const chips = document.createElement('div');
      chips.className = 'tech-cluster-chips';

      cluster.options.forEach(opt => {
        const chip = document.createElement('button');
        chip.className = 'tech-chip';
        chip.textContent = opt.label;
        chip.type = 'button';
        chip.dataset.tech = opt.id;
        chip.title = opt.desc;
        if (wizardData.techStack.includes(opt.id)) {
          chip.classList.add('selected');
        }
        chips.appendChild(chip);
      });

      group.appendChild(chips);
      container.appendChild(group);
    });
  }

  function renderCurrentStep() {
    document.querySelectorAll('.step').forEach((el, i) => {
      el.classList.toggle('active', i === currentStep);
    });
    Templates.renderStepIndicator('stepIndicator', currentStep);
    updateNavButtons();
  }

  function updateNavButtons() {
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    const wizardNav = document.getElementById('wizardNav');

    if (currentStep === 0) {
      btnPrev.classList.add('hidden');
    } else {
      btnPrev.classList.remove('hidden');
    }

    if (currentStep === totalSteps - 1) {
      btnNext.textContent = t('btn_generate');
    } else {
      btnNext.textContent = t('btn_next');
    }
  }

  // === Events ===
  function bindEvents() {
    document.getElementById('btnPrev').addEventListener('click', prevStep);
    document.getElementById('btnNext').addEventListener('click', nextStep);
    document.getElementById('btnCopy').addEventListener('click', handleCopy);
    document.getElementById('btnDownload').addEventListener('click', handleDownload);
    document.getElementById('btnSave').addEventListener('click', handleSave);
    document.getElementById('btnNew').addEventListener('click', handleNew);
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    document.getElementById('projectDesc').addEventListener('input', e => {
      wizardData.projectDesc = e.target.value;
    });
    document.getElementById('taskDescription').addEventListener('input', e => {
      wizardData.taskDescription = e.target.value;
    });
    document.getElementById('customRules').addEventListener('input', e => {
      wizardData.customRules = e.target.value;
    });

    document.getElementById('aiTypeToggle').addEventListener('change', e => {
      wizardData.aiType = e.target.checked ? 'paid' : 'free';
      updateAISelection();
    });

    document.getElementById('langSwitcher').addEventListener('click', e => {
      if (e.target.classList.contains('lang-btn')) {
        setLang(e.target.dataset.lang);
        renderUI();
        loadSavedPrompts();
      }
    });

    document.getElementById('savedList').addEventListener('click', e => {
      const useBtn = e.target.closest('.use-btn');
      const deleteBtn = e.target.closest('.delete-btn');
      if (useBtn) handleUseSaved(parseInt(useBtn.dataset.index));
      if (deleteBtn) handleDeleteSaved(parseInt(deleteBtn.dataset.index));
    });
  }

  function bindCategoryCards() {
    document.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        wizardData.category = card.dataset.category;
        Templates.renderExamples('exampleChips', wizardData.category);
        bindExampleChips();
      });
    });
  }

  function bindExampleChips() {
    document.querySelectorAll('.example-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.getElementById('taskDescription').value = chip.textContent;
        wizardData.taskDescription = chip.textContent;
      });
    });
  }

  function bindTechChips() {
    document.querySelectorAll('.tech-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const tech = chip.dataset.tech;
        chip.classList.toggle('selected');
        if (wizardData.techStack.includes(tech)) {
          wizardData.techStack = wizardData.techStack.filter(t => t !== tech);
        } else {
          wizardData.techStack.push(tech);
        }
      });
    });
  }

  function bindCheckboxes() {
    document.querySelectorAll('.checkbox-item input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', () => {
        const item = cb.closest('.checkbox-item');
        item.classList.toggle('checked', cb.checked);
        wizardData.rules = Array.from(document.querySelectorAll('.checkbox-item input:checked')).map(el => el.value);
      });
    });
  }

  function bindAIToggle() {
    const container = document.querySelector('.ai-toggle-container');
    container.addEventListener('click', e => {
      const option = e.target.closest('.ai-option');
      if (!option) return;
      const isPaid = option.id === 'aiOptionPaid';
      document.getElementById('aiTypeToggle').checked = isPaid;
      wizardData.aiType = isPaid ? 'paid' : 'free';
      updateAISelection();
    });
  }

  function updateAISelection() {
    const isPaid = wizardData.aiType === 'paid';
    document.getElementById('aiOptionFree').classList.toggle('selected', !isPaid);
    document.getElementById('aiOptionPaid').classList.toggle('selected', isPaid);
  }

  // === Navigation ===
  function nextStep() {
    if (currentStep === totalSteps - 1) {
      generatePrompt();
      return;
    }

    if (currentStep === 0 && !wizardData.category) return;

    currentStep++;
    renderCurrentStep();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function prevStep() {
    if (currentStep > 0) {
      currentStep--;
      renderCurrentStep();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // === Generate ===
  function generatePrompt() {
    const prompt = PromptEngine.generate(wizardData);
    document.getElementById('promptOutput').textContent = prompt;

    document.querySelector('.wizard').classList.add('hidden');
    document.getElementById('wizardNav').classList.add('hidden');
    document.getElementById('stepIndicator').classList.add('hidden');
    document.getElementById('resultScreen').classList.remove('hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // === Export ===
  function handleCopy() {
    const text = document.getElementById('promptOutput').textContent;
    PromptEngine.copyToClipboard(text).then(() => {
      const btn = document.getElementById('btnCopy');
      const original = btn.textContent;
      btn.textContent = t('copied');
      setTimeout(() => btn.textContent = original, 2000);
    });
  }

  function handleDownload() {
    const text = document.getElementById('promptOutput').textContent;
    const cat = wizardData.category || 'prompt';
    const date = new Date().toISOString().slice(0, 10);
    PromptEngine.downloadAsTxt(text, `prompt-${cat}-${date}.txt`);
  }

  function handleSave() {
    const text = document.getElementById('promptOutput').textContent;
    Storage.save({ ...wizardData, prompt: text });
    loadSavedPrompts();
  }

  function handleNew() {
    wizardData = {
      category: null,
      techStack: [],
      projectDesc: '',
      taskDescription: '',
      rules: [],
      customRules: '',
      aiType: 'free'
    };
    currentStep = 0;

    document.getElementById('projectDesc').value = '';
    document.getElementById('taskDescription').value = '';
    document.getElementById('customRules').value = '';
    document.getElementById('aiTypeToggle').checked = false;

    document.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
    document.querySelectorAll('.checkbox-item').forEach(c => {
      c.classList.remove('checked');
      c.querySelector('input').checked = false;
    });

    document.querySelector('.wizard').classList.remove('hidden');
    document.getElementById('wizardNav').classList.remove('hidden');
    document.getElementById('stepIndicator').classList.remove('hidden');
    document.getElementById('resultScreen').classList.add('hidden');

    renderUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // === Saved ===
  function loadSavedPrompts() {
    const prompts = Storage.getAll();
    Templates.renderSavedList('savedList', prompts);
    document.getElementById('savedSection').classList.toggle('hidden', prompts.length === 0);
  }

  function handleUseSaved(index) {
    const prompts = Storage.getAll();
    const saved = prompts[index];
    if (!saved) return;

    wizardData = { ...saved };
    if (!Array.isArray(wizardData.techStack)) {
      wizardData.techStack = wizardData.techStack ? [wizardData.techStack] : [];
    }
    currentStep = 0;

    document.getElementById('projectDesc').value = saved.projectDesc || '';
    document.getElementById('taskDescription').value = saved.taskDescription || '';
    document.getElementById('customRules').value = saved.customRules || '';
    document.getElementById('aiTypeToggle').checked = saved.aiType === 'paid';

    document.querySelectorAll('.category-card').forEach(c => {
      c.classList.toggle('selected', c.dataset.category === saved.category);
    });

    if (saved.rules) {
      document.querySelectorAll('.checkbox-item input[type="checkbox"]').forEach(cb => {
        cb.checked = saved.rules.includes(cb.value);
        cb.closest('.checkbox-item').classList.toggle('checked', cb.checked);
      });
    }

    updateAISelection();

    document.querySelector('.wizard').classList.remove('hidden');
    document.getElementById('wizardNav').classList.remove('hidden');
    document.getElementById('stepIndicator').classList.remove('hidden');
    document.getElementById('resultScreen').classList.add('hidden');

    renderUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleDeleteSaved(index) {
    if (confirm(t('saved_confirm_delete'))) {
      Storage.remove(index);
      loadSavedPrompts();
    }
  }

  // === Theme ===
  function loadTheme() {
    const theme = ThemeStorage.get();
    if (theme === 'dark') {
      document.body.classList.add('dark');
      document.getElementById('themeToggle').textContent = '🌙';
    }
  }

  function toggleTheme() {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    ThemeStorage.set(isDark ? 'dark' : 'light');
    document.getElementById('themeToggle').textContent = isDark ? '🌙' : '☀️';
  }
})();
