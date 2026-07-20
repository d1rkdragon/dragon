// DragonSheet - shared functions
// Import this file on any tool page that needs sidebar toggle,
// command scrolling, copying, or live field updates.

// Show/hide the left category sidebar
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.classList.toggle('hidden');
}

// Expand/collapse the tool list under a sidebar category
function toggleCategory(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('hidden');
}

// Scroll smoothly to a command block by its id
function scrollToCommand(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Copy a command's current text to the clipboard
function copyCommand(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const text = el.innerText || el.textContent;
  navigator.clipboard.writeText(text);

  // brief visual feedback on the copy icon/button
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

  // clear the click-triggered highlight so the block doesn't stay stuck
  const block = el.closest('.command');
  if (block) block.classList.remove('highlighted');
}

// Replace {field} placeholders in a template with live values.
// Empty fields fall back to showing <fieldName> so the command stays readable.
function fillTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    const val = values[key];
    return val && val.trim() !== '' ? val.trim() : `<${key}>`;
  });
}

// Render every command's text box using current field values.
// commands: [{ id, template }, ...]  fieldIds: ['hashMode', 'wordlist', ...]
function renderCommands(commands, fieldIds) {
  const values = {};
  fieldIds.forEach(id => {
    const el = document.getElementById(id);
    values[id] = el ? el.value : '';
  });
  commands.forEach(cmd => {
    const el = document.getElementById(cmd.id + '-text');
    if (el) el.textContent = fillTemplate(cmd.template, values);
  });
}

// Re-fill all command templates with the current field values.
// Each tool page defines PAGE_COMMANDS and PAGE_FIELDS before calling this,
// on page load and on every input/change of a form field.
function updateCommands() {
  if (typeof PAGE_COMMANDS !== 'undefined' && typeof PAGE_FIELDS !== 'undefined') {
    renderCommands(PAGE_COMMANDS, PAGE_FIELDS);
  }
}
