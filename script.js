// Структура данных для наград
const awardsData = [
  {
      title: "Архитектор устойчивых систем",
      description: "За внедрение масштабируемой архитектуры компонентов, которая сократила время разработки на 30%",
      imageUrl: ""
  },
  {
      title: "За вклад в open-source проекты",
      description: "Благодарность за активное участие в развитии open-source инструментов для Frontend-сообщества",
      imageUrl: ""
  },
  {
      title: "Эксперт облачных технологий",
      description: "Сертификат за успешную миграцию 50+ сервисов в облачную инфраструктуру с нулевым временем простоя",
      imageUrl: ""
  },
  {
      title: "Катализатор роста команды",
      description: "За инициативу по созданию внутренней библиотеки компонентов и образовательных воркшопов, которые подняли общую скорость",
      imageUrl: ""
  },
  {
      title: "Наставник года",
      description: "Премия за обучение и наставничество 10+ junior Frontend инженеров, 8 из которых успешно прошли аттестацию",
      imageUrl: ""
  },
  {
      title: "За эффективное решение инцидентов",
      description: "Награда за оперативное решение критического инцидента, предотвратившего простой системы на 12 часов",
      imageUrl: ""
  },
  {
      title: "За оптимизацию инфраструктурных затрат",
      description: "Премия за снижение расходов на облачную инфраструктуру на 35% без потери производительности",
      imageUrl: ""
  }
];

// Переменные для управления прокруткой наград
let currentAwardIndex = 0;
let awardsPerView = 3;

// Функция для определения количества видимых наград в зависимости от ширины экрана
function updateAwardsPerView() {
  if (window.innerWidth <= 768) {
      awardsPerView = 1;
  } else if (window.innerWidth <= 1024) {
      awardsPerView = 2;
  } else {
      awardsPerView = 3;
  }
}

// Функция создания элемента награды
function createAwardElement(award, index) {
  const awardElement = document.createElement('div');
  awardElement.className = 'award-item';
  awardElement.dataset.index = index;
  
  awardElement.innerHTML = `
      <div class="award-image" style="background-image: url('${award.imageUrl}')">
          <div class="award-overlay">
              <i class="fas fa-trophy"></i>
          </div>
      </div>
      <div class="award-content">
          <h3 class="award-title">${award.title}</h3>
          <p class="award-description">${award.description.substring(0, 120)}</p>
      </div>
      <div class="award-tooltip">${award.description}</div>
  `;
  
  return awardElement;
}

// Функция отображения наград
function renderAwards() {
  const awardsTrack = document.getElementById('awardsTrack');
  awardsTrack.innerHTML = '';
  
  awardsData.forEach((award, index) => {
      const awardElement = createAwardElement(award, index);
      awardsTrack.appendChild(awardElement);
  });
  
  updateAwardsPosition();
  updateScrollButtons();
  updateScrollIndicator();
}

// Функция обновления позиции прокрутки наград
function updateAwardsPosition() {
  const awardsTrack = document.getElementById('awardsTrack');
  const awardWidth = document.querySelector('.award-item').offsetWidth + 20; // 20px - gap
  const translateX = -currentAwardIndex * awardWidth;
  awardsTrack.style.transform = `translateX(${translateX}px)`;
}

// Функция обновления состояния кнопок прокрутки
function updateScrollButtons() {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  prevBtn.disabled = currentAwardIndex === 0;
  nextBtn.disabled = currentAwardIndex >= awardsData.length - awardsPerView;
}

// Функция обновления индикатора прокрутки
function updateScrollIndicator() {
  const currentPosition = document.getElementById('currentPosition');
  const totalAwards = document.getElementById('totalAwards');
  
  currentPosition.textContent = currentAwardIndex + 1;
  totalAwards.textContent = Math.min(awardsData.length, awardsData.length - awardsPerView + 1);
}

// Функция прокрутки наград вперед
function scrollNext() {
  const maxIndex = awardsData.length - awardsPerView;
  if (currentAwardIndex < maxIndex) {
      currentAwardIndex++;
      updateAwardsPosition();
      updateScrollButtons();
      updateScrollIndicator();
  }
}

// Функция прокрутки наград назад
function scrollPrev() {
  if (currentAwardIndex > 0) {
      currentAwardIndex--;
      updateAwardsPosition();
      updateScrollButtons();
      updateScrollIndicator();
  }
}

// Функция обновления текущей даты
function updateCurrentDate() {
  const currentDateElement = document.getElementById('currentDate');
  const now = new Date();
  const options = { day: 'numeric', month: 'long', year: 'numeric' };
  currentDateElement.textContent = now.toLocaleDateString('ru-RU', options);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
  // Отображение наград
  renderAwards();
  
  // Обновление даты
  updateCurrentDate();
  
  // Обработчики для кнопок прокрутки наград
  document.getElementById('prevBtn').addEventListener('click', scrollPrev);
  document.getElementById('nextBtn').addEventListener('click', scrollNext);
  
  // Обработчик изменения размера окна
  window.addEventListener('resize', function() {
      updateAwardsPerView();
      updateScrollButtons();
      updateAwardsPosition();
  });
  
  // Инициализация значения awardsPerView
  updateAwardsPerView();
  
  // Добавление анимации при загрузке
  document.querySelectorAll('.section').forEach((section, index) => {
      section.style.opacity = '0';
      section.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
          section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          section.style.opacity = '1';
          section.style.transform = 'translateY(0)';
      }, 100 * index);
  });
});

// Добавление поддержки свайпа для мобильных устройств
let touchStartX = 0;
let touchEndX = 0;

document.getElementById('awardsTrack').addEventListener('touchstart', function(e) {
  touchStartX = e.changedTouches[0].screenX;
});

document.getElementById('awardsTrack').addEventListener('touchend', function(e) {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50;
  
  if (touchEndX < touchStartX - swipeThreshold) {
      // Свайп влево - следующий слайд
      scrollNext();
  }
  
  if (touchEndX > touchStartX + swipeThreshold) {
      // Свайп вправо - предыдущий слайд
      scrollPrev();
  }
}