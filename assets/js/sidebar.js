/**
 * Sidebar Component
 * Dynamically inject sidebar into pages with auto-corrected relative paths
 * Works with both file:// and http:// protocols
 */

function initSidebar() {
  // Calculate path prefix for links. Prefer an absolute repo root on GitHub Pages,
  // otherwise fall back to the previous relative calculation (for local file/http usage).
  let baseUrl = '';

  try {
    const pathname = window.location.pathname;
    const fullParts = pathname.split('/').filter(p => p);

    // If this is served from GitHub Pages (username.github.io), the repo name
    // is typically the first path segment for project sites. Use that as an
    // absolute base to avoid relative duplication (Notes/... appearing twice).
    if (window.location.hostname && window.location.hostname.endsWith('github.io') && fullParts.length > 0) {
      const repoSegment = fullParts[0];
      baseUrl = `/${repoSegment}/`;
    } else {
      // Original fallback: try to detect the working tree under a local 'Project/dragon' layout
      let dragonIndex = -1;
      const projectIndex = fullParts.indexOf('Project');

      if (projectIndex >= 0 && projectIndex + 1 < fullParts.length) {
        if (fullParts[projectIndex + 1] === 'dragon') {
          dragonIndex = projectIndex + 1;
        }
      }

      if (dragonIndex >= 0) {
        const depthFromDragon = fullParts.length - dragonIndex - 1;
        baseUrl = depthFromDragon > 1 ? '../'.repeat(depthFromDragon - 1) : '';
      } else {
        baseUrl = '';
      }
    }
  } catch (e) {
    console.warn('Could not calculate sidebar paths:', e);
    baseUrl = '';
  }

  const sidebarHTML = `
    <div class="sidebar hidden" id="sidebar">
      <h2>Projects</h2>
      <div class="category">
        <div class="category-label" onclick="toggleCategory('cat-notes')">Notes</div>
        <div class="category-tools hidden" id="cat-notes">
          <div class="category">
            <div class="category-label" onclick="toggleCategory('cat-windows')">Windows</div>
            <div class="category-tools hidden" id="cat-windows">
              <div class="category">
                <div class="category-label" onclick="toggleCategory('cat-kerberos')">Kerberos</div>
                <div class="category-tools hidden" id="cat-kerberos">
                  <div class="category">
                    <div class="category-label" onclick="toggleCategory('cat-delegation')">Delegation</div>
                    <div class="category-tools hidden" id="cat-delegation">
                      <a href="${baseUrl}Notes/Windows/Kerberos/unconstrained-delegation.html">Unconstrained Delegation</a>
                      <a href="${baseUrl}Notes/Windows/Kerberos/constrained-delegation.html">Constrained Delegation</a>
                      <a href="${baseUrl}Notes/Windows/Kerberos/service-name-substituation.html">Service Name Substitution</a>
                      <a href="${baseUrl}Notes/Windows/Kerberos/s4u2self-computer-take-over.html">S4U2self Computer Takeover</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Insert sidebar at the beginning of the body
  const body = document.body;
  body.insertAdjacentHTML('afterbegin', sidebarHTML);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initSidebar);
