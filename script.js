document.getElementById('year').textContent = new Date().getFullYear();

(function () {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function updateLabel(theme) {
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  // Set correct label for the theme that was already applied by the head script
  updateLabel(document.documentElement.getAttribute('data-theme') || 'light');

  btn.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateLabel(next);
  });
})();

const ICON_GITHUB = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;

const ICON_LINK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

const ICON_STAR = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;

const FALLBACK_REPOS = [
  {
    name: 'richpass',
    description: 'A CLI-based password manager. Lightweight, fast, and runs entirely in your terminal.',
    html_url: 'https://github.com/bhatrichit10-ux/richpass',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0
  },
  {
    name: 'emf-reader',
    description: 'An EMF Reader inspired by the ghost-hunting equipment in Phasmophobia. Built in C++.',
    html_url: 'https://github.com/bhatrichit10-ux/emf-reader',
    homepage: null,
    language: 'C++',
    stargazers_count: 0
  },
  {
    name: 'archpad',
    description: 'A custom macropad/hackpad designed for Arch Linux users. Made for Blueprint by Hack Club.',
    html_url: 'https://github.com/bhatrichit10-ux/archpad',
    homepage: null,
    language: 'Python',
    stargazers_count: 1
  }
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderProjects(repos) {
  const list = document.getElementById('projects-list');

  if (!repos || repos.length === 0) {
    list.innerHTML = '<div class="loading-row" role="status">no public repos found.</div>';
    return;
  }

  list.innerHTML = repos.map(repo => {
    const name = escapeHtml(repo.name);
    const desc = escapeHtml(repo.description || 'no description.');
    const url = escapeHtml(repo.html_url);
    const homepage = repo.homepage ? escapeHtml(repo.homepage) : null;
    const lang = repo.language ? escapeHtml(repo.language) : null;
    const stars = repo.stargazers_count || 0;

    const starsHtml = stars > 0
      ? `<span class="proj-stars">${ICON_STAR} ${stars}</span>`
      : '';

    const langHtml = lang
      ? `<span class="proj-lang">${lang}</span>`
      : '';

    const homepageLinkHtml = homepage
      ? `<a href="${homepage}" target="_blank" rel="noopener noreferrer" class="proj-link" title="live site" aria-label="${name} live site">${ICON_LINK}</a>`
      : '';

    return `
      <article class="project-card" role="listitem">
        <div class="proj-left">
          <h3 class="proj-name">
            <a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>
          </h3>
          <p class="proj-desc">${desc}</p>
        </div>
        <div class="proj-right">
          ${langHtml}
          ${starsHtml}
          <div class="proj-links">
            ${homepageLinkHtml}
            <a href="${url}" target="_blank" rel="noopener noreferrer" class="proj-link" title="view on GitHub" aria-label="${name} on GitHub">${ICON_GITHUB}</a>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

async function fetchRepos() {
  try {
    const res = await fetch('https://api.github.com/users/bhatrichit10-ux/repos?sort=updated&per_page=30');
    if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
    const all = await res.json();
    const filtered = all
      .filter(r => !r.fork && r.description)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6);
    renderProjects(filtered.length > 0 ? filtered : FALLBACK_REPOS);
  } catch {
    renderProjects(FALLBACK_REPOS);
  }
}

fetchRepos();