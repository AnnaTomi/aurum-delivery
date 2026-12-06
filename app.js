const MENU_ITEMS = [
  {
    id: 'pepperoni',
    name: 'Пепперони',
    category: 'pizza',
    categoryLabel: 'Пицца · 32 см',
    weight: '620 г',
    kcal: '268 ккал',
    deliveryTime: '~35 мин',
    price: 540,
    badge: 'Хит',
    isHit: true,
    tags: ['острое', 'пепперони', 'пицца', 'мясное', 'колбаса'],
    description: 'Томатный соус, тянущаяся моцарелла, пикантная пепперони и орегано на тонком тесте.',
    image: 'images/pepperoni.jpg',
  },
  {
    id: 'quattro-formaggi',
    name: 'Четыре сыра',
    category: 'pizza',
    categoryLabel: 'Пицца · 32 см',
    weight: '590 г',
    kcal: '285 ккал',
    deliveryTime: '~35 мин',
    price: 620,
    badge: 'Нежная',
    isHit: true,
    tags: ['сыр', 'сырное', 'моцарелла', 'пармезан', 'пицца', 'без мяса'],
    description: 'Сливочный соус, моцарелла, дорблю с голубой плесенью, выдержанный пармезан и базилик.',
    image: 'images/quattro-formaggi.jpg',
  },
  {
    id: 'philadelphia',
    name: 'Филадельфия Классик',
    category: 'sushi',
    categoryLabel: 'Роллы · 8 шт.',
    weight: '270 г',
    kcal: '215 ккал',
    deliveryTime: '~30 мин',
    price: 590,
    badge: 'Хит',
    isHit: true,
    tags: ['лосось', 'рыба', 'филадельфия', 'сыр', 'роллы', 'суши', 'лёгкое'],
    description: 'Охлаждённый лосось, нежный сливочный сыр, свежий огурец и рис под японской заправкой.',
    image: 'images/philadelphia.jpg',
  },
  {
    id: 'tempura',
    name: 'Калифорния и Темпура',
    category: 'sushi',
    categoryLabel: 'Роллы · 8 шт.',
    weight: '295 г',
    kcal: '245 ккал',
    deliveryTime: '~35 мин',
    price: 520,
    badge: 'Хруст',
    isHit: false,
    tags: ['темпура', 'калифорния', 'краб', 'икра', 'роллы', 'суши', 'горячие'],
    description: 'Снежный краб, авокадо, икра тобико, сливочный сыр и хрустящая золотистая корочка панко.',
    image: 'images/tempura.jpg',
  },
  {
    id: 'wok-chicken',
    name: 'Удон с курицей Терияки',
    category: 'wok',
    categoryLabel: 'Вок · Коробочка',
    weight: '340 г',
    kcal: '195 ккал',
    deliveryTime: '~30 мин',
    price: 450,
    badge: 'До 550 ₽',
    isHit: true,
    tags: ['вок', 'лапша', 'удон', 'курица', 'сытный', 'терияки', 'недорого'],
    description: 'Пшеничная лапша удон, филе цыплёнка, болгарский перец, кунжут и фирменный соус терияки.',
    image: 'images/wok-chicken.jpg',
  },
  {
    id: 'tyahan-seafood',
    name: 'Тяхан с морепродуктами',
    category: 'wok',
    categoryLabel: 'Вок · Рис',
    weight: '330 г',
    kcal: '210 ккал',
    deliveryTime: '~35 мин',
    price: 530,
    badge: 'До 550 ₽',
    isHit: false,
    tags: ['тяхан', 'рис', 'креветки', 'морепродукты', 'вок', 'сытный'],
    description: 'Обжаренный рис по-азиатски с тигровыми креветками, кальмаром, зелёным луком и соевой глазурью.',
    image: 'images/tyahan-seafood.jpg',
  },
];

const FREE_DELIVERY_THRESHOLD = 990;
const DELIVERY_FEE = 190;

const state = {
  screen: 'menu',
  filter: 'all',
  search: '',
  activeIndex: 0,
  cart: {}, // { id: qty }
};

