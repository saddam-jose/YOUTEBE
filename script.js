const videos = [
  {
    id: "1AGU5FR_3qyjnlZNWWyei-mhtZVE8DJJA",
    tipo: "drive",
    title: "Mi video personal — subido desde Google Drive",
    channel: "Mi Canal",
    views: "1",
    time: "hace 1 hora",
    duration: "?:??",
    color: "#1a73e8",
    bg: "#0d1b35",
    subs: "Solo yo por ahora",
    desc: "Este es mi video personal subido desde Google Drive. Puedes editar esta descripción como quieras."
  },
  {
    id: "44pt8w67S8I",
    tipo: "youtube",
    title: "Video de ejemplo — YouTube",
    channel: "Canal Ejemplo",
    views: "10K",
    time: "hace 3 días",
    duration: "3:45",
    color: "#ff0000",
    bg: "#1a0000",
    subs: "500 suscriptores",
    desc: "Video de ejemplo desde YouTube."
  },
  {
    id: "dQw4w9WgXcQ",
    tipo: "youtube",
    title: "Never Gonna Give You Up — Rick Astley",
    channel: "Rick Astley",
    views: "1.4B",
    time: "hace 15 años",
    duration: "3:33",
    color: "#1e88e5",
    bg: "#0d2137",
    subs: "3.2M suscriptores",
    desc: "El clásico de todos los tiempos."
  },
  {
    id: "9bZkp7q19f0",
    tipo: "youtube",
    title: "PSY — GANGNAM STYLE",
    channel: "officialpsy",
    views: "4.9B",
    time: "hace 11 años",
    duration: "4:12",
    color: "#43a047",
    bg: "#0a2e1a",
    subs: "15M suscriptores",
    desc: "El video más visto de YouTube por mucho tiempo."
  },
];

let liked = false;
let subscribed = false;
let likeCount = 0;
let comments = [];

function initials(name) {
  return name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
}

function thumbHTML(v) {
  if (v.tipo === 'drive') {
    return `
      <div class="drive-thumb" style="background:${v.bg}">
        <svg viewBox="0 0 87.3 78" xmlns="http://www.w3.org/2000/svg">
          <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/>
          <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47"/>
          <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.5l5.85 11.5z" fill="#ea4335"/>
          <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/>
          <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/>
          <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 27h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/>
        </svg>
        <span>Video de Drive</span>
      </div>`;
  }
  return `<img src="https://img.youtube.com/vi/${v.id}/mqdefault.jpg"
    style="width:100%;height:100%;object-fit:cover;"
    onerror="this.style.display='none'" />`;
}

function renderGrid() {
  const grid = document.getElementById('video-grid');
  grid.innerHTML = '';
  videos.forEach(v => {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.onclick = () => abrirVideo(v);
    card.innerHTML = `
      <div class="thumb">
        ${thumbHTML(v)}
        ${v.tipo === 'drive' ? '<span class="drive-badge">Drive</span>' : ''}
        <div class="thumb-overlay">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="white"/></svg>
        </div>
        <span class="duration">${v.duration}</span>
      </div>
      <div class="video-info">
        <div class="channel-avatar" style="background:${v.color}">${initials(v.channel)}</div>
        <div class="video-meta">
          <div class="video-title">${v.title}</div>
          <div class="video-channel">${v.channel}</div>
          <div class="video-stats">${v.views} vistas · ${v.time}</div>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

function abrirVideo(v) {
  document.getElementById('home-page').style.display = 'none';
  const wp = document.getElementById('watch-page');
  wp.style.display = 'flex';

  const player = document.getElementById('yt-player');
  if (v.tipo === 'drive') {
    player.src = `https://drive.google.com/file/d/${v.id}/preview`;
  } else {
    player.src = `https://www.youtube.com/embed/${v.id}?autoplay=1`;
  }

  document.getElementById('watch-title').textContent = v.title;
  document.getElementById('watch-stats').textContent = `${v.views} vistas · ${v.time}`;
  document.getElementById('watch-channel').textContent = v.channel;
  document.getElementById('watch-subs').textContent = v.subs;
  document.getElementById('watch-desc').textContent = v.desc;

  const avatar = document.getElementById('watch-avatar');
  avatar.textContent = initials(v.channel);
  avatar.style.background = v.color;

  liked = false;
  subscribed = false;
  likeCount = Math.floor(Math.random() * 1000);
  document.getElementById('like-btn').classList.remove('liked');
  document.getElementById('like-count').textContent = likeCount;
  document.getElementById('sub-btn').className = 'sub-btn';
  document.getElementById('sub-btn').textContent = 'Suscribirse';

  comments = [
    { author: "Carlos M.", time: "hace 2 días", text: "Que buen video!", likes: 5 },
    { author: "Sofia R.", time: "hace 1 día", text: "Me encantó, sigue subiendo!", likes: 3 },
  ];
  renderComments();
  renderRelated(v.id);
  window.scrollTo(0, 0);
}

function irInicio() {
  document.getElementById('home-page').style.display = 'block';
  document.getElementById('watch-page').style.display = 'none';
  document.getElementById('yt-player').src = '';
}

function toggleLike() {
  liked = !liked;
  likeCount += liked ? 1 : -1;
  document.getElementById('like-btn').classList.toggle('liked', liked);
  document.getElementById('like-count').textContent = likeCount;
}

function toggleSub() {
  subscribed = !subscribed;
  const btn = document.getElementById('sub-btn');
  btn.className = subscribed ? 'sub-btn subscribed' : 'sub-btn';
  btn.textContent = subscribed ? 'Suscrito ✓' : 'Suscribirse';
}

function renderComments() {
  document.getElementById('comments-count').textContent = comments.length + ' comentarios';
  document.getElementById('comments-list').innerHTML = comments.map(c => `
    <div class="comment">
      <div style="width:36px;height:36px;border-radius:50%;background:#555;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0;">${c.author[0]}</div>
      <div class="comment-body">
        <div class="comment-author">${c.author}<span>${c.time}</span></div>
        <div class="comment-text">${c.text}</div>
        <div class="comment-likes">👍 ${c.likes}</div>
      </div>
    </div>`).join('');
}

function addComment(e) {
  if (e.key === 'Enter') {
    const input = document.getElementById('comment-input');
    if (!input.value.trim()) return;
    comments.unshift({ author: 'Tú', time: 'ahora mismo', text: input.value.trim(), likes: 0 });
    input.value = '';
    renderComments();
  }
}

function renderRelated(currentId) {
  document.getElementById('related-list').innerHTML = videos
    .filter(v => v.id !== currentId)
    .map(v => `
      <div class="related-card" onclick='abrirVideo(${JSON.stringify(v)})'>
        <div class="related-thumb">
          ${v.tipo === 'drive'
            ? `<div class="related-drive" style="background:${v.bg}">
                <svg viewBox="0 0 24 24" fill="#1a73e8"><path d="M19 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 13.17l7.59-7.59L21 7l-9 9z"/></svg>
               </div>`
            : `<img src="https://img.youtube.com/vi/${v.id}/mqdefault.jpg"
                style="width:100%;height:100%;object-fit:cover;"
                onerror="this.style.display='none'" />`
          }
          <div class="related-overlay">
            <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="white"/></svg>
          </div>
          <span class="related-duration">${v.duration}</span>
        </div>
        <div class="related-info">
          <div class="related-title-text">${v.title}</div>
          <div class="related-channel">${v.channel}</div>
          <div class="related-views">${v.views} vistas</div>
        </div>
      </div>`).join('');
}

function filtrar(chip) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
}

renderGrid();
