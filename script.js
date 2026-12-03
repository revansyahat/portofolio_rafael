(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== Bintang interaktif: bereaksi pada mouse & kecepatan scroll ===== */
  var cv = document.getElementById('stars'), cx = cv.getContext('2d');
  var W, H, stars = [], mx = 0, my = 0, tx = 0, ty = 0, vel = 0, lastY = scrollY, shoot = null;
  function resize(){
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    var n = Math.min(260, Math.floor(W * H / 6500));
    stars = [];
    for (var i = 0; i < n; i++) stars.push({x: Math.random()*W, y: Math.random()*H, z: Math.random()*.9 + .1, t: Math.random()*6});
  }
  addEventListener('resize', resize); resize();
  addEventListener('pointermove', function(e){ tx = e.clientX/W - .5; ty = e.clientY/H - .5; });
  addEventListener('pointerdown', function(e){ vel = 40; }); /* klik = lompatan warp singkat */

  function draw(){
    mx += (tx - mx) * .05; my += (ty - my) * .05;
    var dy = scrollY - lastY; lastY = scrollY;
    vel += (Math.min(Math.abs(dy), 60) - vel) * .08;
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < stars.length; i++){
      var s = stars[i];
      s.y -= (.15 + vel * .35) * s.z * (dy < 0 ? -1 : 1);
      if (s.y < -20) s.y = H + 10; if (s.y > H + 20) s.y = -10;
      var px = s.x - mx * 60 * s.z, py = s.y - my * 60 * s.z;
      var a = .45 + .45 * Math.sin(s.t + performance.now() / 700 * s.z);
      cx.strokeStyle = cx.fillStyle = 'rgba(' + (s.z > .7 ? '200,240,255' : '190,180,255') + ',' + a + ')';
      if (vel > 4){ cx.lineWidth = s.z * 1.6; cx.beginPath(); cx.moveTo(px, py); cx.lineTo(px, py + vel * s.z * 2.2); cx.stroke(); }
      else { cx.beginPath(); cx.arc(px, py, s.z * 1.5, 0, 6.3); cx.fill(); }
    }
    if (!shoot && Math.random() < .004) shoot = {x: Math.random()*W, y: Math.random()*H*.4, l: 0};
    if (shoot){
      var g = cx.createLinearGradient(shoot.x, shoot.y, shoot.x - 120, shoot.y - 50);
      g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      cx.strokeStyle = g; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(shoot.x, shoot.y); cx.lineTo(shoot.x - 120, shoot.y - 50); cx.stroke();
      shoot.x += 16; shoot.y += 7; if (++shoot.l > 50) shoot = null;
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();

  /* ===== Teks mengetik ===== */
  var roles = ['Pelajar PPLG', 'Web Developer Pemula', 'Desainer Poster', 'Penjelajah Teknologi'];
  var te = document.getElementById('typed'), ri = 0, ci = 0, del = false;
  function type(){
    var w = roles[ri];
    te.textContent = w.slice(0, ci);
    if (!del && ci === w.length){ del = true; return setTimeout(type, 1500); }
    if (del && ci === 0){ del = false; ri = (ri + 1) % roles.length; }
    ci += del ? -1 : 1;
    setTimeout(type, del ? 35 : 80);
  }
  if (reduce) te.textContent = roles[0]; else type();

  /* ===== Planet hero mengikuti mouse ===== */
  var pl = document.getElementById('planet');
  addEventListener('pointermove', function(e){
    pl.style.transform = 'translate(' + (-(e.clientX/W - .5) * 40) + 'px,' + (-(e.clientY/H - .5) * 40) + 'px)';
  });

  /* ===== Kartu proyek miring 3D mengikuti kursor ===== */
  document.querySelectorAll('.world').forEach(function(w){
    var c = w.firstElementChild;
    w.addEventListener('pointermove', function(e){
      var r = w.getBoundingClientRect(), x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5;
      c.style.transform = 'rotateY(' + x*14 + 'deg) rotateX(' + (-y*14) + 'deg)';
    });
    w.addEventListener('pointerleave', function(){ c.style.transform = ''; });
  });

  /* ===== Penghitung angka saat terlihat ===== */
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if (!e.isIntersecting) return;
      var el = e.target, n = +el.dataset.n, i = 0;
      var t = setInterval(function(){ el.textContent = ++i; if (i >= n) clearInterval(t); }, 90);
      io.unobserve(el);
    });
  }, {threshold: .6});
  document.querySelectorAll('[data-n]').forEach(function(el){ io.observe(el); });

  /* ===== Roket penanda posisi + menu aktif ===== */
  var ship = document.getElementById('ship'), track = document.getElementById('track');
  var links = document.querySelectorAll('nav ul a'), secs = document.querySelectorAll('section');
  function onScroll(){
    var p = scrollY / (document.documentElement.scrollHeight - innerHeight || 1);
    ship.style.top = (p * (track.clientHeight - 14)) + 'px';
    var cur = 'home';
    secs.forEach(function(s){ if (scrollY >= s.offsetTop - innerHeight * .4) cur = s.id; });
    links.forEach(function(a){ a.classList.toggle('on', a.getAttribute('href') === '#' + cur); });
  }
  addEventListener('scroll', onScroll, {passive: true}); onScroll();


  /* ===== Bahasa Indonesia / English ===== */
  var I18N = {
 "id": {
  "title": "Portofolio Angkasa | Muhammad Rafael Rafif Ardiansyah",
  "nHome": "Beranda",
  "nAbout": "Tentang",
  "nAwards": "Pencapaian",
  "nProjects": "Proyek",
  "nContact": "Kontak",
  "hello": "Halo, saya",
  "iam": "Saya seorang",
  "roles": [
   "Pelajar PPLG",
   "Web Developer Pemula",
   "Desainer Poster",
   "Penjelajah Teknologi"
  ],
  "btnProj": "Lihat proyek saya",
  "btnContact": "Hubungi saya",
  "aboutT": "Tentang saya",
  "aboutL": "Sedikit cerita tentang siapa saya dan apa yang saya kerjakan.",
  "about1": "Saya Muhammad Rafael Rafif Ardiansyah, pelajar jurusan PPLG (Pengembangan Perangkat Lunak dan Gim) yang tinggal di Surabaya. Saya sedang belajar membuat website dan desain yang rapi, mudah dipakai, dan berguna bagi orang lain.",
  "about2": "Selain belajar, saya aktif bermain futsal bersama teman sekelas dan menikmati mencoba ide-ide kreatif.",
  "sk2": "Desain Poster",
  "sk3": "Kerja Tim",
  "stat1": "proyek selesai",
  "stat2": "pencapaian",
  "awT": "Pencapaian",
  "certCap": "Foto sertifikat Juara 2 Lomba Futsal WATCH 2025 (Kelas 9-A) dan WATCH 2024 (Kelas 8-A). Klik untuk memperbesar.",
  "awL": "Langkah dan juara yang sudah saya raih dalam perjalanan belajar.",
  "e1t": "11–18 Desember 2025",
  "e1h": "Juara 2 Lomba Futsal, We Are The Champion (WATCH) 2025",
  "e1p": "Meraih juara 2 bersama Kelas 9-A dalam lomba futsal di SMP “Al-Islam” Krian. Sertifikat penghargaan ditandatangani Kepala Sekolah, Dr. Dyah Rakhmayanti, S.T., M.Pd., pada 18 Desember 2025.",
  "e2t": "16–20 Desember 2024",
  "e2h": "Juara 2 Lomba Futsal Antar Kelas, WATCH 2024",
  "e2p": "Meraih juara 2 bersama Kelas 8-A dalam event We Are The Champion (WATCH) di SMP “Al-Islam” Krian. Piagam diberikan di Sidoarjo pada 19 Desember 2024.",
  "e3t": "2 Desember 2026",
  "e3h": "Sertifikat Introduction to HTML (Sololearn)",
  "e3p": "Menyelesaikan kursus Introduction to HTML di Sololearn dengan pemahaman teori dan praktik. Sertifikat CC-KEMSV2BY diterbitkan pada 2 Desember 2026.",
  "cert2Cap": "Sertifikat kursus Introduction to HTML dari Sololearn. Klik untuk memperbesar.",
  "projT": "Proyek yang sudah saya kerjakan",
  "projL": "Setiap proyek adalah satu planet. Arahkan kursor untuk melihatnya berputar.",
  "p1h": "Portofolio PPLG",
  "p1p": "Membuat website portofolio sebagai tugas jurusan PPLG untuk menampilkan profil dan karya saya.",
  "p2h": "Poster Keripik Tempe",
  "p2p": "Membuat poster promosi keripik tempe dengan tampilan yang menarik dan mudah dipahami.",
  "tagWeb": "Web",
  "tagDesign": "Desain",
  "tagPoster": "Poster",
  "conT": "Mari terhubung",
  "conL": "Punya ide, tawaran kerja sama, atau sekadar ingin menyapa? Pilih jalur komunikasi yang paling nyaman.",
  "foot": "Dibuat dengan semangat menjelajah angkasa."
 },
 "en": {
  "title": "Space Portfolio | Muhammad Rafael Rafif Ardiansyah",
  "nHome": "Home",
  "nAbout": "About",
  "nAwards": "Achievements",
  "nProjects": "Projects",
  "nContact": "Contact",
  "hello": "Hello, I’m",
  "iam": "I’m a",
  "roles": [
   "PPLG Student",
   "Junior Web Developer",
   "Poster Designer",
   "Tech Explorer"
  ],
  "btnProj": "View my projects",
  "btnContact": "Contact me",
  "aboutT": "About me",
  "aboutL": "A short story about who I am and what I work on.",
  "about1": "I’m Muhammad Rafael Rafif Ardiansyah, a PPLG (Software and Game Development) student living in Surabaya. I’m learning to build websites and designs that are neat, easy to use, and useful to others.",
  "about2": "Besides studying, I play futsal with my classmates and enjoy trying out creative ideas.",
  "sk2": "Poster Design",
  "sk3": "Teamwork",
  "stat1": "projects completed",
  "stat2": "achievements",
  "awT": "Achievements",
  "certCap": "Photo of the 2nd-place futsal certificates, WATCH 2025 (Class 9-A) and WATCH 2024 (Class 8-A). Click to enlarge.",
  "awL": "The milestones and wins I’ve reached along my learning journey.",
  "e1t": "December 11–18, 2025",
  "e1h": "2nd Place, Futsal Competition, We Are The Champion (WATCH) 2025",
  "e1p": "Won 2nd place with Class 9-A in the futsal competition at SMP “Al-Islam” Krian. The award certificate was signed by the Principal, Dr. Dyah Rakhmayanti, S.T., M.Pd., on December 18, 2025.",
  "e2t": "December 16–20, 2024",
  "e2h": "2nd Place, Inter-Class Futsal Competition, WATCH 2024",
  "e2p": "Won 2nd place with Class 8-A at the We Are The Champion (WATCH) event at SMP “Al-Islam” Krian. The certificate was issued in Sidoarjo on December 19, 2024.",
  "e3t": "December 2, 2026",
  "e3h": "Introduction to HTML Certificate (Sololearn)",
  "e3p": "Completed the Introduction to HTML course on Sololearn, demonstrating theoretical and practical understanding. Certificate CC-KEMSV2BY was issued on December 2, 2026.",
  "cert2Cap": "Sololearn Introduction to HTML course certificate. Click to enlarge.",
  "projT": "Projects I’ve worked on",
  "projL": "Each project is a planet. Move your cursor over it to see it tilt.",
  "p1h": "PPLG Portfolio",
  "p1p": "Built a portfolio website as a PPLG class assignment to showcase my profile and work.",
  "p2h": "Tempeh Chips Poster",
  "p2p": "Designed a promotional poster for tempeh chips that is eye-catching and easy to understand.",
  "tagWeb": "Web",
  "tagDesign": "Design",
  "tagPoster": "Poster",
  "conT": "Let’s connect",
  "conL": "Have an idea, a collaboration offer, or just want to say hi? Pick whichever channel is most comfortable for you.",
  "foot": "Built with a passion for exploring space."
 }
};
  var lang = 'id';
  try { lang = localStorage.getItem('lang') === 'en' ? 'en' : 'id'; } catch (e) {}
  function setLang(l){
    var d = I18N[l]; lang = l;
    document.documentElement.lang = l;
    document.title = d.title;
    document.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = d[el.dataset.i18n]; });
    document.querySelectorAll('.lang button').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.lang === l)); });
    roles = d.roles; ri = 0; ci = 0; del = false;
    if (reduce) te.textContent = roles[0];
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function(b){
    b.addEventListener('click', function(){ setLang(b.dataset.lang); });
  });
  setLang(lang);


  /* ===== Perbesar foto sertifikat ===== */
  var certs = document.querySelectorAll('.cert');
  certs.forEach(function(cert){
    var img = cert.querySelector('img');
    img.addEventListener('click', function(){ cert.classList.toggle('zoom'); });
    img.addEventListener('keydown', function(e){ if (e.key === 'Enter') cert.classList.toggle('zoom'); });
  });
  addEventListener('keydown', function(e){ if (e.key === 'Escape') certs.forEach(function(c){ c.classList.remove('zoom'); }); });

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