const els = {
  pageTitle: document.getElementById('pageTitle'),
  screenMenu: document.getElementById('screenMenu'),
  screenCategories: document.getElementById('screenCategories'),
  searchInput: document.getElementById('searchInput'),
  filterPills: document.getElementById('filterPills'),
  carouselTrack: document.getElementById('carouselTrack'),
  carouselDots: document.getElementById('carouselDots'),
  carouselNav: document.getElementById('carouselNav'),
  carouselEmpty: document.getElementById('carouselEmpty'),
  resetFilterBtn: document.getElementById('resetFilterBtn'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  dockWrapper: document.querySelector('.dock-wrapper'),
  dockToggleBtn: document.getElementById('dockToggleBtn'),
  dockBar: document.getElementById('dockBar'),
  cartBadge: document.getElementById('cartBadge'),
  openAiBtn: document.getElementById('openAiBtn'),
  openCartBtn: document.getElementById('openCartBtn'),
  aiModal: document.getElementById('aiModal'),
  cartModal: document.getElementById('cartModal'),
  deliveryModal: document.getElementById('deliveryModal'),
  aiForm: document.getElementById('aiForm'),
  aiInput: document.getElementById('aiInput'),
  aiStatusText: document.getElementById('aiStatusText'),
  aiReplyText: document.getElementById('aiReplyText'),
  aiSuggestion: document.getElementById('aiSuggestion'),
  cartList: document.getElementById('cartList'),
  cartFooter: document.getElementById('cartFooter'),
  cartDeliveryFee: document.getElementById('cartDeliveryFee'),
  cartTotal: document.getElementById('cartTotal'),
  deliveryProgressText: document.getElementById('deliveryProgressText'),
  deliveryProgressFill: document.getElementById('deliveryProgressFill'),
  checkoutForm: document.getElementById('checkoutForm'),
  statCount: document.getElementById('statCount'),
  toast: document.getElementById('toast'),
};

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2400);
}

function getFilteredItems() {
  const query = state.search.trim().toLowerCase();
  return MENU_ITEMS.filter((item) => {
    let matchesFilter = true;
    if (state.filter === 'hit') matchesFilter = item.isHit;
    else if (state.filter === 'budget') matchesFilter = item.price <= 550;
    else if (state.filter !== 'all') matchesFilter = item.category === state.filter;

    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.tags.some((t) => t.includes(query));

    return matchesFilter && matchesSearch;
  });
}

function renderCarousel() {
  const items = getFilteredItems();
  els.carouselTrack.innerHTML = '';
  els.carouselDots.innerHTML = '';

  if (items.length === 0) {
    els.carouselEmpty.hidden = false;
    els.carouselNav.hidden = true;
    return;
  }

  els.carouselEmpty.hidden = true;
  els.carouselNav.hidden = false;

  if (state.activeIndex >= items.length) {
    state.activeIndex = 0;
  }

  items.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'dish-card';
    card.dataset.index = String(index);

    card.innerHTML = `
      <div>
        <div class="dish-card__media">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <span class="dish-card__badge">${item.badge}</span>
        </div>
        <div class="dish-card__info">
          <h2 class="dish-card__name">${item.name}</h2>
          <p class="dish-card__meta">${item.categoryLabel} · ${item.kcal}</p>
          <p class="dish-card__desc">${item.description}</p>
        </div>
      </div>
      <div>
        <div class="dish-card__specs">
          <div class="spec-row"><span>Доставка</span><strong>${item.deliveryTime}</strong></div>
          <div class="spec-row"><span>Порция</span><strong>${item.weight}</strong></div>
          <div class="spec-row spec-row--price"><span>Цена</span><strong>${item.price} ₽</strong></div>
        </div>
        <button class="add-cart-btn" data-add-id="${item.id}">В корзину · ${item.price} ₽</button>
      </div>
    `;

    card.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-add-id]');
      if (addBtn) {
        e.stopPropagation();
        addToCart(item.id);
        return;
      }
      if (index !== state.activeIndex) {
        state.activeIndex = index;
        updateCarouselPositions();
      }
    });

    els.carouselTrack.appendChild(card);

    const dot = document.createElement('button');
    dot.className = 'dot-btn';
    dot.setAttribute('aria-label', `Выбрать ${item.name}`);
    dot.addEventListener('click', () => {
      state.activeIndex = index;
      updateCarouselPositions();
    });
    els.carouselDots.appendChild(dot);
  });

  updateCarouselPositions();
}

