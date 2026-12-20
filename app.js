/* SHERVEXION AI — Complete Client-Side Business, Productivity & Education Engine */
document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEYS = {
    TASKS: 'shervexion_prod_tasks_v2',
    PREFS: 'shervexion_prefs_v2',
    FEEDBACK: 'shervexion_feedback_v2',
    EDU_PAPER: 'shervexion_edu_paper_v2'
  };

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }

  /* =========================================================
     1. DISPLAY PREFERENCES (Text Size & Surface Contrast)
     ========================================================= */
  function loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.PREFS) || '{}');
      document.body.classList.remove('text-small', 'text-large', 'contrast-high');
      if (saved.textSize === 'small') document.body.classList.add('text-small');
      if (saved.textSize === 'large') document.body.classList.add('text-large');
      if (saved.contrast === 'high') document.body.classList.add('contrast-high');

      const sizeEl = document.getElementById('prefTextSize');
      const contrastEl = document.getElementById('prefContrast');
      if (sizeEl && saved.textSize) sizeEl.value = saved.textSize;
      if (contrastEl && saved.contrast) contrastEl.value = saved.contrast;
    } catch (e) {
      // Ignore storage read errors
    }
  }
  loadPrefs();

  const settingsModal = document.getElementById('settingsModal');
  const openSettingsBtn = document.getElementById('openSettingsBtn');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const savePrefsBtn = document.getElementById('savePrefsBtn');

  if (openSettingsBtn && settingsModal) {
    openSettingsBtn.addEventListener('click', () => settingsModal.classList.add('open'));
  }
  if (closeSettingsBtn && settingsModal) {
    closeSettingsBtn.addEventListener('click', () => settingsModal.classList.remove('open'));
  }
  if (savePrefsBtn) {
    savePrefsBtn.addEventListener('click', () => {
      const textSize = document.getElementById('prefTextSize')?.value || 'default';
      const contrast = document.getElementById('prefContrast')?.value || 'standard';
      localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify({ textSize, contrast }));
      loadPrefs();
      if (settingsModal) settingsModal.classList.remove('open');
    });
  }

  /* =========================================================
     2. HOMEPAGE FEEDBACK FORM (Validated Local Storage)
     ========================================================= */
  const homeFeedbackForm = document.getElementById('homeFeedbackForm');
  if (homeFeedbackForm) {
    homeFeedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('fbName')?.value || '').trim();
      const category = document.getElementById('fbCategory')?.value || 'General';
      const message = (document.getElementById('fbMessage')?.value || '').trim();
      const errEl = document.getElementById('fbError');
      const okEl = document.getElementById('fbSuccess');

      if (errEl) { errEl.textContent = ''; errEl.classList.remove('visible'); }
      if (okEl) okEl.style.display = 'none';

      if (name.length < 2) {
        if (errEl) { errEl.textContent = 'Please enter your name (at least 2 characters).'; errEl.classList.add('visible'); }
        return;
      }
      if (message.length < 8) {
        if (errEl) { errEl.textContent = 'Please enter a valid suggestion (at least 8 characters).'; errEl.classList.add('visible'); }
        return;
      }

      try {
        const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.FEEDBACK) || '[]');
        list.unshift({ name, category, message, savedAt: new Date().toISOString() });
        localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(list.slice(0, 30)));
        homeFeedbackForm.reset();
        if (okEl) {
          okEl.textContent = 'Feedback note saved locally on this device.';
          okEl.style.display = 'block';
        }
      } catch (err) {
        if (errEl) { errEl.textContent = 'Unable to save locally. Please check browser storage.'; errEl.classList.add('visible'); }
      }
    });
  }

  /* =========================================================
     3. WORKSPACE NAVIGATION & SIDEBAR SWITCHING
     ========================================================= */
  const studioNavBtns = document.querySelectorAll('.studio-nav-btn[data-studio]');
  const studioViews = document.querySelectorAll('.studio-view');
  const activeStudioTitle = document.getElementById('activeStudioTitle');
  const appSidebar = document.getElementById('appSidebar');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');

  const STUDIO_LABELS = {
    productivity: 'Productivity Studio',
    documents: 'AI Document Studio',
    education: 'Education Studio',
    intelligence: 'Business Intelligence (Coming Soon)',
    marketing: 'Brand & Marketing (Coming Soon)',
    operations: 'Business Operations (Coming Soon)'
  };

  function activateStudio(studioKey) {
    const key = STUDIO_LABELS[studioKey] ? studioKey : 'productivity';
    studioNavBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.studio === key);
    });
    studioViews.forEach((view) => {
      view.style.display = view.id === `view-${key}` ? 'block' : 'none';
    });
    if (activeStudioTitle) activeStudioTitle.textContent = STUDIO_LABELS[key];
    if (appSidebar) appSidebar.classList.remove('open');
    if (sidebarBackdrop) sidebarBackdrop.classList.remove('open');
  }

  if (studioNavBtns.length) {
    studioNavBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.studio;
        history.replaceState(null, '', `#${target}`);
        activateStudio(target);
      });
    });

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && STUDIO_LABELS[initialHash]) {
      activateStudio(initialHash);
    }
  }

  if (mobileMenuBtn && appSidebar && sidebarBackdrop) {
    mobileMenuBtn.addEventListener('click', () => {
      appSidebar.classList.add('open');
      sidebarBackdrop.classList.add('open');
    });
    sidebarBackdrop.addEventListener('click', () => {
      appSidebar.classList.remove('open');
      sidebarBackdrop.classList.remove('open');
    });
  }

  /* =========================================================
     4. PRODUCTIVITY STUDIO (Separate Tasks & Milestones + Filters)
     ========================================================= */
  let tasks = [];
  let lastDeletedTask = null;
  let undoTimer = null;

  function loadTasks() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS) || '[]');
      tasks = Array.isArray(raw) ? raw : [];
    } catch (e) {
      tasks = [];
    }
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }

  const taskForm = document.getElementById('taskForm');
  const taskListContainer = document.getElementById('taskListContainer');
  const taskFilter = document.getElementById('taskFilter');
  const undoToast = document.getElementById('undoToast');
  const undoToastMsg = document.getElementById('undoToastMsg');
  const undoRestoreBtn = document.getElementById('undoRestoreBtn');

  function showUndoToast(item) {
    lastDeletedTask = item;
    if (!undoToast || !undoToastMsg) return;
    undoToastMsg.textContent = `Deleted "${item.title.slice(0, 30)}"`;
    undoToast.classList.add('visible');
    clearTimeout(undoTimer);
    undoTimer = setTimeout(() => {
      undoToast.classList.remove('visible');
      lastDeletedTask = null;
    }, 7000);
  }

  if (undoRestoreBtn) {
    undoRestoreBtn.addEventListener('click', () => {
      if (!lastDeletedTask) return;
      tasks.unshift(lastDeletedTask);
      lastDeletedTask = null;
      saveTasks();
      renderTasks();
      if (undoToast) undoToast.classList.remove('visible');
    });
  }

  function buildItemRowHTML(item) {
    const prioClass =
      item.priority === 'High'
        ? 'badge-high'
        : item.priority === 'Low'
        ? 'badge-low'
        : 'badge-medium';
    const deadlineStr = item.deadline ? ` &bull; Due: ${escapeHTML(item.deadline)}` : '';
    const projectStr = item.project ? `Project: ${escapeHTML(item.project)} &bull; ` : '';

    return `
      <div class="task-row ${item.completed ? 'completed' : ''}" data-id="${escapeHTML(item.id)}">
        <div class="task-left">
          <input type="checkbox" class="task-check" ${item.completed ? 'checked' : ''} aria-label="Mark completed" />
          <div>
            <div class="task-title">${escapeHTML(item.title)}</div>
            <div class="task-meta">${projectStr}${escapeHTML(item.type)}${deadlineStr}</div>
          </div>
        </div>
        <div class="task-actions">
          <span class="badge ${prioClass}">${escapeHTML(item.priority)}</span>
          <button type="button" class="btn btn-secondary btn-xs edit-task-btn">Edit</button>
          <button type="button" class="btn btn-danger-ghost btn-xs del-task-btn">Delete</button>
        </div>
      </div>
    `;
  }

  function renderTasks() {
    if (!taskListContainer) return;
    const total = tasks.length;
    const done = tasks.filter((t) => t.completed).length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);

    const pctLabel = document.getElementById('progressPercentLabel');
    const statsText = document.getElementById('progressStatsText');
    const barFill = document.getElementById('progressBarFill');

    if (pctLabel) pctLabel.textContent = `${pct}% Complete`;
    if (statsText) {
      const mTotal = tasks.filter((t) => t.type === 'Milestone').length;
      const mDone = tasks.filter((t) => t.type === 'Milestone' && t.completed).length;
      statsText.textContent = `${done}/${total} total items done (${mDone}/${mTotal} milestones completed).`;
    }
    if (barFill) barFill.style.width = `${pct}%`;

    const filterVal = taskFilter ? taskFilter.value : 'all';
    const filtered = tasks.filter((t) => {
      if (filterVal === 'pending') return !t.completed;
      if (filterVal === 'completed') return t.completed;
      if (filterVal === 'Milestone') return t.type === 'Milestone';
      return true;
    });

    if (filtered.length === 0) {
      taskListContainer.innerHTML =
        '<p style="color: var(--text-muted); font-size: 13.5px; padding: 8px 0;">No matching items. Add a Daily Task or Project Milestone above.</p>';
      return;
    }

    const milestones = filtered.filter((t) => t.type === 'Milestone');
    const dailyTasks = filtered.filter((t) => t.type !== 'Milestone');

    let html = '';
    if (milestones.length > 0) {
      html += `<div class="sidebar-label" style="margin: 6px 0 8px;">Project Milestones (${milestones.length})</div>`;
      html += milestones.map(buildItemRowHTML).join('');
    }
    if (dailyTasks.length > 0) {
      html += `<div class="sidebar-label" style="margin: 14px 0 8px;">Daily Tasks (${dailyTasks.length})</div>`;
      html += dailyTasks.map(buildItemRowHTML).join('');
    }
    taskListContainer.innerHTML = html;
  }

  if (taskForm) {
    loadTasks();
    renderTasks();

    const cancelEditBtn = document.getElementById('cancelEditTaskBtn');
    const saveTaskBtn = document.getElementById('saveTaskBtn');
    const formHeading = document.getElementById('taskFormHeading');

    function resetTaskFormMode() {
      taskForm.reset();
      const editField = document.getElementById('editTaskId');
      if (editField) editField.value = '';
      if (formHeading) formHeading.textContent = 'Add Task or Project Milestone';
      if (saveTaskBtn) saveTaskBtn.textContent = 'Add to Planner';
      if (cancelEditBtn) cancelEditBtn.style.display = 'none';
    }

    if (cancelEditBtn) {
      cancelEditBtn.addEventListener('click', resetTaskFormMode);
    }

    taskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const errEl = document.getElementById('taskFormError');
      if (errEl) { errEl.textContent = ''; errEl.classList.remove('visible'); }

      const title = (document.getElementById('taskTitle')?.value || '').trim();
      const project = (document.getElementById('taskProject')?.value || '').trim();
      const type = document.getElementById('taskType')?.value || 'Daily Task';
      const priority = document.getElementById('taskPriority')?.value || 'Medium';
      const deadline = document.getElementById('taskDeadline')?.value || '';
      const editId = document.getElementById('editTaskId')?.value || '';

      if (title.length < 2) {
        if (errEl) {
          errEl.textContent = 'Please enter a valid task or milestone title (minimum 2 characters).';
          errEl.classList.add('visible');
        }
        return;
      }

      if (editId) {
        const idx = tasks.findIndex((t) => t.id === editId);
        if (idx !== -1) {
          tasks[idx] = { ...tasks[idx], title, project, type, priority, deadline };
        }
      } else {
        tasks.unshift({
          id: 't_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          title,
          project,
          type,
          priority,
          deadline,
          completed: false,
          createdAt: new Date().toISOString()
        });
      }

      saveTasks();
      renderTasks();
      resetTaskFormMode();
    });

    if (taskFilter) {
      taskFilter.addEventListener('change', renderTasks);
    }

    if (taskListContainer) {
      taskListContainer.addEventListener('click', (e) => {
        const row = e.target.closest('.task-row');
        if (!row) return;
        const id = row.dataset.id;
        const idx = tasks.findIndex((t) => t.id === id);
        if (idx === -1) return;

        if (e.target.classList.contains('task-check')) {
          tasks[idx].completed = e.target.checked;
          saveTasks();
          renderTasks();
        } else if (e.target.classList.contains('edit-task-btn')) {
          const item = tasks[idx];
          document.getElementById('editTaskId').value = item.id;
          document.getElementById('taskTitle').value = item.title;
          document.getElementById('taskProject').value = item.project || '';
          document.getElementById('taskType').value = item.type || 'Daily Task';
          document.getElementById('taskPriority').value = item.priority || 'Medium';
          document.getElementById('taskDeadline').value = item.deadline || '';
          if (formHeading) formHeading.textContent = 'Edit Planner Item';
          if (saveTaskBtn) saveTaskBtn.textContent = 'Save Changes';
          if (cancelEditBtn) cancelEditBtn.style.display = 'inline-flex';
          taskForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else if (e.target.classList.contains('del-task-btn')) {
          const removed = tasks.splice(idx, 1)[0];
          saveTasks();
          renderTasks();
          showUndoToast(removed);
        }
      });
    }
  }

  /* =========================================================
     5. AI DOCUMENT STUDIO (Structured Templates + A4 Print)
     ========================================================= */
  const docBuilderForm = document.getElementById('docBuilderForm');
  const businessDocSheet = document.getElementById('businessDocSheet');
  const printBusinessDocBtn = document.getElementById('printBusinessDocBtn');
  const copyBusinessDocBtn = document.getElementById('copyBusinessDocBtn');

  if (docBuilderForm && businessDocSheet) {
    docBuilderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const errEl = document.getElementById('docFormError');
      if (errEl) { errEl.textContent = ''; errEl.classList.remove('visible'); }

      const templateType = document.getElementById('docTemplateType')?.value || 'proposal';
      const org = (document.getElementById('docOrgName')?.value || '').trim();
      const client = (document.getElementById('docClientName')?.value || '').trim();
      const title = (document.getElementById('docProjectTitle')?.value || '').trim();
      const rawObjectives = (document.getElementById('docObjectives')?.value || '').trim();

      if (!org || !client || !title || rawObjectives.length < 5) {
        if (errEl) {
          errEl.textContent = 'Please complete Organization, Client, Title, and Objectives before building.';
          errEl.classList.add('visible');
        }
        return;
      }

      const today = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });

      const lines = rawObjectives
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => `&bull; ${escapeHTML(l)}`)
        .join('<br>');

      const docHeading =
        templateType === 'report'
          ? 'PROFESSIONAL PERFORMANCE REPORT'
          : templateType === 'brief'
          ? 'CLIENT PROJECT BRIEF'
          : 'BUSINESS PROPOSAL';

      const sec2Label =
        templateType === 'report'
          ? '2. Key Operational Highlights &amp; Outcomes'
          : templateType === 'brief'
          ? '2. Project Requirements &amp; Target Deliverables'
          : '2. Proposed Scope of Work &amp; Deliverables';

      const sec3Label =
        templateType === 'report'
          ? '3. Next-Month Action Plan &amp; Review Sign-Off'
          : '3. Execution Timeline &amp; Approval Sign-Off';

      businessDocSheet.innerHTML = `
        <div class="paper-header">
          <h2 style="font-size: 20px; font-weight: 700;">${docHeading}: ${escapeHTML(title)}</h2>
          <div class="paper-meta">Prepared by: <strong>${escapeHTML(org)}</strong> &bull; Prepared for: <strong>${escapeHTML(client)}</strong> &bull; Date: ${escapeHTML(today)}</div>
        </div>
        <div class="doc-block">
          <strong>1. Executive Overview</strong>
          <p style="margin-top: 6px;">This structured document outlines the objectives, operational scope, and delivery framework for <strong>${escapeHTML(title)}</strong> between <strong>${escapeHTML(org)}</strong> and <strong>${escapeHTML(client)}</strong>.</p>
        </div>
        <div class="doc-block">
          <strong>${sec2Label}</strong>
          <p style="margin-top: 6px; line-height: 1.7;">${lines}</p>
        </div>
        <div class="doc-block" style="border-bottom: none;">
          <strong>${sec3Label}</strong>
          <p style="margin-top: 6px;">Phase 1: Requirement Alignment &bull; Phase 2: Core Execution &bull; Phase 3: Final Handover &amp; Sign-Off.</p>
          <p style="margin-top: 14px; font-size: 12.5px;">Authorized Signatory (${escapeHTML(org)}): ______________________ &nbsp;&nbsp; Client Acceptance (${escapeHTML(client)}): ______________________</p>
        </div>
      `;
      businessDocSheet.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (printBusinessDocBtn) {
    printBusinessDocBtn.addEventListener('click', () => {
      document.body.classList.remove('print-student', 'print-answers');
      window.print();
    });
  }

  if (copyBusinessDocBtn && businessDocSheet) {
    copyBusinessDocBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(businessDocSheet.innerText.trim());
        const old = copyBusinessDocBtn.textContent;
        copyBusinessDocBtn.textContent = 'Copied!';
        setTimeout(() => { copyBusinessDocBtn.textContent = old; }, 1600);
      } catch (e) {
        alert('Select the document text directly to copy.');
      }
    });
  }

  /* =========================================================
     6. EDUCATION STUDIO (Preserved Dual-Print Teacher Studio)
     ========================================================= */
  const eduQuestionForm = document.getElementById('eduQuestionForm');
  const eduQuestionsSection = document.getElementById('eduQuestionsSection');
  const eduAnswersList = document.getElementById('eduAnswersList');
  const printStudentBtn = document.getElementById('printStudentBtn');
  const printAnswersBtn = document.getElementById('printAnswersBtn');
  const resetEduSampleBtn = document.getElementById('resetEduSampleBtn');

  let eduItems = [
    {
      qEn: 'Which mirror is used as a rear-view mirror in vehicles?',
      qHi: 'वाहनों में पश्च-दृश्य दर्पण के रूप में किस दर्पण का उपयोग किया जाता है?',
      ans: 'Convex mirror / उत्तल दर्पण — Provides a wider field of view and forms an erect image.'
    }
  ];

  function renderEduPaper() {
    if (!eduQuestionsSection || !eduAnswersList) return;
    const titleInput = document.getElementById('eduPaperTitle');
    const metaInput = document.getElementById('eduPaperMeta');
    const renderTitle = document.getElementById('renderPaperTitle');
    const renderMeta = document.getElementById('renderPaperMeta');

    if (renderTitle && titleInput) renderTitle.textContent = titleInput.value.trim() || 'Assessment Worksheet';
    if (renderMeta && metaInput) renderMeta.textContent = metaInput.value.trim() || 'Subject & Marks';

    eduQuestionsSection.innerHTML = eduItems
      .map(
        (item, idx) => `
        <div class="q-block">
          <strong>Q${idx + 1}.</strong> ${escapeHTML(item.qEn)}
          ${item.qHi ? `<span class="q-hindi">${escapeHTML(item.qHi)}</span>` : ''}
        </div>
      `
      )
      .join('');

    eduAnswersList.innerHTML = eduItems
      .map(
        (item, idx) => `
        <div class="q-block">
          <strong>Ans ${idx + 1}.</strong> ${escapeHTML(item.ans)}
        </div>
      `
      )
      .join('');
  }

  if (eduQuestionForm) {
    eduQuestionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const errEl = document.getElementById('eduFormError');
      if (errEl) { errEl.textContent = ''; errEl.classList.remove('visible'); }

      const qEn = (document.getElementById('eduQuestionEn')?.value || '').trim();
      const qHi = (document.getElementById('eduQuestionHi')?.value || '').trim();
      const ans = (document.getElementById('eduAnswerText')?.value || '').trim();

      if (qEn.length < 3 || ans.length < 1) {
        if (errEl) {
          errEl.textContent = 'Please enter both a Question (English) and an Answer Key entry.';
          errEl.classList.add('visible');
        }
        return;
      }

      eduItems.push({ qEn, qHi, ans });
      renderEduPaper();
      document.getElementById('eduQuestionEn').value = '';
      document.getElementById('eduQuestionHi').value = '';
      document.getElementById('eduAnswerText').value = '';
    });
  }

  if (resetEduSampleBtn) {
    resetEduSampleBtn.addEventListener('click', () => {
      eduItems = [
        {
          qEn: 'Which mirror is used as a rear-view mirror in vehicles?',
          qHi: 'वाहनों में पश्च-दृश्य दर्पण के रूप में किस दर्पण का उपयोग किया जाता है?',
          ans: 'Convex mirror / उत्तल दर्पण — Provides a wider field of view and forms an erect image.'
        },
        {
          qEn: 'State Ohm’s Law and write its mathematical formula.',
          qHi: 'ओम का नियम लिखिए तथा इसका गणितीय सूत्र बताइए।',
          ans: 'At constant temperature, current (I) is directly proportional to voltage (V): V = I × R.'
        }
      ];
      renderEduPaper();
    });
  }

  if (printStudentBtn) {
    printStudentBtn.addEventListener('click', () => {
      document.body.classList.remove('print-answers');
      document.body.classList.add('print-student');
      window.print();
    });
  }

  if (printAnswersBtn) {
    printAnswersBtn.addEventListener('click', () => {
      document.body.classList.remove('print-student');
      document.body.classList.add('print-answers');
      window.print();
    });
  }

  window.addEventListener('afterprint', () => {
    document.body.classList.remove('print-student', 'print-answers');
  });

  /* =========================================================
     7. JSON BACKUP EXPORT & RESTORE (Data Portability)
     ========================================================= */
  function downloadBackup() {
    const payload = {
      exportedAt: new Date().toISOString(),
      platform: 'SHERVEXION AI Workspace',
      tasks,
      preferences: JSON.parse(localStorage.getItem(STORAGE_KEYS.PREFS) || '{}')
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shervexion-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  const exportBackupBtn = document.getElementById('exportBackupBtn');
  const modalExportBtn = document.getElementById('modalExportBtn');
  const importBackupInput = document.getElementById('importBackupInput');

  if (exportBackupBtn) exportBackupBtn.addEventListener('click', downloadBackup);
  if (modalExportBtn) modalExportBtn.addEventListener('click', downloadBackup);

  if (importBackupInput) {
    importBackupInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          if (Array.isArray(parsed.tasks)) {
            tasks = parsed.tasks;
            saveTasks();
            renderTasks();
            
            alert('Backup restored successfully.');
            if (settingsModal) settingsModal.classList.remove('open');
          } else {
            alert('Invalid backup file format.');
          }
        } catch (err) {
          alert('Could not read JSON backup file.');
        }
      };
      reader.readAsText(file);
    });
  }
});
(function initAiStudyAssistant() {
  const form = document.getElementById('aiStudyForm');
  if (!form) return;

  const langSelect = document.getElementById('aiStudyLang');
  const sampleSelect = document.getElementById('aiStudyQuickTopic');
  const topicInput = document.getElementById('aiStudyInput');
  const errorBox = document.getElementById('aiStudyError');
  const submitBtn = document.getElementById('aiStudySubmitBtn');
  const clearBtn = document.getElementById('aiStudyClearBtn');
  const loader = document.getElementById('aiStudyLoader');
  const outputBox = document.getElementById('aiStudyOutput');
  const subjectBadge = document.getElementById('aiStudySubjectBadge');
  const explanationEl = document.getElementById('aiStudyExplanation');
  const notesListEl = document.getElementById('aiStudyNotesList');
  const mcqListEl = document.getElementById('aiStudyMcqList');
  const saveTaskBtn = document.getElementById('aiStudySaveTaskBtn');

  let lastTopicTitle = '';

  function showError(msg) {
    if (!errorBox) return;
    errorBox.textContent = msg;
    errorBox.style.display = msg ? 'block' : 'none';
  }

  if (sampleSelect && topicInput) {
    sampleSelect.addEventListener('change', () => {
      if (sampleSelect.value) {
        topicInput.value = sampleSelect.value;
        showError('');
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (topicInput) topicInput.value = '';
      if (sampleSelect) sampleSelect.value = '';
      if (outputBox) outputBox.style.display = 'none';
      showError('');
    });
  }

  if (saveTaskBtn) {
    saveTaskBtn.addEventListener('click', () => {
      const taskTitleInput = document.getElementById('taskTitle');
      const navProdBtn = document.querySelector('[data-view="productivity"]');
      if (navProdBtn) navProdBtn.click();
      if (taskTitleInput) {
        taskTitleInput.value = 'Revise: ' + (lastTopicTitle || 'AI Study Topic');
        taskTitleInput.focus();
      }
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    showError('');

    const topic = (topicInput?.value || '').trim();
    const language = langSelect?.value || 'Hinglish';

    if (topic.length < 3) {
      showError('Please enter at least 3 characters for your study topic or notes.');
      return;
    }

    lastTopicTitle = topic.slice(0, 60);
    if (submitBtn) submitBtn.disabled = true;
    if (loader) loader.style.display = 'block';
    if (outputBox) outputBox.style.display = 'none';

    try {
      const res = await fetch('/api/study', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, language })
      });

      const data = await res.json();

      if (!res.ok || !data.ok || !data.result) {
        showError(data.error || 'Could not generate study response. Please try again.');
        return;
      }

      const result = data.result;

      if (subjectBadge) {
        subjectBadge.textContent = 'Subject: ' + (result.subject || 'General Study') + ' (' + language + ')';
      }

      if (explanationEl) {
        explanationEl.textContent = result.explanation || '';
      }

      if (notesListEl) {
        notesListEl.innerHTML = '';
        const notes = Array.isArray(result.shortNotes) ? result.shortNotes : [];
        notes.forEach((note) => {
          const li = document.createElement('li');
          li.style.marginBottom = '4px';
          li.textContent = note;
          notesListEl.appendChild(li);
        });
      }

      if (mcqListEl) {
        mcqListEl.innerHTML = '';
        const mcqs = Array.isArray(result.mcqs) ? result.mcqs : [];
        mcqs.forEach((q, idx) => {
          const card = document.createElement('div');
          card.style.padding = '10px';
          card.style.borderRadius = '8px';
          card.style.background = 'rgba(255,255,255,0.03)';
          card.style.border = '1px solid rgba(255,255,255,0.08)';

          const qTitle = document.createElement('div');
          qTitle.style.fontSize = '13.5px';
          qTitle.style.fontWeight = '600';
          qTitle.style.marginBottom = '8px';
          qTitle.textContent = 'Q' + (idx + 1) + '. ' + (q.question || '');
          card.appendChild(qTitle);

          const feedback = document.createElement('div');
          feedback.style.fontSize = '12.5px';
          feedback.style.marginTop = '8px';
          feedback.style.display = 'none';

          const options = Array.isArray(q.options) ? q.options : [];
          options.forEach((optText, optIdx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = String.fromCharCode(65 + optIdx) + '. ' + optText;
            btn.style.display = 'block';
            btn.style.width = '100%';
            btn.style.textAlign = 'left';
            btn.style.padding = '7px 10px';
            btn.style.marginBottom = '5px';
            btn.style.borderRadius = '6px';
            btn.style.border = '1px solid rgba(255,255,255,0.14)';
            btn.style.background = 'transparent';
            btn.style.color = 'inherit';
            btn.style.fontSize = '13px';
            btn.style.cursor = 'pointer';

            btn.addEventListener('click', () => {
              const isCorrect = optIdx === Number(q.answerIndex);
              btn.style.borderColor = isCorrect ? '#22c55e' : '#ff3b5c';
              btn.style.background = isCorrect ? 'rgba(34,197,94,0.16)' : 'rgba(255,59,92,0.16)';
              feedback.style.display = 'block';
              feedback.style.color = isCorrect ? '#4ade80' : '#ff6b86';
              const correctLetter = String.fromCharCode(65 + Number(q.answerIndex || 0));
              feedback.textContent = (isCorrect ? 'Correct! ' : 'Incorrect (Answer: ' + correctLetter + '). ') + (q.explanation || '');
            });

            card.appendChild(btn);
          });

          card.appendChild(feedback);
          mcqListEl.appendChild(card);
        });
      }

      if (outputBox) outputBox.style.display = 'block';
    } catch (err) {
      showError('Network error while connecting to AI Study Engine. Please check internet and retry.');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (loader) loader.style.display = 'none';
    }
  });
})();
/* =========================================================
   SHERVEXION AI — STAGE 2: SPACED REVISION & WEAK TOPIC ENGINE
   Appended safely at bottom of app.js (Zero breaking changes)
   ========================================================= */
