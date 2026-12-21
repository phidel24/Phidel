function projectVisual(project) {
  switch (project.visual) {
    case 'reverseask':
      return `<img class="project-cover-image" src="assets/images/reverseask-cover.png" alt="ReverseAsk application interface"/>`; 
    case 'metrics':
      return '<div class="metrics-window"><div class="metrics-window-top"><span></span><span></span><span></span><b>ILLUSTRATIVE DASHBOARD</b></div><div class="metrics-summary"><div><small>CONVERSATIONS</small><strong>—</strong></div><div><small>RESOLUTION RATE</small><strong>—</strong></div></div><div class="metrics-chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
    case 'porsche':
      return `<img class="project-cover-image" src="assets/images/codexporsche-cover.png" alt="Porsche Digital Campus Challenge"/>`; 
    case 'expense':
      return '<div class="expense-sheet"><span>EXPENSE TRACKER</span><strong>Make sense<br>of spending.</strong><div class="expense-line">Income <i></i></div><div class="expense-line">Expenses <i></i></div><div class="expense-line">Balance <i></i></div></div>';
    case 'streaming':
      return `<img class="project-cover-image" src="assets/images/streaming-chat-ui-cover.png" alt="Streaming Chat UI" />`; 
    case 'firewatch': 
      return `<img class="project-cover-image" src="assets/images/firewatch-cover.png" alt="Screenshot of my 2017 Firewatch website recreation" />`;
    default:
      return '';
  }
}

function projectTags(project, style = 'editorial') {
  if (!project.tags?.length) return '';
  if (style === 'credits') {
    return '<dl class="case-stack"><dt>Stack</dt><dd>' +
      project.tags.join(' / ') + '</dd></dl>';
  }
  return '<ul class="tags" aria-label="Technologies">' +
    project.tags.map(tag => '<li>' + tag + '</li>').join('') + '</ul>';
}
