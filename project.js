const projectId = new URLSearchParams(location.search).get('id') || 'metrics-dashboard';
const project = Object.prototype.hasOwnProperty.call(projects, projectId) ? projects[projectId] : null;
const projectPage = document.getElementById('projectPage');

function renderMetadata(project) {
  const fields = [
    ['Role', project.role],
    ['Team', project.team],
    ['Team size', project.teamSize],
    ['Timeline', project.timeline],
    ['Status', project.status]
  ].filter(([, value]) => value);

  return '<dl class="case-meta">' + fields.map(([label, value]) =>
    '<div><dt>' + label + '</dt><dd>' + value + '</dd></div>'
  ).join('') + '</dl>';
}

function renderFigure([src, caption], label = 'Project image') {
  return `
    <figure class="gallery-card">
      <div class="gallery-image">
        <div class="gallery-placeholder"><span>${label}</span><small>Project image: ${src.split('/').pop()}</small></div>
        <img src="${src}" alt="${caption}" hidden>
      </div>
      <figcaption>
        ${caption}
        <a class="text-link gallery-full-image" href="${src}" target="_blank" rel="noopener" style="display:block;margin-top:8px" hidden>View full image</a>
      </figcaption>
    </figure>`;
}

function renderStory(project) {
  return project.sections.map(([heading, paragraph, extra = {}], index) => `
    <section class="story-block" id="story-${index + 1}">
      <h2>${heading}</h2>
      <p>${paragraph}</p>
      ${extra.details ? extra.details.map(([title, description]) => `
        <div style="border-top:1px solid var(--line);margin-top:20px;padding-top:16px">
          <h3 style="margin:0 0 7px;font-size:16px;font-weight:600">${title}</h3>
          <p>${description}</p>
        </div>`).join('') : ''}
      ${extra.image ? `<div style="margin-top:24px">${renderFigure(extra.image, heading)}</div>` : ''}
    </section>
  `).join('');
}

function renderGallery(project) {
  if (!project.gallery && !project.video) return '';

  return `
    <section id="gallery" class="project-gallery">
      ${ 
        project.video ? 
        `<h2>${project.video.title}</h2>
            <figure class="project-video">
              <video controls muted loop playsinline preload="metadata">
                <source src="${project.video.src}" type="video/mp4">
                Your browser does not support video playback.
              </video>

              <figcaption>
                ${project.video.caption}
              </figcaption>
            </figure>`
        : ''
      }

      ${
        project.gallery
          ? `
            <h2>${project.galleryTitle || 'Project gallery'}</h2>
            ${project.gallery.map((image, index) =>
              renderFigure(image, 'Project view ' + (index + 1))
            ).join('')}
          `
          : ''
      }

    </section>
  `;
}

function renderCertificates(project) {
  if (!project.certificateImages?.length) return '';
  return `
    <section id="certificates" class="project-gallery">
      <h2>Certificates & recognition</h2>
      ${project.certificateImages.map((image, index) => renderFigure(image, 'Certificate ' + (index + 1))).join('')}
    </section>`;
}

function renderProject(project) {
  document.title = project.title + ' — Fidelia Oko';
  const actions = [
    project.certificateImages?.length && `<a class="button button-primary" href="#certificates">View certificates <span aria-hidden="true">↓</span></a>`,
    !project.certificateImages?.length && project.certificate && `<a class="button button-primary" id="certificateLink" href="${project.certificate}" target="_blank" rel="noopener">View award certificate</a>`,
    project.demo && `<a class="button button-primary" href="${project.demo}" target="_blank" rel="noopener"> ${project.demoLabel || "Try the live demo"} <span aria-hidden="true">↗</span></a>`,
    project.github && `<a class="button button-secondary" href="${project.github}" target="_blank" rel="noopener noreferrer" > View source code </a>`,
    `<a class="text-link" href="#case-story">Read project story</a>`
  ].filter(Boolean).join('');
  const longForm = Boolean(
    project.gallery || project.video || project.certificateImages
  );
  projectPage.innerHTML = `
    <section class="container case-heading">
      <a href="projects.html" class="back-link">← All projects</a>
      <div class="case-intro-grid">
        <div>
          <p class="eyebrow">${project.kicker}</p>
          <h1>${project.title}</h1>
          <p class="case-intro">${project.intro}</p>
          <div class="case-actions">${actions}</div>
          <p id="certificateStatus" class="asset-note" hidden></p>
        </div>
        <div class="case-visual work-visual ${project.visual}-visual" aria-hidden="true">${projectVisual(project)}</div>
      </div>
      ${renderMetadata(project)}
      ${project.award ? `<p class="case-award"><span>AWARD</span> ${project.award}</p>` : ''}
      ${projectTags(project, "credits")}
    </section>
    <section class="container case-layout ${longForm ? 'case-long' : 'case-short'}" id="case-story">
      ${longForm ? `<aside class="case-nav" aria-label="On this page">
        <p class="eyebrow">ON THIS PAGE</p>
        ${project.sections.map(([heading], index) => `<a href="#story-${index + 1}">${heading}</a>`).join('')}
        ${project.gallery ? `<a href="#gallery">${project.galleryTitle || 'Project gallery'}</a>` : ''}
        ${project.certificateImages?.length ? '<a href="#certificates">Certificates & recognition</a>' : ''}
      </aside>` : ''}
      <article class="case-story">
        ${project.note ? `<p class="confidential-note">${project.note}</p>` : ''}
        ${renderStory(project)}
        ${renderGallery(project)}
        ${renderCertificates(project)}
      </article>
    </section>
    <section class="container next-project">
      <h2>More things I've made.</h2>
      <a class="text-link" href="projects.html">Browse all projects</a>
    </section>`;

  // Empty slots stay legible until the user's actual screenshots are added.
  document.querySelectorAll('.gallery-image img').forEach(image => {
    function showImage() {
      if (!image.naturalWidth) return;
      image.hidden = false;
      image.previousElementSibling.hidden = true;
      const fullImageLink = image.closest("figure")?.querySelector(".gallery-full-image");
      if (fullImageLink) fullImageLink.hidden = false;
    }
    image.addEventListener('load', showImage);
    image.addEventListener('error', () => { image.hidden = true; });
    if (image.complete) showImage();
  });

  const certificateLink = document.getElementById('certificateLink');
  if (certificateLink && location.protocol !== 'file:') {
    const status = document.getElementById('certificateStatus');
    fetch(project.certificate, { method: 'HEAD' }).then(response => {
      if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
        throw new Error('Certificate not available yet');
      }
    }).catch(() => {
      status.hidden = false;
      status.textContent = 'Certificate will be available once the PDF is added.';
      certificateLink.setAttribute('aria-disabled', 'true');
      certificateLink.addEventListener('click', event => event.preventDefault());
    });
  }
}

if (project) {
  renderProject(project);
} else {
  document.title = 'Project not found — Fidelia Oko';
  projectPage.innerHTML = '<section class="container archive-heading"><h1>Project not found.</h1><p>This project may have moved.</p><a class="button button-primary" href="projects.html">Browse all projects</a></section>';
}
