document.addEventListener('DOMContentLoaded', () => {
  // 1. PROFICIENCY 스킬 게이지 애니메이션
  const skillBars = document.querySelectorAll('.bar-fill');
  const animateSkills = () => {
    skillBars.forEach((bar) => {
      const targetWidth = bar.getAttribute('data-percent');
      bar.style.width = targetWidth;
    });
  };

  // 페이지 로드 후 부드럽게 게이지 채우기
  setTimeout(animateSkills, 250);

  // 2. 상단 네비게이션 활성화 표시
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // 3. 포트폴리오 슬라이더 제어
  const track = document.getElementById('portfolioTrack');
  const cards = document.querySelectorAll('.work-card');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  let currentIndex = 0;

  function getVisibleCount() {
    return window.innerWidth <= 768 ? 1 : 3;
  }

  function updateSlider() {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);

    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const cardWidth = cards[0].offsetWidth;
    const gap = 20;
    const moveX = currentIndex * (cardWidth + gap);
    track.style.transform = `translateX(-${moveX}px)`;
  }

  nextBtn.addEventListener('click', () => {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);
    currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
    updateSlider();
  });

  prevBtn.addEventListener('click', () => {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);
    currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
    updateSlider();
  });

  window.addEventListener('resize', updateSlider);

  // 4. 포트폴리오 카드 클릭 시 상세 모달 열기
  const modal = document.getElementById('workModal');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDesc = document.getElementById('modalDesc');
  const modalImg = document.getElementById('modalImg');

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      modalTitle.textContent = card.dataset.title;
      modalCategory.textContent = card.dataset.category;
      modalDesc.textContent = card.dataset.desc;
      modalImg.src = card.querySelector('img').src;
      modal.classList.add('open');
    });
  });

  modalClose.addEventListener('click', () => {
    modal.classList.remove('open');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
    }
  });
});