function updateCarouselPositions() {
  const cards = [...els.carouselTrack.querySelectorAll('.dish-card')];
  const dots = [...els.carouselDots.querySelectorAll('.dot-btn')];
  const total = cards.length;
  if (!total) return;

  const isMobile = window.innerWidth < 640;
  const stepX = isMobile ? 205 : 265;

  cards.forEach((card, index) => {
    let offset = index - state.activeIndex;
    // Кольцевая прокрутка, чтобы карусель ощущалась круговой
    if (total > 2) {
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
    }

    const abs = Math.abs(offset);
    const isActive = offset === 0;

    card.classList.toggle('dish-card--active', isActive);

    if (abs > 2) {
      card.style.opacity = '0';
      card.style.pointerEvents = 'none';
      card.style.transform = `translateX(calc(-50% + ${offset * stepX}px)) scale(0.65)`;
      card.style.zIndex = '0';
      return;
    }

    const translateX = offset * stepX;
    const scale = isActive ? 1 : abs === 1 ? 0.84 : 0.72;
    const rotateY = offset * -18;
    const translateZ = isActive ? 40 : -70 * abs;

    card.style.opacity = isActive ? '1' : abs === 1 ? '0.46' : '0.18';
    card.style.filter = isActive ? 'none' : 'brightness(0.75)';
    card.style.pointerEvents = 'auto';
    card.style.zIndex = String(10 - abs);
    card.style.transform = `translateX(calc(-50% + ${translateX}px)) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle('dot-btn--active', index === state.activeIndex);
  });
}

function moveCarousel(delta) {
  const items = getFilteredItems();
  if (!items.length) return;
  state.activeIndex = (state.activeIndex + delta + items.length) % items.length;
  updateCarouselPositions();
}

function setFilter(filter) {
  state.filter = filter;
  state.activeIndex = 0;
  els.filterPills.querySelectorAll('.pill').forEach((pill) => {
    const active = pill.dataset.filter === filter;
    pill.classList.toggle('pill--active', active);
    pill.setAttribute('aria-selected', String(active));
  });
  renderCarousel();
}

function switchScreen(screenName) {
  state.screen = screenName;
  const isMenu = screenName === 'menu';
  els.screenMenu.hidden = !isMenu;
  els.screenCategories.hidden = isMenu;
  els.pageTitle.textContent = isMenu ? 'Меню блюд' : 'Разделы меню';

  els.dockBar.querySelectorAll('.dock-item').forEach((btn) => {
    btn.classList.toggle('dock-item--active', btn.dataset.nav === screenName);
  });
}

function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  updateCartUI();
  const item = MENU_ITEMS.find((m) => m.id === id);
  if (item) showToast(`Добавлено: ${item.name}`);
}

function changeCartQty(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) delete state.cart[id];
  else state.cart[id] = next;
  updateCartUI();
}

function updateCartUI() {
  const entries = Object.entries(state.cart);
  const totalCount = entries.reduce((sum, [, qty]) => sum + qty, 0);

  els.cartBadge.textContent = String(totalCount);
  els.cartBadge.hidden = totalCount === 0;

  let subtotal = 0;
  els.cartList.innerHTML = '';

  if (entries.length === 0) {
    els.cartList.innerHTML = '<p style="color: var(--muted); text-align: center; padding: 18px 0;">Корзина пока пуста. Выберите блюдо из меню!</p>';
    els.cartFooter.hidden = true;
  } else {
    els.cartFooter.hidden = false;
    entries.forEach(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (!item) return;
      subtotal += item.price * qty;

      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item__info">
          <div class="cart-item__title">${item.name}</div>
          <div class="cart-item__price">${item.price * qty} ₽</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-qty-id="${id}" data-qty-delta="-1" aria-label="Уменьшить">−</button>
          <span>${qty}</span>
          <button class="qty-btn" data-qty-id="${id}" data-qty-delta="1" aria-label="Увеличить">+</button>
        </div>
      `;
      els.cartList.appendChild(row);
    });
  }

  const fee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + fee;
  const progress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  els.deliveryProgressFill.style.width = `${progress}%`;
  if (subtotal >= FREE_DELIVERY_THRESHOLD) {
    els.deliveryProgressText.textContent = 'Отлично! Доставка для вас бесплатная';
  } else {
    const left = FREE_DELIVERY_THRESHOLD - subtotal;
    els.deliveryProgressText.textContent = `До бесплатной доставки осталось ${left} ₽`;
  }

  els.cartDeliveryFee.textContent = fee === 0 ? 'Бесплатно' : `${fee} ₽`;
  els.cartTotal.textContent = `${total} ₽`;
}

function openModal(modal) {
  modal.hidden = false;
}

function closeModal(modal) {
  modal.hidden = true;
}

