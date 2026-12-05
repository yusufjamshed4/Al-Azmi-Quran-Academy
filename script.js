// COURSE DATA
let COURSES = [
  { name: 'Tajweed & Makharij Mastery', category: 'Tajweed', level: 'Foundation', timing: 'Tue–Sat', fee: '₹650 / month', tag: 'Award Winner', syllabus: ['Makharij rules', 'Noon Sakin', 'Post-class PPTs'] },
  { name: 'Hadith & Sunnah Studies', category: 'Hadith', level: 'Beginner', timing: 'Mon–Wed', fee: '₹500 / month', tag: 'New Track', syllabus: ['Authentic traditions', 'Daily practices'] },
  { name: 'Fluent Nazra & Qaida', category: 'Nazra', level: 'Beginner', timing: 'Mon–Fri', fee: '₹500 / month', tag: 'Beginner', syllabus: ['Letter shapes', 'Daily practice'] },
  { name: 'Essential Fiqh & Faraid', category: 'Fiqh', level: 'All Levels', timing: 'Sat–Sun', fee: '₹550 / month', tag: 'Specialized', syllabus: ['Practical jurisprudence', 'Rules of prayer'] },
  { name: 'Hifz-ul-Quran Track', category: 'Hifz', level: 'Advanced', timing: 'Morning', fee: '₹800 / month', tag: 'Advanced', syllabus: ['Sabaq tracking', 'Oral evaluation'] },
  { name: 'Quran Tafseer & Tarjuma', category: 'Tafseer', level: 'Youth', timing: 'Fri–Sun', fee: '₹700 / month', tag: 'Deep Dive', syllabus: ['Word-for-word', 'Context & Commentary'] }
];

// ADMIN PASSWORD
const ADMIN_PASSWORD = "Yusuf@zm12008";

// 1. CAROUSEL LOGIC (The part that was broken and is now fixed)
let activeFeaturedFilter = 'All';
const featuredFilterGroup = document.getElementById('featuredFilterGroup');
const featuredCarousel = document.getElementById('featuredCarousel');
const carouselCurrentIndex = document.getElementById('carouselCurrentIndex');
const carouselTotalIndex = document.getElementById('carouselTotalIndex');

function getCourseVisuals(category) {
  switch(category) {
    case 'Tajweed': return { bg: 'from-[#1e3a8a] to-[#0f172a]', svg: `<svg class="w-full h-full opacity-60" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" stroke="#22d3ee" stroke-width="1" fill="none"/><path d="M20 50 Q 50 20 80 50 T 20 50" stroke="#f5c451" stroke-width="2" fill="none"/></svg>` };
    case 'Hadith': return { bg: 'from-[#14532d] to-[#022c22]', svg: `<svg class="w-full h-full opacity-60" viewBox="0 0 100 100"><rect x="20" y="20" width="60" height="60" rx="10" stroke="#f5c451" stroke-width="2" fill="none"/><circle cx="50" cy="50" r="15" fill="#22d3ee" opacity="0.5"/></svg>` };
    case 'Nazra': return { bg: 'from-[#4c1d95] to-[#2e1065]', svg: `<svg class="w-full h-full opacity-60" viewBox="0 0 100 100"><path d="M10 70 L 30 30 L 50 70 L 70 30 L 90 70" stroke="#22d3ee" stroke-width="2" fill="none"/><circle cx="30" cy="30" r="3" fill="#f5c451"/><circle cx="70" cy="30" r="3" fill="#f5c451"/></svg>` };
    case 'Fiqh': return { bg: 'from-[#831843] to-[#4c0519]', svg: `<svg class="w-full h-full opacity-60" viewBox="0 0 100 100"><polygon points="50 10, 90 90, 10 90" stroke="#f5c451" stroke-width="2" fill="none"/><circle cx="50" cy="60" r="20" fill="#22d3ee" opacity="0.3"/></svg>` };
    case 'Hifz': return { bg: 'from-[#0f766e] to-[#042f2e]', svg: `<svg class="w-full h-full opacity-60" viewBox="0 0 100 100"><path d="M50 10 L 90 50 L 50 90 L 10 50 Z" stroke="#22d3ee" stroke-width="2" fill="none"/><circle cx="50" cy="50" r="10" fill="#f5c451" opacity="0.7"/></svg>` };
    default: return { bg: 'from-[#1e40af] to-[#1e3a8a]', svg: `<svg class="w-full h-full opacity-60" viewBox="0 0 100 100"><rect x="30" y="10" width="40" height="80" rx="5" stroke="#f5c451" stroke-width="2" fill="none"/><line x1="50" y1="20" x2="50" y2="80" stroke="#22d3ee" stroke-width="2"/></svg>` };
  }
}

