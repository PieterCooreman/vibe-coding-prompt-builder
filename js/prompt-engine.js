const PromptEngine = {
  generate(data) {
    const isPaid = data.aiType === 'paid';
    const lang = currentLang;
    const h = I18N[lang]?.prompt_headers || I18N.en.prompt_headers;
    const g = I18N[lang]?.guidelines || I18N.en.guidelines;
    const catInfo = I18N[lang]?.categories?.[data.category] || I18N.en.categories?.[data.category] || {};

    const sections = [];

    // Role / Persona
    if (catInfo.role) {
      sections.push(this.section(h.role, catInfo.role));
    }

    // Task
    sections.push(this.section(h.task, `${catInfo.icon || ''} ${catInfo.name || data.category}`));

    // Context
    if ((data.techStack && data.techStack.length > 0) || data.projectDesc) {
      let contextParts = [];
      if (data.techStack && data.techStack.length > 0) {
        const lang = currentLang;
        const clusters = I18N[lang]?.tech_clusters || I18N.en.tech_clusters;
        const allOptions = clusters.flatMap(c => c.options);
        const labels = data.techStack.map(id => {
          const opt = allOptions.find(o => o.id === id);
          return opt ? opt.label : id;
        });
        contextParts.push(`Tech stack: ${labels.join(', ')}`);
      }
      if (data.projectDesc) contextParts.push(data.projectDesc);
      sections.push(this.section(h.context, contextParts.join('\n')));
    }

    // Description
    if (data.taskDescription) {
      sections.push(this.section(h.description, data.taskDescription));
    }

    // Rules
    const selectedRules = data.rules || [];
    const customRules = data.customRules || '';
    if (selectedRules.length > 0 || customRules) {
      let ruleLines = [];
      selectedRules.forEach(ruleId => {
        const rule = (I18N[lang]?.rules || I18N.en.rules).find(r => r.id === ruleId);
        if (rule) ruleLines.push(`- ${rule.label}`);
      });
      if (customRules) ruleLines.push(`- ${customRules}`);
      sections.push(this.section(h.rules, ruleLines.join('\n')));
    }

    // Guidelines (CLAUDE.md principles)
    if (isPaid) {
      let guidelineLines = [
        `1. ${g.think}`,
        `2. ${g.simple}`,
        `3. ${g.surgical}`,
        `4. ${g.goal}`,
        `5. ${g.clarify}`,
        `6. ${g.suggest}`
      ];
      const extra = I18N[lang]?.guidelines_paid_extra || I18N.en.guidelines_paid_extra;
      extra.forEach((line, i) => {
        guidelineLines.push(`${7 + i}. ${line}`);
      });
      sections.push(this.section(h.guidelines, guidelineLines.join('\n')));
    } else {
      let guidelineLines = [
        `1. ${g.think}`,
        `2. ${g.simple}`,
        `3. ${g.surgical}`,
        `4. ${g.goal}`
      ];
      sections.push(this.section(h.guidelines, guidelineLines.join('\n')));
    }

    return sections.join('\n\n');
  },

  section(title, content) {
    return `## ${title}\n\n${content}`;
  },

  copyToClipboard(text) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
  },

  downloadAsTxt(text, filename) {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'prompt.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
};
