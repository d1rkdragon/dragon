// Dragon - Shared Utilities
// All core functions used across pages

/**
 * Toggle sidebar visibility
 */
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.classList.toggle('hidden');
  }
}

/**
 * Toggle category expansion/collapse
 */
function toggleCategory(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.toggle('hidden');
  }
}

/**
 * Scroll smoothly to a specific element
 */
function scrollToCommand(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

/**
 * Copy command text to clipboard with visual feedback
 */
function copyCommand(id) {
  const el = document.getElementById(id);
  if (!el) return;

  const text = el.innerText || el.textContent;
  navigator.clipboard.writeText(text).then(() => {
    // Visual feedback on the copy button
    const btn = document.querySelector(`[data-copy-target="${id}"]`);
    if (btn) {
      const original = btn.textContent;
      btn.textContent = '✓';
      btn.classList.add('copied');
      
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('copied');
      }, 1200);
    }

    // Clear highlight
    const block = el.closest('.command');
    if (block) {
      block.classList.remove('highlighted');
    }
  }).catch(err => {
    console.error('Failed to copy:', err);
  });
}

/**
 * Replace template placeholders with actual values
 * Falls back to showing <fieldName> if empty
 */
function fillTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    const val = values[key];
    return (val && val.trim() !== '') ? val.trim() : `<${key}>`;
  });
}

/**
 * Render all commands with current field values
 */
function renderCommands(commands, fieldIds) {
  const values = {};
  
  fieldIds.forEach(id => {
    const el = document.getElementById(id);
    values[id] = el ? el.value : '';
  });

  commands.forEach(cmd => {
    const el = document.getElementById(cmd.id + '-text');
    if (el) {
      el.textContent = fillTemplate(cmd.template, values);
    }
  });
}

/**
 * Update all commands with current field values
 */
function updateCommands() {
  if (typeof PAGE_COMMANDS !== 'undefined' && typeof PAGE_FIELDS !== 'undefined') {
    renderCommands(PAGE_COMMANDS, PAGE_FIELDS);
  }
}

/**
 * Initialize smooth scrolling for navigation
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}