function renderFeaturedCourses() {
  if (!featuredFilterGroup || !featuredCarousel) return;

  // Render Filter Tabs
  const categories = ['All', ...new Set(COURSES.map(d => d.category))];
  featuredFilterGroup.innerHTML = categories.map(cat => `
    <button type="button" data-filter="${cat}" class="filter-btn px-4 py-2 rounded-full text-xs font-semibold transition ${activeFeaturedFilter === cat ? 'bg-cyanBright text-cyanAbyss' : 'tint-surface border text-[var(--text-secondary)] hover:border-cyanBright'}">
      ${cat}
    </button>
  `).join('');

  featuredFilterGroup.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      activeFeaturedFilter = e.target.dataset.filter;
      renderFeaturedCourses();
    });
  });

  // Render Cards (FIXED: Now creating DOM elements instead of using innerHTML to avoid quotes errors)
  const filteredData = activeFeaturedFilter === 'All' ? COURSES : COURSES.filter(d => d.category === activeFeaturedFilter);
  carouselTotalIndex.textContent = String(filteredData.length).padStart(2, '0');
  
  featuredCarousel.innerHTML = ''; // Clear carousel

  if (filteredData.length === 0) {
    featuredCarousel.innerHTML = `<div class="w-full py-12 text-center text-[var(--text-secondary)] mono-code">No courses found.</div>`;
    return;
  }

  filteredData.forEach((course) => {
    const visuals = getCourseVisuals(course.category);
    const card = document.createElement('div');
    card.className = 'featured-card snap-start card-surface border border-[var(--border-soft)] rounded-3xl overflow-hidden shadow-lux flex flex-col justify-between group cursor-pointer';
    
    card.innerHTML = `
      <div class="h-48 w-full bg-gradient-to-br ${visuals.bg} relative flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0 flex items-center justify-center">${visuals.svg}</div>
        <div class="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
          <span class="px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm text-xs font-bold text-white border border-white/10">${course.category}</span>
          ${course.tag ? `<span class="px-3 py-1 rounded-full bg-goldMetal/90 text-cyanAbyss text-[10px] uppercase font-black tracking-wider shadow-sm">${course.tag}</span>` : ''}
        </div>
      </div>
      <div class="p-6 relative">
        <h3 class="text-xl font-extrabold tracking-tight mb-2 text-white line-clamp-1">${course.name}</h3>
        <p class="text-sm text-[var(--text-secondary)] leading-relaxed pr-8 line-clamp-2">${course.syllabus[0]}</p>
        <div class="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center transform group-hover:scale-110 transition-transform">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </div>
      </div>
    `;
    
    // Attach click event directly to the card
    card.addEventListener('click', () => openCourseDetails(course));
    featuredCarousel.appendChild(card);
  });

  featuredCarousel.scrollLeft = 0;
  updateCarouselIndex();
}

function updateCarouselIndex() {
  const cards = featuredCarousel.querySelectorAll('.featured-card');
  if (cards.length === 0) return;
  const scrollLeft = featuredCarousel.scrollLeft;
  const cardWidth = cards[0].offsetWidth + 24; 
  let currentIndex = Math.round(scrollLeft / cardWidth) + 1;
  if (currentIndex > cards.length) currentIndex = cards.length;
  if (currentIndex < 1) currentIndex = 1;
  carouselCurrentIndex.textContent = String(currentIndex).padStart(2, '0');
}

document.getElementById('carouselNextBtn')?.addEventListener('click', () => {
  const cards = featuredCarousel.querySelectorAll('.featured-card');
  if (cards.length > 0) { const cardWidth = cards[0].offsetWidth + 24; featuredCarousel.scrollBy({ left: cardWidth, behavior: 'smooth' }); }
});
document.getElementById('carouselPrevBtn')?.addEventListener('click', () => {
  const cards = featuredCarousel.querySelectorAll('.featured-card');
  if (cards.length > 0) { const cardWidth = cards[0].offsetWidth + 24; featuredCarousel.scrollBy({ left: -cardWidth, behavior: 'smooth' }); }
});
featuredCarousel?.addEventListener('scroll', () => {
  if (featuredCarousel.scrollTimeout) clearTimeout(featuredCarousel.scrollTimeout);
  featuredCarousel.scrollTimeout = setTimeout(updateCarouselIndex, 50);
});


// 2. MODALS & ADMIN LOGIN
const enrollDrawer = document.getElementById('enrollDrawer');
function openCourseDetails(course) {
  document.getElementById('drawerCourseTag').textContent = `${course.category} · ${course.level}`;
  document.getElementById('drawerCourseTitle').textContent = course.name;
  document.getElementById('drawerCourseFee').textContent = `Course Fee: ${course.fee}`;
  document.getElementById('drawerCoursePoints').innerHTML = course.syllabus.map(pt => `<li>${pt}</li>`).join('');
  enrollDrawer.classList.remove('hidden');
}
document.getElementById('closeDrawerBtn').addEventListener('click', () => enrollDrawer.classList.add('hidden'));

document.querySelectorAll('.role-switch-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const role = btn.dataset.roleTab;
    if (role === 'admin') {
      const enteredPassword = prompt("Enter Admin Password:");
      if (enteredPassword !== ADMIN_PASSWORD) { 
        alert("Galat Password!"); 
        return; 
      }
    }
    document.getElementById('panelAdmin').classList.remove('hidden');
  });
});

document.getElementById('adminCourseForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('admCourseName').value.trim();
  if(name) {
    COURSES.push({ name, category: 'Tajweed', level: 'All Levels', timing: 'TBD', fee: '₹500 / month', tag: 'New', syllabus: ['New syllabus'] });
    renderFeaturedCourses(); // Live update carousel
    alert('Course added successfully!');
    e.target.reset();
  }
});

// 3. INITIALIZATION
window.addEventListener('load', () => {
  renderFeaturedCourses();
  // Intro loader close animation
  const overlay = document.getElementById('openingCeremonyOverlay');
  document.getElementById('skipIntroBtn').addEventListener('click', () => {
    overlay.style.opacity = '0';
    setTimeout(() => overlay.style.display = 'none', 500);
  });
});
