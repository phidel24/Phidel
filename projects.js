const archiveGrid = document.getElementById('archiveGrid');
const projectCount = document.getElementById('projectCount');
const filterButtons = document.querySelectorAll('.filter');

function renderProjects(category) {
  const entries = Object.entries(projects).filter(([, project]) =>
    category === 'all' || project.category === category
  );
  projectCount.textContent = entries.length + (entries.length === 1 ? ' project' : ' projects');

  archiveGrid.innerHTML = entries.map(([id, project]) => `
    <article class="archive-item">
      <a class="work-visual ${project.visual}-visual" href="project.html?id=${id}" aria-label="Read about ${project.title}">
        <div aria-hidden="true" class="project-art-inner">${projectVisual(project)}</div>
      </a>
      <p class="eyebrow">${project.kicker}${project.award ? ' · Category winner' : ''}</p>
      <h2><a href="project.html?id=${id}">${project.title}</a></h2>
      <p class="archive-summary">${project.summary}</p>
      ${projectTags(project)}
      <a class="arrow-link" href="project.html?id=${id}">View project</a>
    </article>
  `).join('');
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderProjects(button.dataset.filter);
  });
});

renderProjects('all');