(function initShervexionStage2() {
  const WEAK_KEY = "shervexion_weak_topics_v1";
  const PLAN_KEY = "shervexion_spaced_revisions_v1";

  function loadList(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch (_) {
      return [];
    }
  }

  function saveList(key, arr) {
    try {
      localStorage.setItem(key, JSON.stringify(arr));
    } catch (_) {}
  }

  function formatFutureDate(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
  }

  function injectStage2Panel() {
    const addRevBtn = Array.from(document.querySelectorAll("button")).find(
      (b) => b.textContent && b.textContent.includes("Add Revision")
    );
    if (!addRevBtn || document.getElementById("svx-stage2-box")) return;

    const topicInput = document.querySelector("textarea");
    const rawTopic = (topicInput && topicInput.value.trim()) || "Current Study Topic";
    const shortTopic = rawTopic.length > 48 ? rawTopic.slice(0, 48) + "..." : rawTopic;

    // Hijack old single button safely to schedule Day 1, Day 3, Day 7
    addRevBtn.textContent = "✓ Save Day 1, Day 3 & Day 7 Revision Plan";

    const box = document.createElement("div");
    box.id = "svx-stage2-box";
    box.style.cssText =
      "margin:14px 0;padding:14px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;";

    const d1 = formatFutureDate(1);
    const d3 = formatFutureDate(3);
    const d7 = formatFutureDate(7);

    box.innerHTML = `
      <div style="font-weight:700;font-size:14px;color:#1e3a8a;margin-bottom:6px;">
        📅 Spaced Revision Schedule (${shortTopic})
      </div>
      <div style="font-size:13px;color:#1e40af;line-height:1.55;">
        • <b>Day 1 (${d1}):</b> 10-min quick active recall & short notes check<br>
        • <b>Day 3 (${d3}):</b> Re-attempt 5 MCQs without looking at notes<br>
        • <b>Day 7 (${d7}):</b> Final exam-speed self-test & weak-point lock
      </div>
      <div id="svx-rev-status" style="margin-top:8px;font-size:12.5px;font-weight:600;color:#059669;"></div>
    `;

    addRevBtn.parentNode.insertBefore(box, addRevBtn.nextSibling);

    addRevBtn.addEventListener("click", () => {
      const plans = loadList(PLAN_KEY);
      const tasks = [
        { id: Date.now() + 1, topic: shortTopic, stage: "Day 1 Recall", due: d1, done: false },
        { id: Date.now() + 2, topic: shortTopic, stage: "Day 3 MCQ Check", due: d3, done: false },
        { id: Date.now() + 3, topic: shortTopic, stage: "Day 7 Final Lock", due: d7, done: false }
      ];
      saveList(PLAN_KEY, [...tasks, ...plans]);

      // Also push into existing Productivity Studio tasks if standard key exists
      ["tasks", "shervexion_tasks", "plannerItems", "svx_tasks"].forEach((k) => {
        const existing = localStorage.getItem(k);
        if (existing) {
          try {
            const parsed = JSON.parse(existing);
            if (Array.isArray(parsed)) {
              tasks.forEach((t) =>
                parsed.unshift({
                  id: t.id,
                  title: `[${t.stage} - ${t.due}] ${t.topic}`,
                  text: `[${t.stage} - ${t.due}] ${t.topic}`,
                  completed: false,
                  done: false,
                  category: "Revision"
                })
              );
              localStorage.setItem(k, JSON.stringify(parsed));
            }
          } catch (_) {}
        }
      });

      const statusEl = document.getElementById("svx-rev-status");
      if (statusEl) {
        statusEl.textContent = "✅ Day 1, Day 3 & Day 7 revision tasks saved! Check tracker below.";
      }
      renderTracker();
    });
  }

  function renderTracker() {
    let host = document.getElementById("svx-tracker-dashboard");
    const targetParent =
      document.querySelector(".container") || document.querySelector("main") || document.body;

    if (!host) {
      host = document.createElement("div");
      host.id = "svx-tracker-dashboard";
      host.style.cssText =
        "margin:18px auto;max-width:1120px;padding:16px;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;box-shadow:0 4px 12px rgba(15,23,42,0.05);";
      targetParent.appendChild(host);
    }

    const plans = loadList(PLAN_KEY);
    const weaks = loadList(WEAK_KEY);
    const completedCount = plans.filter((p) => p.done).length;

    host.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <strong style="font-size:15px;color:#0f172a;">🎯 Student Revision & Weak Topic Tracker</strong>
        <span style="font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;background:#eff6ff;color:#2563eb;">
          ${completedCount}/${plans.length} Revisions Done
        </span>
      </div>
      <div style="font-size:13px;color:#475569;margin-bottom:10px;">
        <b>Active Day 1–3–7 Queue:</b> ${
          plans.length === 0
            ? "No revision tasks saved yet. Generate a topic and click Save Revision Plan."
            : ""
        }
      </div>
      <div id="svx-plan-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px;"></div>
      <div style="font-size:13px;color:#b91c1c;font-weight:600;margin-bottom:6px;">
        ⚠️ Weak Topics (Auto-detected from wrong MCQs):
      </div>
      <div id="svx-weak-list" style="font-size:13px;color:#475569;">
        ${weaks.length === 0 ? "None yet — attempt MCQs to test your memory!" : ""}
      </div>
    `;

    const planListEl = host.querySelector("#svx-plan-list");
    plans.slice(0, 9).forEach((item) => {
      const row = document.createElement("label");
      row.style.cssText =
        "display:flex;align-items:center;gap:8px;padding:8px 10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;font-size:13px;cursor:pointer;";
      row.innerHTML = `
        <input type="checkbox" ${item.done ? "checked" : ""} style="width:16px;height:16px;" />
        <span style="${item.done ? "text-decoration:line-through;color:#94a3b8;" : "color:#0f172a;"}">
          <b>${item.stage} (${item.due}):</b> ${item.topic}
        </span>
      `;
      row.querySelector("input").addEventListener("change", (e) => {
        item.done = e.target.checked;
        saveList(PLAN_KEY, plans);
        renderTracker();
      });
      planListEl.appendChild(row);
    });

    const weakListEl = host.querySelector("#svx-weak-list");
    weaks.slice(0, 6).forEach((w) => {
      const tag = document.createElement("div");
      tag.style.cssText =
        "display:flex;justify-content:space-between;align-items:center;padding:6px 10px;margin-top:4px;background:#fef2f2;border:1px solid #fecaca;border-radius:8px;color:#991b1b;";
      tag.innerHTML = `<span>📌 ${w.topic}</span><span style="font-size:11.5px;font-weight:700;">Needs Revision</span>`;
      weakListEl.appendChild(tag);
    });
  }

  // Track wrong MCQ clicks automatically
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    setTimeout(() => {
      const card = btn.parentElement;
      if (!card) return;
      const fb = Array.from(card.children).find(
        (el) => el !== btn && el.textContent && el.textContent.toLowerCase().includes("incorrect")
      );
      if (fb && fb.style.display !== "none") {
        const topicInput = document.querySelector("textarea");
        const topicName =
          (topicInput && topicInput.value.trim().slice(0, 45)) || "Practice Concept";
        const weaks = loadList(WEAK_KEY);
        if (!weaks.some((w) => w.topic === topicName)) {
          weaks.unshift({ topic: topicName, date: formatFutureDate(0) });
          saveList(WEAK_KEY, weaks);
          renderTracker();
        }
      }
    }, 120);
  });

  // Watch DOM for AI output rendering
  const observer = new MutationObserver(() => {
    injectStage2Panel();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  window.addEventListener("load", () => {
    injectStage2Panel();
    renderTracker();
  });
})();
/* =========================================================
   SHERVEXION AI — DEDICATED SPOKEN ENGLISH & CONFIDENCE STUDIO
   ========================================================= */
(function initSpokenEnglishStudio() {
  function speakEnglish(text) {
    if (!("speechSynthesis" in window)) {
      alert("Audio playback is not supported on this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-IN";
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  }

  function buildEnglishSection() {
    if (document.getElementById("svx-english-studio-section")) return;

    const targetHost =
      document.querySelector(".container") || document.querySelector("main") || document.body;

    // 1. Add dedicated quick-jump button in Active Studios area if present
    const studioBtns = Array.from(document.querySelectorAll("button, a")).filter(
      (el) => el.textContent && el.textContent.includes("Education Studio")
    );
    if (studioBtns.length > 0 && !document.getElementById("svx-jump-english-btn")) {
      const refBtn = studioBtns[0];
      const jumpBtn = document.createElement("button");
      jumpBtn.id = "svx-jump-english-btn";
      jumpBtn.type = "button";
      jumpBtn.className = refBtn.className || "btn btn-primary";
      jumpBtn.style.cssText =
        "margin-top:8px;width:100%;background:linear-gradient(135deg,#0f172a 0%,#1e293b 100%);color:#ffffff;justify-content:space-between;";
      jumpBtn.innerHTML = `<span>🗣️ Spoken English Studio → Fluency & Confidence Coach</span><span class="badge badge-live">Pro</span>`;
      jumpBtn.addEventListener("click", () => {
        const sec = document.getElementById("svx-english-studio-section");
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
      });
      refBtn.parentNode.insertBefore(jumpBtn, refBtn.nextSibling);
    }

    // 2. Build Dedicated Pro Spoken English Studio Card
    const section = document.createElement("div");
    section.id = "svx-english-studio-section";
    section.style.cssText =
      "margin:22px auto;max-width:1120px;padding:20px;background:#ffffff;border:1.5px solid #bfdbfe;border-radius:16px;box-shadow:0 8px 24px rgba(37,99,235,0.08);";

    section.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
        <div>
          <span style="font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#2563eb;">
            SEPARATE PRO MODULE
          </span>
          <h2 style="font-size:20px;font-weight:800;color:#0f172a;margin-top:2px;">
            🗣️ Spoken English & Confidence Coach
          </h2>
        </div>
        <span class="badge badge-live">FREE AUDIO + AI</span>
      </div>

      <p style="font-size:13.5px;color:#475569;margin-bottom:14px;">
        Apni baat Hindi/Hinglish mein likho ya tooti-footi English daalo — AI turant <b>Daily Casual</b> aur <b>Formal Pro English</b> dega, aur <b>🔊 Listen</b> dabakar sahi bolna seekho.
      </p>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <button type="button" class="svx-eng-preset btn-secondary" data-text="Sir mujhe yeh topic samajh nahi aaya, kya aap ek baar phir samjha sakte hain?" style="font-size:12px;padding:6px 10px;">
          + Ask Teacher Doubt
        </button>
        <button type="button" class="svx-eng-preset btn-secondary" data-text="Mera naam Aarav hai, main Class 10 mein padhta hoon aur mujhe science aur coding pasand hai." style="font-size:12px;padding:6px 10px;">
          + Self Introduction
        </button>
        <button type="button" class="svx-eng-preset btn-secondary" data-text="I am go to school yesterday and my friend also come with me." style="font-size:12px;padding:6px 10px;">
          + Fix My Grammar
        </button>
      </div>

      <textarea id="svx-eng-input" rows="3" placeholder="Hindi, Hinglish ya English mein kuch bhi likho... (e.g., Mujhe sabke saamne English bolne mein dar lagta hai, kaise bolun?)" style="width:100%;margin-bottom:10px;"></textarea>

      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" id="svx-eng-submit" class="btn btn-primary" style="flex:1;min-width:180px;">
          ✨ Make Me Speak Like a Pro
        </button>
        <button type="button" id="svx-eng-clear" class="btn btn-secondary">
          Clear
        </button>
      </div>

      <div id="svx-eng-error" style="display:none;color:#dc2626;font-size:13px;font-weight:600;margin-top:10px;"></div>
      <div id="svx-eng-output" style="display:none;margin-top:16px;"></div>
    `;

    targetHost.appendChild(section);

    // Preset chips
    section.querySelectorAll(".svx-eng-preset").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.getElementById("svx-eng-input").value = chip.getAttribute("data-text");
      });
    });

    document.getElementById("svx-eng-clear").addEventListener("click", () => {
      document.getElementById("svx-eng-input").value = "";
      document.getElementById("svx-eng-output").style.display = "none";
      document.getElementById("svx-eng-error").style.display = "none";
    });

    document.getElementById("svx-eng-submit").addEventListener("click", async () => {
      const text = document.getElementById("svx-eng-input").value.trim();
      const errEl = document.getElementById("svx-eng-error");
      const outEl = document.getElementById("svx-eng-output");
      const btn = document.getElementById("svx-eng-submit");

      errEl.style.display = "none";
      if (text.length < 2) {
        errEl.textContent = "Pehle koi sentence ya situation likho.";
        errEl.style.display = "block";
        return;
      }

      btn.disabled = true;
      btn.textContent = "Coach Preparing Pro English...";

      try {
        const res = await fetch("/api/english", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, mode: "coach" })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data.error || "Unable to connect to English Coach.");
        }

        const r = data.result;
        outEl.style.display = "block";
        outEl.innerHTML = `
          <div style="padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
              <span style="font-size:12px;font-weight:700;color:#2563eb;">1. DAILY CASUAL ENGLISH (Friends & Class)</span>
              <button type="button" class="svx-speak-btn btn-secondary" data-say="${encodeURIComponent(r.casualEnglish || "")}" style="padding:5px 10px;font-size:12px;">🔊 Listen</button>
            </div>
            <p style="font-size:15px;font-weight:600;color:#0f172a;">"${r.casualEnglish || ""}"</p>
          </div>

          <div style="padding:14px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
              <span style="font-size:12px;font-weight:700;color:#1d4ed8;">2. FORMAL PRO ENGLISH (Teachers, Parents & Viva)</span>
              <button type="button" class="svx-speak-btn btn-primary" data-say="${encodeURIComponent(r.formalEnglish || "")}" style="padding:5px 10px;font-size:12px;">🔊 Listen</button>
            </div>
            <p style="font-size:15px;font-weight:700;color:#0f172a;">"${r.formalEnglish || ""}"</p>
          </div>

          <div style="padding:12px;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:12px;margin-bottom:10px;">
            <div style="font-size:12px;font-weight:700;color:#059669;margin-bottom:4px;">💡 COACH TIP & GRAMMAR FIX</div>
            <p style="font-size:13.5px;color:#065f46;">${r.grammarTipHinglish || ""}</p>
          </div>

          <div style="padding:12px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:10px;">
            <div style="font-size:12px;font-weight:700;color:#0f172a;margin-bottom:6px;">🎭 MINI CONVERSATION PRACTICE</div>
            ${(r.dialoguePractice || [])
              .map(
                (d) => `
              <div style="margin-bottom:6px;font-size:13.5px;">
                <b>${d.speaker}:</b> "${d.line}"
                <button type="button" class="svx-speak-btn btn-secondary" data-say="${encodeURIComponent(d.line)}" style="padding:2px 8px;font-size:11px;margin-left:6px;">🔊</button>
              </div>`
              )
              .join("")}
          </div>

          <div style="font-size:12.5px;color:#475569;">
            <b>⚡ Power Words:</b> ${(r.powerWords || []).join(" • ")}
          </div>
        `;

        outEl.querySelectorAll(".svx-speak-btn").forEach((sb) => {
          sb.addEventListener("click", () => {
            speakEnglish(decodeURIComponent(sb.getAttribute("data-say")));
          });
        });
      } catch (e) {
        errEl.textContent = e.message;
        errEl.style.display = "block";
      } finally {
        btn.disabled = false;
        btn.textContent = "✨ Make Me Speak Like a Pro";
      }
    });
  }

  window.addEventListener("load", buildEnglishSection);
  setTimeout(buildEnglishSection, 800);
})();
