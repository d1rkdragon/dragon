// DragonSheet - shared functions
// Import this file on any tool page that needs sidebar toggle,
// command scrolling, copying, or live field updates.

// Show/hide the left category sidebar
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.classList.toggle('hidden');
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
}

// Re-fill all command templates with the current field values.
// Call this on input/change of any form field.
function updateCommands() {
  // Placeholder: real logic added once tool data/templates exist.
}