function runAiChef(promptText) {
  const q = promptText.trim().toLowerCase();
  if (!q) return;

  let picked = MENU_ITEMS[0];
  let reason = 'Беспроигрышная классика с хрустящей корочкой и тянущимся сыром.';

  if (q.includes('лосос') || q.includes('рыб') || q.includes('суши') || q.includes('ролл') || q.includes('лёгк') || q.includes('легк')) {
    picked = MENU_ITEMS.find((i) => i.id === 'philadelphia');
    reason = 'Нежный лосось, сливочный сыр и свежий огурец — идеальный выбор.';
  } else if (q.includes('сыр')) {
    picked = MENU_ITEMS.find((i) => i.id === 'quattro-formaggi');
    reason = 'Четыре вида благородного сыра на тонком тесте — очень нежно.';
  } else if (q.includes('вок') || q.includes('лапш') || q.includes('куриц') || q.includes('сытн')) {
    picked = MENU_ITEMS.find((i) => i.id === 'wok-chicken');
    reason = 'Горячая лапша удон с курицей терияки отлично насыщает.';
  } else if (q.includes('кревет') || q.includes('море') || q.includes('рис')) {
    picked = MENU_ITEMS.find((i) => i.id === 'tyahan-seafood');
    reason = 'Ароматный рис тяхан с тигровыми креветками и морепродуктами.';
  } else if (q.includes('хруст') || q.includes('горяч') || q.includes('темпур')) {
    picked = MENU_ITEMS.find((i) => i.id === 'tempura');
    reason = 'Тёплые хрустящие роллы с икрой тобико и нежным крабом.';
  }

  els.aiStatusText.textContent = `Рекомендую: ${picked.name} (${picked.price} ₽)`;
  els.aiReplyText.textContent = reason;
  els.aiSuggestion.hidden = false;
  els.aiSuggestion.innerHTML = `
    <div>
      <strong>${picked.name}</strong>
      <div style="font-size: 12px; color: var(--muted);">${picked.weight} · ${picked.deliveryTime}</div>
    </div>
    <button class="gold-outline-btn" id="aiPickAddBtn">В корзину</button>
  `;

  document.getElementById('aiPickAddBtn').addEventListener('click', () => {
    addToCart(picked.id);
    closeModal(els.aiModal);
  });
}

// События интерфейса
els.filterPills.addEventListener('click', (e) => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  setFilter(pill.dataset.filter);
});

els.searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  state.activeIndex = 0;
  renderCarousel();
});

els.resetFilterBtn.addEventListener('click', () => {
  state.search = '';
  els.searchInput.value = '';
  setFilter('all');
});

els.prevBtn.addEventListener('click', () => moveCarousel(-1));
els.nextBtn.addEventListener('click', () => moveCarousel(1));

// Клавиатура и свайп для карусели
document.addEventListener('keydown', (e) => {
  if (state.screen === 'menu' && els.aiModal.hidden && els.cartModal.hidden && els.deliveryModal.hidden) {
    if (e.key === 'ArrowLeft') moveCarousel(-1);
    if (e.key === 'ArrowRight') moveCarousel(1);
  }
  if (e.key === 'Escape') {
    [els.aiModal, els.cartModal, els.deliveryModal].forEach(closeModal);
  }
});

let touchStartX = 0;
els.carouselTrack.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

els.carouselTrack.addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 40) {
    moveCarousel(diff < 0 ? 1 : -1);
  }
}, { passive: true });

window.addEventListener('resize', updateCarouselPositions);

// Выдвижное нижнее меню
els.dockToggleBtn.addEventListener('click', () => {
  const isOpen = els.dockWrapper.classList.toggle('dock-wrapper--open');
  els.dockToggleBtn.setAttribute('aria-expanded', String(isOpen));
});

els.dockBar.addEventListener('click', (e) => {
  const item = e.target.closest('.dock-item');
  if (!item) return;
  const nav = item.dataset.nav;
  if (nav === 'menu' || nav === 'categories') {
    switchScreen(nav);
  } else if (nav === 'ai') {
    openModal(els.aiModal);
  } else if (nav === 'cart') {
    openModal(els.cartModal);
  }
});

// Кнопки на экране «Разделы» с реактором
document.querySelectorAll('[data-category-action]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.categoryAction;
    if (action === 'delivery') {
      openModal(els.deliveryModal);
      return;
    }
    switchScreen('menu');
    setFilter(action);
  });
});

// Верхние кнопки и закрытие модалок
els.openAiBtn.addEventListener('click', () => openModal(els.aiModal));
els.openCartBtn.addEventListener('click', () => openModal(els.cartModal));

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    closeModal(document.getElementById(btn.dataset.closeModal));
  });
});

[els.aiModal, els.cartModal, els.deliveryModal].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

// AI Шеф
els.aiForm.addEventListener('submit', (e) => {
  e.preventDefault();
  runAiChef(els.aiInput.value);
  els.aiInput.value = '';
});

document.querySelectorAll('[data-ai-prompt]').forEach((chip) => {
  chip.addEventListener('click', () => {
    runAiChef(chip.dataset.aiPrompt);
  });
});

// Корзина
els.cartList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-qty-id]');
  if (!btn) return;
  changeCartQty(btn.dataset.qtyId, Number(btn.dataset.qtyDelta));
});

els.checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  state.cart = {};
  updateCartUI();
  closeModal(els.cartModal);
  showToast('Заказ принят! Курьер уже в пути (~35 мин)');
  els.checkoutForm.reset();
});

// Инициализация
els.statCount.textContent = String(MENU_ITEMS.length);
renderCarousel();
updateCartUI();
