/* ── State ── */
let subject = 'html';
let lessons = [];
let currentIndex = 0;
let editor = null;
let starterCodeMap = {};
let previewDebounce = null;

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(location.search);
  subject = params.get('subject') === 'css' ? 'css' : 'html';
  document.body.dataset.subject = subject;

  const config = LESSON_CONFIG[subject];
  lessons = config.lessons;
  lessons.forEach(l => { starterCodeMap[l.id] = l.starterCode; });

  // Page title
  document.title = `${config.label} 학습 | HTML · CSS 플랫폼`;

  // Header
  document.getElementById('headerSubject').textContent = config.title;
  document.getElementById('sidebarTitle').textContent = config.title;
  document.getElementById('sidebarBadge').title = config.label;

  // marked options
  marked.setOptions({ breaks: true, gfm: true });

  // CodeMirror init
  editor = CodeMirror.fromTextArea(document.getElementById('codeEditor'), {
    mode: 'htmlmixed',
    theme: 'dracula',
    lineNumbers: true,
    lineWrapping: false,
    matchBrackets: true,
    autoCloseTags: true,
    tabSize: 2,
    indentWithTabs: false,
    extraKeys: {
      'Ctrl-Enter': runCode,
      'Cmd-Enter': runCode,
    },
  });

  editor.on('change', () => {
    clearTimeout(previewDebounce);
    previewDebounce = setTimeout(runCode, 600);
  });

  buildSidebar();
  loadLesson(0);
  setupEvents();
  setupResizer();
});

/* ── Sidebar ── */
function buildSidebar() {
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = '';
  lessons.forEach((lesson, idx) => {
    const item = document.createElement('div');
    item.className = 'lesson-item';
    item.dataset.idx = idx;
    item.innerHTML = `
      <div class="lesson-item-header" onclick="toggleLesson(${idx})">
        <span class="lesson-num">${lesson.num}</span>
        <span class="lesson-name">${lesson.title}</span>
        <svg class="lesson-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 4l4 4-4 4"/>
        </svg>
      </div>
      <div class="lesson-subsections" id="sub-${idx}"></div>
    `;
    item.querySelector('.lesson-item-header').addEventListener('click', () => loadLesson(idx));
    nav.appendChild(item);
  });
}

function toggleLesson(idx) {
  const items = document.querySelectorAll('.lesson-item');
  items.forEach((item, i) => {
    if (i !== idx) item.classList.remove('expanded');
  });
  items[idx].classList.toggle('expanded');
}

function setActiveLessonUI(idx) {
  const items = document.querySelectorAll('.lesson-item');
  items.forEach((item, i) => {
    item.classList.toggle('active', i === idx);
    if (i === idx) {
      item.classList.add('expanded');
    }
  });

  // Scroll sidebar to active item
  const activeItem = items[idx];
  if (activeItem) {
    activeItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  updateNavBtns();
  document.getElementById('lessonProgress').textContent = `${idx + 1} / ${lessons.length}`;
}

function buildSubsections(idx, html) {
  const container = document.getElementById(`sub-${idx}`);
  if (!container) return;

  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  const headings = tmp.querySelectorAll('h2, h3, h4');
  container.innerHTML = '';

  headings.forEach(h => {
    const id = h.id;
    const level = parseInt(h.tagName[1]); // 2, 3, 4
    const link = document.createElement('span');
    link.className = `subsection-link subsection-h${level}`;
    link.title = h.textContent;

    // 깊이별 접두 마커
    const marker = document.createElement('span');
    marker.className = 'subsection-marker';
    const markerChar = level === 2 ? '' : level === 3 ? '└' : '└─';
    marker.textContent = markerChar;

    const text = document.createElement('span');
    text.textContent = h.textContent;

    link.appendChild(marker);
    link.appendChild(text);

    link.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.querySelectorAll('.subsection-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
    container.appendChild(link);
  });
}

/* ── Load Lesson ── */
async function loadLesson(idx) {
  if (idx < 0 || idx >= lessons.length) return;
  currentIndex = idx;

  const lesson = lessons[idx];
  setActiveLessonUI(idx);

  // Header title
  document.getElementById('theoryTitle').textContent = lesson.title;

  // Load theory content
  const theoryBody = document.getElementById('theoryBody');
  theoryBody.innerHTML = '<div class="theory-placeholder"><div class="placeholder-icon">⏳</div><p>불러오는 중...</p></div>';

  try {
    const response = await fetch(lesson.dataFile);
    if (!response.ok) throw new Error('파일을 불러올 수 없습니다.');
    let mdText = await response.text();

    // Clean up: remove image placeholders
    mdText = mdText.replace(/^!.+\.(png|jpg|gif|jpeg|svg|webp).*$/gm, '');
    mdText = mdText.replace(/^!Untitled.*$/gm, '');
    mdText = mdText.replace(/^- 목차\s*$/gm, '');

    // Add heading IDs
    const rendered = marked.parse(mdText);
    theoryBody.innerHTML = addHeadingIds(rendered);

    // Syntax highlight
    theoryBody.querySelectorAll('pre code').forEach(block => {
      hljs.highlightElement(block);
    });

    buildSubsections(idx, theoryBody.innerHTML);

  } catch (e) {
    theoryBody.innerHTML = `
      <div style="padding:20px;color:#dc2626;background:#fef2f2;border-radius:8px;border:1px solid #fecaca;">
        <strong>콘텐츠를 불러올 수 없습니다.</strong><br>
        <small style="color:#6b7280;">서버(Live Server)를 통해 실행해 주세요.</small>
      </div>`;
  }

  // Set starter code
  editor.setValue(starterCodeMap[lesson.id] || '');
  editor.clearHistory();
  setTimeout(() => {
    runCode();
    editor.refresh();
  }, 100);
}

function addHeadingIds(html) {
  let counter = {};
  return html.replace(/<(h[23])>(.*?)<\/h[23]>/gi, (match, tag, text) => {
    const clean = text.replace(/<[^>]+>/g, '').trim();
    const base = clean.toLowerCase().replace(/\s+/g, '-').replace(/[^\w가-힣-]/g, '');
    const id = base || 'heading';
    return `<${tag} id="${id}">${text}</${tag}>`;
  });
}

/* ── Preview ── */
function runCode() {
  const code = editor.getValue();
  const frame = document.getElementById('previewFrame');
  frame.srcdoc = code;
}

/* ── Nav ── */
function updateNavBtns() {
  document.getElementById('prevBtn').disabled = currentIndex === 0;
  document.getElementById('nextBtn').disabled = currentIndex === lessons.length - 1;
}

/* ── Events ── */
function setupEvents() {
  // Nav buttons
  document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentIndex > 0) loadLesson(currentIndex - 1);
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    if (currentIndex < lessons.length - 1) loadLesson(currentIndex + 1);
  });

  // Run button
  document.getElementById('runBtn').addEventListener('click', runCode);

  // Reset button
  document.getElementById('resetBtn').addEventListener('click', () => {
    const lesson = lessons[currentIndex];
    if (confirm('초기 코드로 되돌리겠습니까?')) {
      editor.setValue(starterCodeMap[lesson.id] || '');
      runCode();
    }
  });

  // Copy button
  document.getElementById('copyBtn').addEventListener('click', () => {
    navigator.clipboard.writeText(editor.getValue()).then(() => {
      const btn = document.getElementById('copyBtn');
      const orig = btn.innerHTML;
      btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> 복사됨`;
      setTimeout(() => { btn.innerHTML = orig; }, 1800);
    });
  });

  // Sidebar toggle
  document.getElementById('sidebarToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('collapsed');
    setTimeout(() => editor.refresh(), 260);
  });

  // Fullscreen preview
  document.getElementById('fullscreenPreview').addEventListener('click', () => {
    const frame = document.getElementById('previewFrame');
    if (frame.requestFullscreen) frame.requestFullscreen();
  });

  // Keyboard shortcut
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runCode();
    }
  });
}

/* ── Vertical Resizer (theory ↕ editor+preview) ── */
function setupResizer() {
  const handle = document.getElementById('resizeHandle');
  const theoryPanel = document.getElementById('theoryPanel');
  const contentArea = document.getElementById('contentArea');
  let isResizing = false;
  let startY = 0;
  let startHeight = 0;

  handle.addEventListener('mousedown', e => {
    isResizing = true;
    startY = e.clientY;
    startHeight = theoryPanel.getBoundingClientRect().height;
    handle.classList.add('dragging');
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none';
  });

  document.addEventListener('mousemove', e => {
    if (!isResizing) return;
    const dy = e.clientY - startY;
    const totalH = contentArea.getBoundingClientRect().height;
    let newH = startHeight + dy;
    newH = Math.max(80, Math.min(newH, totalH - 120));
    theoryPanel.style.flex = 'none';
    theoryPanel.style.height = newH + 'px';
    editor.refresh();
  });

  document.addEventListener('mouseup', () => {
    if (isResizing) {
      isResizing = false;
      handle.classList.remove('dragging');
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }
  });
}
