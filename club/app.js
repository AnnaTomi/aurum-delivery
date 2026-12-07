const MENU_ITEMS = [
  {
    id: 'pepperoni',
    name: 'Пепперони',
    category: 'pizza',
    categoryLabel: 'Пицца · 32 см',
    weight: '620 г',
    kcal: '≈ 287,5 ккал / 100 г',
    macros: 'Б 11,3 · Ж 13,1 · У 29 г',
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
    kcal: '≈ 265,1 ккал / 100 г',
    macros: 'Б 11,5 · Ж 8,8 · У 33,2 г',
    deliveryTime: '~35 мин',
    price: 620,
    badge: 'Нежная',
    isHit: true,
    tags: ['сыр', 'сырное', 'моцарелла', 'пармезан', 'пицца', 'без мяса'],
    description: 'Сливочный соус, моцарелла, дорблю с голубой плесенью, выдержанный пармезан и базилик.',
    image: 'images/quattro-formaggi.jpg',
  },
  {
    id: 'margarita-gourmet',
    name: 'Маргарита Гурме',
    category: 'pizza',
    categoryLabel: 'Пицца · 32 см',
    weight: '560 г',
    kcal: '≈ 235 ккал / 100 г',
    macros: 'Б 9,8 · Ж 7,6 · У 30,5 г',
    deliveryTime: '~30 мин',
    price: 460,
    badge: 'До 550 ₽',
    isHit: false,
    tags: ['маргарита', 'томаты', 'базилик', 'сыр', 'пицца', 'лёгкое'],
    description: 'Спелые томаты, нежная моцарелла, оливковое масло первого отжима и свежий базилик.',
    image: 'images/margarita-gourmet.webp',
  },
  {
    id: 'meat-bbq',
    name: 'Мясная BBQ',
    category: 'pizza',
    categoryLabel: 'Пицца · 32 см',
    weight: '680 г',
    kcal: '≈ 257,8 ккал / 100 г',
    macros: 'Б 11,3 · Ж 9,6 · У 29,7 г',
    deliveryTime: '~35 мин',
    price: 690,
    badge: 'Сытная',
    isHit: false,
    tags: ['мясо', 'бекон', 'курица', 'барбекю', 'пицца', 'сытная'],
    description: 'Соус барбекю, бекон, пепперони, куриное филе, моцарелла и красный лук.',
    image: 'images/meat-bbq.webp',
  },
  {
    id: 'philadelphia',
    name: 'Филадельфия Классик',
    category: 'sushi',
    categoryLabel: 'Роллы · 8 шт.',
    weight: '270 г',
    kcal: '≈ 168 ккал / 100 г',
    macros: 'Б 6,2 · Ж 7,7 · У 18,5 г',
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
    kcal: '≈ 193,3 ккал / 100 г',
    macros: 'Б 4,6 · Ж 5,9 · У 30,6 г',
    deliveryTime: '~35 мин',
    price: 520,
    badge: 'Хруст',
    isHit: true,
    tags: ['темпура', 'калифорния', 'краб', 'икра', 'роллы', 'суши', 'горячие'],
    description: 'Снежный краб, авокадо, икра тобико, сливочный сыр и хрустящая золотистая корочка панко.',
    image: 'images/tempura.jpg',
  },
  {
    id: 'dragon-eel',
    name: 'Золотой Дракон',
    category: 'sushi',
    categoryLabel: 'Роллы · 8 шт.',
    weight: '285 г',
    kcal: '≈ 173,8 ккал / 100 г',
    macros: 'Б 5,2 · Ж 7,4 · У 21,6 г',
    deliveryTime: '~35 мин',
    price: 680,
    badge: 'Премиум',
    isHit: false,
    tags: ['угорь', 'унаги', 'кунжут', 'роллы', 'суши', 'авокадо'],
    description: 'Копчёный угорь, сливочный сыр, спелый авокадо, соус унаги и жареный кунжут.',
    image: 'images/dragon-eel.webp',
  },
  {
    id: 'spicy-salmon',
    name: 'Спайси Лосось',
    category: 'sushi',
    categoryLabel: 'Роллы · 8 шт.',
    weight: '260 г',
    kcal: '≈ 206,8 ккал / 100 г',
    macros: 'Б 6,4 · Ж 12,7 · У 16,8 г',
    deliveryTime: '~30 мин',
    price: 540,
    badge: 'Острое',
    isHit: false,
    tags: ['острое', 'лосось', 'спайси', 'роллы', 'суши'],
    description: 'Пикантный соус спайси, свежий лосось, хрустящий огурец и икра тобико.',
    image: 'images/spicy-salmon.webp',
  },
  {
    id: 'wok-chicken',
    name: 'Удон с курицей Терияки',
    category: 'wok',
    categoryLabel: 'Вок · Коробочка',
    weight: '340 г',
    kcal: '≈ 185,6 ккал / 100 г',
    macros: 'Б 6,9 · Ж 5,9 · У 26,1 г',
    deliveryTime: '~30 мин',
    price: 450,
    badge: 'Хит',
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
    kcal: '≈ 217 ккал / 100 г',
    macros: 'Б 9 · Ж 7 · У 29 г',
    deliveryTime: '~35 мин',
    price: 530,
    badge: 'До 550 ₽',
    isHit: true,
    tags: ['тяхан', 'рис', 'креветки', 'морепродукты', 'вок', 'сытный'],
    description: 'Обжаренный рис по-азиатски с тигровыми креветками, кальмаром, зелёным луком и соевой глазурью.',
    image: 'images/tyahan-seafood.jpg',
  },
  {
    id: 'funchoza-beef',
    name: 'Фунчоза с говядиной',
    category: 'wok',
    categoryLabel: 'Вок · Стеклянная лапша',
    weight: '350 г',
    kcal: '≈ 122,6 ккал / 100 г',
    macros: 'Б 4,2 · Ж 5,8 · У 13,3 г',
    deliveryTime: '~35 мин',
    price: 510,
    badge: 'Острое',
    isHit: false,
    tags: ['фунчоза', 'говядина', 'вок', 'острое', 'перец'],
    description: 'Нежная говядина в перечном соусе, стеклянная лапша, цукини, грибы шиитаке и кунжут.',
    image: 'images/funchoza-beef.webp',
  },
  {
    id: 'combo-fifth',
    name: 'Комбо «Пятый вкус»',
    category: 'combo',
    categoryLabel: 'Сет · Пицца + Роллы',
    weight: '890 г',
    kcal: '≈ 251,2 ккал / 100 г',
    macros: 'Б 9,8 · Ж 11,5 · У 25,8 г',
    deliveryTime: '~35 мин',
    price: 950,
    badge: 'Выгода 18%',
    isHit: false,
    tags: ['комбо', 'сет', 'на двоих', 'компания', 'пицца', 'филадельфия'],
    description: 'Горячая пицца Пепперони (32 см) и классическая Филадельфия (8 шт.) в одном заказе.',
    image: 'images/combo-fifth.webp',
  },
  {
    id: 'set-tokyo-gold',
    name: 'Сет «Токио Голд»',
    category: 'combo',
    categoryLabel: 'Сет · 24 ролла',
    weight: '830 г',
    kcal: '≈ 178,7 ккал / 100 г',
    macros: 'Б 5,3 · Ж 7 · У 23,7 г',
    deliveryTime: '~40 мин',
    price: 1490,
    badge: 'На компанию',
    isHit: false,
    tags: ['сет', 'компания', 'роллы', 'филадельфия', 'темпура', 'большой'],
    description: 'Филадельфия Классик, Калифорния Темпура и Золотой Дракон — идеальный набор на 2–3 человек.',
    image: 'images/set-tokyo-gold.webp',
  },
  {
    id: 'combo-wok-duo',
    name: 'Дуэт «Вок-Экспресс»',
    category: 'combo',
    categoryLabel: 'Сет · 2 вока',
    weight: '670 г',
    kcal: '≈ 201,1 ккал / 100 г',
    macros: 'Б 7,9 · Ж 6,5 · У 27,5 г',
    deliveryTime: '~30 мин',
    price: 860,
    badge: 'Выгода 12%',
    isHit: false,
    tags: ['комбо', 'вок', 'удон', 'тяхан', 'на двоих'],
    description: 'Удон с курицей Терияки + Тяхан с морепродуктами в горячих термокоробочках.',
    image: 'images/combo-wok-duo.webp',
  },
  {
    id: 'drink-sea-buckthorn',
    name: 'Облепиховый морс',
    category: 'drink',
    categoryLabel: 'Напиток · 0.5 л',
    weight: '500 мл',
    kcal: '≈ 43,2 ккал / 100 г',
    macros: 'Б 0,2 · Ж 0,8 · У 8,8 г',
    deliveryTime: '~30 мин',
    price: 190,
    badge: 'Свежий',
    isHit: false,
    tags: ['напиток', 'морс', 'облепиха', 'до 550'],
    description: 'Натуральный домашний морс из спелой облепихи с лёгкой медовой сладостью.',
    image: 'images/drink-sea-buckthorn.webp',
  },
  {
    id: 'drink-yuzu-mint',
    name: 'Лимонад Юдзу-Мята',
    category: 'drink',
    categoryLabel: 'Напиток · 0.5 л',
    weight: '500 мл',
    kcal: '≈ 31 ккал / 100 г',
    macros: 'Б 0 · Ж н/д · У 7,7 г',
    deliveryTime: '~30 мин',
    price: 220,
    badge: 'Освежает',
    isHit: false,
    tags: ['напиток', 'лимонад', 'юдзу', 'мята', 'до 550'],
    description: 'Японский цитрус юдзу, свежая мята и газированная вода — идеально к роллам и пицце.',
    image: 'images/drink-yuzu-mint.webp',
  },
];

const deliveryZone = document.getElementById('deliveryZone');
const DELIVERY_FEE = 190;
const PROMO_CODE = 'UMAMI15';

const state = {
  filter: 'all',
  search: '',
  activeIndex: 0,
  promoApplied: false,
  cart: {},
};

const els = {
  carouselTrack: document.getElementById('carouselTrack'),
  carouselDots: document.getElementById('carouselDots'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  searchInput: document.getElementById('searchInput'),
  filterPills: document.getElementById('filterPills'),
  catalogGrid: document.getElementById('catalogGrid'),
  catalogEmpty: document.getElementById('catalogEmpty'),
  resetFilterBtn: document.getElementById('resetFilterBtn'),
  statCount: document.getElementById('statCount'),
  cartBadge: document.getElementById('cartBadge'),
  openAiBtn: document.getElementById('openAiBtn'),
  heroAiBtn: document.getElementById('heroAiBtn'),
  contactsAiBtn: document.getElementById('contactsAiBtn'),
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
  promoInput: document.getElementById('promoInput'),
  promoApplyBtn: document.getElementById('promoApplyBtn'),
  applyPromoBtn: document.getElementById('applyPromoBtn'),
  discountRow: document.getElementById('discountRow'),
  cartDiscountAmount: document.getElementById('cartDiscountAmount'),
  cartDeliveryFee: document.getElementById('cartDeliveryFee'),
  cartTotal: document.getElementById('cartTotal'),
  deliveryProgressText: document.getElementById('deliveryProgressText'),
  deliveryProgressFill: document.getElementById('deliveryProgressFill'),
  checkoutForm: document.getElementById('checkoutForm'),
  toast: document.getElementById('toast'),
};

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2500);
}

// 3D-карусель хитов
const HIT_ITEMS = MENU_ITEMS.filter((item) => item.isHit);

function renderCarousel() {
  els.carouselTrack.innerHTML = '';
  els.carouselDots.innerHTML = '';

  HIT_ITEMS.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'dish-card';
    card.innerHTML = `
      <div>
        <div class="dish-card__media">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <svg class="serving-dome" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" stroke-width="1"/><path d="M20 60a30 30 0 0 1 60 0M17 61h66M21 66h58M50 30v-4" stroke-width="3"/><circle cx="50" cy="25" r="1.5"/></svg>
          <button type="button" class="photo-switch" aria-pressed="false">Эмблема</button>
        </div>
        <h3 class="dish-card__name">${item.name}</h3>
        <p class="dish-card__meta">${item.categoryLabel} · ${item.kcal}</p>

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
      if (e.target.closest('.photo-switch')) {
        card.classList.toggle('show-emblem');
        updateCarouselPositions();
        return;
      }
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
  const stepX = isMobile ? Math.round(window.innerWidth * 0.28) : 238;

  cards.forEach((card, index) => {
    let offset = index - state.activeIndex;
    if (total > 2) {
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
    }

    const abs = Math.abs(offset);
    const isActive = offset === 0;
    card.classList.toggle('dish-card--active', isActive);
    if (!isActive) card.classList.remove('show-emblem');
    card.querySelector('.photo-switch').setAttribute('aria-pressed',String(card.classList.contains('show-emblem')));
    card.querySelector('.photo-switch').textContent = card.classList.contains('show-emblem') ? 'Фото блюда' : 'Эмблема';
    card.querySelector('.add-cart-btn').tabIndex = isActive ? 0 : -1;

    const previousOffset = Number(card.dataset.offset);
    const wrapped = Math.abs(previousOffset - offset) > total / 2;
    card.style.transitionDuration = wrapped ? '0s' : '';
    card.dataset.offset = String(offset);
    const visible = abs <= 1;
    const distance = Math.sign(offset) * Math.min(abs, 2) * stepX;
    card.style.opacity = isActive ? '1' : visible ? '0.72' : '0';
    card.style.pointerEvents = visible ? 'auto' : 'none';
    card.style.zIndex = String(10 - abs);
    card.style.left = Math.round((els.carouselTrack.clientWidth - card.offsetWidth) / 2) + 'px';
    card.style.transform = isActive ? 'none' :
      `translateX(${distance}px) perspective(1000px) rotateY(${Math.sign(offset) * -10}deg) scale(0.90)`;
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle('dot-btn--active', index === state.activeIndex);
  });
}

function moveCarousel(delta) {
  state.activeIndex = (state.activeIndex + delta + HIT_ITEMS.length) % HIT_ITEMS.length;
  updateCarouselPositions();
}

// Сетка полного каталога
function getFilteredCatalog() {
  const query = state.search.trim().toLowerCase();
  return MENU_ITEMS.filter((item) => {
    let matchesFilter = true;
    if (state.filter === 'budget') matchesFilter = item.price <= 550;
    else if (state.filter !== 'all') matchesFilter = item.category === state.filter;

    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.tags.some((t) => t.includes(query));

    return matchesFilter && matchesSearch;
  });
}

function renderCatalog() {
  const items = getFilteredCatalog();
  els.catalogGrid.innerHTML = '';

  if (items.length === 0) {
    els.catalogEmpty.hidden = false;
    return;
  }

  els.catalogEmpty.hidden = true;

  items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'menu-card';

    const mediaHtml = item.image
      ? `<img src="${item.image}" alt="${item.name}" loading="lazy" />`
      : `<div class="menu-card__drink-art">${item.emoji || '🥤'}</div>`;

    card.innerHTML = `
      <div>
        <div class="menu-card__media">
          ${mediaHtml}
          <span class="menu-card__badge">${item.badge}</span>
        </div>
        <h3 class="menu-card__title">${item.name}</h3>
        <p class="menu-card__meta">${item.categoryLabel} · ${item.weight}</p>
        <p class="nutrition-line">${item.kcal}<br>${item.macros}</p>
        <p class="menu-card__desc">${item.description}</p>
      </div>
      <div class="menu-card__bottom">
        <span class="menu-card__price">${item.price} ₽</span>
        <button class="gold-outline-btn" data-catalog-add="${item.id}">В корзину</button>
      </div>
    `;

    card.querySelector('[data-catalog-add]').addEventListener('click', () => {
      addToCart(item.id);
    });

    els.catalogGrid.appendChild(card);
  });
}

function setFilter(filter) {
  state.filter = filter;
  els.filterPills.querySelectorAll('.pill').forEach((pill) => {
    const active = pill.dataset.filter === filter;
    pill.classList.toggle('pill--active', active);
    pill.setAttribute('aria-selected', String(active));
  });
  renderCatalog();
}

// Корзина и промокод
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

function applyPromoCode(rawCode) {
  const normalized = (rawCode || '').trim().toUpperCase();
  if ([PROMO_CODE, 'BDAY20'].includes(normalized)) {
    state.promoApplied = normalized;
    els.promoInput.value = normalized;
    updateCartUI();
    showToast('Применён промокод ' + normalized);
  } else {
    showToast('Попробуйте промокод UMAMI15');
  }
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

      const thumb = item.image
        ? `<img src="${item.image}" alt="${item.name}" />`
        : `<div style="width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:#1a1814;font-size:22px;">${item.emoji || '🥤'}</div>`;

      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        ${thumb}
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

  const rate = state.promoApplied === 'BDAY20' ? 20 : 15;
  const discount = state.promoApplied ? Math.round(subtotal * rate / 100) : 0;
  byId('discountLabel').textContent = 'Скидка ' + rate + '% (' + state.promoApplied + ')';
  const discountedSubtotal = subtotal - discount;
  const freeDeliveryThreshold = Number(deliveryZone.value);
  const fee = discountedSubtotal === 0 || discountedSubtotal >= freeDeliveryThreshold ? 0 : DELIVERY_FEE;
  const bonus = bonusTotals(discountedSubtotal);
  byId('redeemRow').hidden = !bonus.available;
  byId('spendAmount').textContent = bonus.available;
  byId('accrual').hidden = !currentMember() || !subtotal;
  byId('accrual').textContent = 'Начислим за заказ: ' + bonus.earned + ' бонусов';
  const total = discountedSubtotal - bonus.spent + fee;
  const progress = Math.min(100, Math.round((discountedSubtotal / freeDeliveryThreshold) * 100));

  els.discountRow.hidden = !state.promoApplied || subtotal === 0;
  els.cartDiscountAmount.textContent = `−${discount} ₽`;

  els.deliveryProgressFill.style.width = `${progress}%`;
  if (discountedSubtotal >= freeDeliveryThreshold) {
    els.deliveryProgressText.textContent = 'Отлично! Доставка для вас бесплатная';
  } else {
    const left = freeDeliveryThreshold - discountedSubtotal;
    els.deliveryProgressText.textContent = `До бесплатной доставки осталось ${left} ₽`;
  }

  els.cartDeliveryFee.textContent = fee === 0 ? 'Бесплатно' : `${fee} ₽`;
  els.cartTotal.textContent = `${total} ₽`;
  return bonus;
}

function openModal(modal) {
  modal.hidden = false;
  if (modal === els.aiModal && !els.aiSuggestion.childElementCount) runAiChef('до 550 ₽');
}

function closeModal(modal) {
  modal.hidden = true;
}

function runAiChef(promptText) {
  const q = promptText.trim().toLowerCase();
  if (!q) return;

  const infoItem = MENU_ITEMS.find(item => q.includes(item.name.toLowerCase()));
  function answer(title, text) {
    els.aiStatusText.textContent = title;
    els.aiReplyText.textContent = text;
    els.aiSuggestion.innerHTML = '';
    els.aiSuggestion.hidden = true;
  }
  if (/доставк|привез/.test(q)) {
    answer('Доставка по Казани','Центр и набережная — бесплатно от 990 ₽, спальные районы — от 1 290 ₽ после скидки. Ниже порога — 190 ₽. Ориентир по времени — 30–45 минут');
    return;
  }
  if (/кбжу|калори|состав|ингредиент/.test(q)) {
    if (infoItem) answer(infoItem.name, infoItem.description+' Ориентир: '+infoItem.kcal+' · '+infoItem.macros);
    else answer('О каком блюде рассказать?', 'Напишите название из меню, например «Состав Пепперони»');
    return;
  }
  const budgetMatch = q.match(/(?:до|бюджет(?:ом)?|не дороже|не больше)\s*(\d+(?:[ \u00a0]\d{3})*)/u)
    || q.match(/(\d+(?:[ \u00a0]\d{3})*)\s*(?:₽|руб)/u);
  const ceiling = budgetMatch ? Number(budgetMatch[1].replace(/\s/g, '')) : Infinity;
  const noFish = /без\s+(рыб|лосос)|не ем рыбу/u.test(q);
  const noMeat = /без\s+мяса|вегетариан/u.test(q);
  const mild = /неостр|не\s+остр|без\s+остр/u.test(q);
  const tastes = [
    [/компан|комбо|сет/u, item => item.category === 'combo'],
    [/напит|пить|лимонад|морс/u, item => item.category === 'drink'],
    [/горяч/u, item => ['pizza', 'wok'].includes(item.category)],
    [/пицц/u, item => item.category === 'pizza'],
    [/остр/u, item => /остр|спайс/u.test(item.tags.join(' ') + item.name.toLowerCase())],
    [/сыр/u, item => item.id === 'quattro-formaggi'],
    [/вок|лапш|сытн/u, item => item.category === 'wok'],
    [/лосос|рыб/u, item => /лосос/u.test(item.tags.join(' '))],
    [/ролл|суши/u, item => item.category === 'sushi'],
    [/кревет|морепродукт|рис/u, item => item.id === 'tyahan-seafood']
  ];
  const positiveQuery = q.replace(/без\s+(?:рыб\S*|лосос\S*)|не ем рыбу/gu, '');
  const preferences = tastes.filter(([pattern]) => pattern.test(positiveQuery.replace(/неостр\S*|не\s+остр\S*|без\s+остр\S*/gu,'')));
  if (!preferences.length && !budgetMatch && !noFish && !noMeat && !mild && !infoItem) {
    answer('Уточните пожелания','Попробуйте «роллы до 700 ₽», «острое», «состав Пепперони» или нажмите одну из подборок');
    return;
  }
  const picks = MENU_ITEMS.filter(item =>
    (!infoItem || infoItem.id === item.id) && item.price <= ceiling &&
    (!noFish || ['pizza', 'drink'].includes(item.category) || ['wok-chicken', 'funchoza-beef'].includes(item.id)) &&
    (!noMeat || ['quattro-formaggi', 'margarita-gourmet'].includes(item.id)) &&
    (!mild || !item.tags.includes('острое')) &&
    preferences.every(([, matches]) => matches(item))
  ).slice(0, 3);

  els.aiStatusText.textContent = picks.length ? 'Подходит к вашему запросу' : 'Подходящих блюд нет';
  els.aiReplyText.textContent = picks.length ? 'Выберите блюдо, чтобы добавить в корзину' : 'Попробуйте изменить сумму или выбрать другую категорию';
  els.aiSuggestion.hidden = !picks.length;
  els.aiSuggestion.innerHTML = picks.map(item => `
    <div class="ai-option">
      <div><strong>${item.name}</strong><small>${item.weight} · ${item.price} ₽</small></div>
      <button class="gold-outline-btn" data-pick="${item.id}">В корзину</button>
    </div>`).join('');
}

els.aiSuggestion.addEventListener('click', event => {
  const button = event.target.closest('[data-pick]');
  if (!button) return;
  addToCart(button.dataset.pick);
  closeModal(els.aiModal);
});

// События
els.prevBtn.addEventListener('click', () => moveCarousel(-1));
els.nextBtn.addEventListener('click', () => moveCarousel(1));

document.addEventListener('keydown', (e) => {
  if (!document.querySelector('dialog[open]') && els.aiModal.hidden && els.cartModal.hidden && els.deliveryModal.hidden) {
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
  if (Math.abs(diff) > 40) moveCarousel(diff < 0 ? 1 : -1);
}, { passive: true });

window.addEventListener('resize', updateCarouselPositions);

els.filterPills.addEventListener('click', (e) => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  setFilter(state.filter === pill.dataset.filter ? 'all' : pill.dataset.filter);
});

els.searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderCatalog();
});

els.resetFilterBtn.addEventListener('click', () => {
  state.search = '';
  els.searchInput.value = '';
  setFilter('all');
});

// Реактор -> фильтр каталога и скролл
document.querySelectorAll('[data-category-action]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.categoryAction;
    if (action === 'delivery') {
      openModal(els.deliveryModal);
      return;
    }
    setFilter(action);
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });
});

// Промо и быстрые добавления
els.applyPromoBtn.addEventListener('click', () => {
  applyPromoCode(PROMO_CODE);
  openModal(els.cartModal);
});

els.promoApplyBtn.addEventListener('click', () => {
  applyPromoCode(els.promoInput.value);
});

document.querySelectorAll('[data-quick-add]').forEach((btn) => {
  btn.addEventListener('click', () => {
    addToCart(btn.dataset.quickAdd);
  });
});

// Модалки
[els.openAiBtn, els.heroAiBtn, els.contactsAiBtn].forEach((btn) => {
  btn.addEventListener('click', () => openModal(els.aiModal));
});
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

els.aiForm.addEventListener('submit', (e) => {
  e.preventDefault();
  runAiChef(els.aiInput.value);
  els.aiInput.value = '';
});

document.querySelectorAll('[data-ai-prompt]').forEach((chip) => {
  chip.addEventListener('click', () => runAiChef(chip.dataset.aiPrompt));
});

els.cartList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-qty-id]');
  if (!btn) return;
  changeCartQty(btn.dataset.qtyId, Number(btn.dataset.qtyDelta));
});

deliveryZone.addEventListener('change', updateCartUI);

els.checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!Object.keys(state.cart).length) return;
  const bonus = updateCartUI();
  const member = currentMember();
  if (member) {
    member.balance += bonus.earned - bonus.spent;
    storeClub();
    refreshMember();
  }
  byId('redeem').checked = false;
  state.cart = {};
  state.promoApplied = false;
  els.promoInput.value = '';
  updateCartUI();
  closeModal(els.cartModal);
  showToast(member ? 'Демозаказ завершён · начислено ' + bonus.earned + ' бонусов' : 'Демозаказ завершён. Спасибо, что попробовали!');
  els.checkoutForm.reset();
});

const byId = id => document.getElementById(id);
const clubKey = 'umami.demo.club.v1';
function readClub() {
  try {
    const data = JSON.parse(localStorage.getItem(clubKey));
    if (data && data.cards && typeof data.cards === 'object') return data;
  } catch { /* Карта доступна до закрытия страницы, если хранение отключено. */ }
  return { cards: {}, active: null };
}
const clubData = readClub();
function currentMember() { return clubData.cards[clubData.active]; }
function storeClub() {
  try { localStorage.setItem(clubKey, JSON.stringify(clubData)); }
  catch { byId('clubStatus').textContent = 'Браузер разрешает пользоваться картой только до закрытия страницы'; }
}
function refreshMember() {
  const member = currentMember();
  byId('clubGuest').hidden = Boolean(member);
  byId('clubMember').hidden = !member;
  byId('clubButton').textContent = member ? 'Бонусы · ' + member.balance : 'Бонусы / Войти';
  byId('memberId').textContent = member ? clubData.active : '';
  byId('balance').textContent = member ? member.balance : '';
}
function bonusTotals(afterDiscount) {
  const member = currentMember();
  const available = member ? Math.min(member.balance, Math.floor(afterDiscount * 0.30)) : 0;
  const spent = byId('redeem').checked ? available : 0;
  const earned = member ? Math.floor((afterDiscount - spent) * 0.05) : 0;
  return { available, spent, earned };
}
document.querySelectorAll('[data-dialog]').forEach(button => button.addEventListener('click', () => {
  byId(button.dataset.dialog).showModal();
}));
document.querySelectorAll('[data-dismiss]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
const hex = bytes => Array.from(new Uint8Array(bytes), value => value.toString(16).padStart(2,'0')).join('');
async function passwordCheck(password,salt) {
  const key = await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:310000,hash:'SHA-256'},key,256));
}
byId('phoneForm').addEventListener('submit',async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (form.dataset.busy) return;
  let phone = form.elements.phone.value.replace(/[\s()-]/g,'').replace(/^\+/,'');
  if (/^8\d{10}$/.test(phone)) phone = '7'+phone.slice(1);
  if (!/^7\d{10}$/.test(phone)) {
    byId('clubStatus').textContent = 'Введите номер из 11 цифр с +7 или 8';
    form.elements.phone.focus(); return;
  }
  const register = event.submitter?.value === 'register';
  const password = form.elements.password.value;
  form.dataset.busy='1';
  try {
    const phoneKey = hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(phone)));
    const existing = Object.entries(clubData.cards).find(([,member])=>member.phoneKey===phoneKey);
    if (register && existing) { byId('clubStatus').textContent='Карта уже оформлена. Нажмите «Войти по телефону»'; return; }
    if (register) {
      let id;
      do { id = String(10000000 + crypto.getRandomValues(new Uint32Array(1))[0] % 90000000); } while (clubData.cards[id]);
      const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
      const check = await passwordCheck(password,salt);
      clubData.cards[id] = {balance:300,phoneKey,salt,check};
      clubData.active=id;
    } else {
      if (!existing || existing[1].check !== await passwordCheck(password,existing[1].salt)) {
        byId('clubStatus').textContent='Проверьте телефон и пароль'; return;
      }
      clubData.active=existing[0];
    }
    byId('clubStatus').textContent=register?'Карта открыта. Начислено 300 бонусов':'Вы вошли в бонусный клуб';
    storeClub(); refreshMember(); updateCartUI(); form.reset();
  } catch {
    byId('clubStatus').textContent='Браузер не смог открыть карту. Попробуйте открыть файл в Chrome или Edge';
  } finally { delete form.dataset.busy; }
});

byId('login').addEventListener('submit', event => {
  event.preventDefault();
  const id = event.target.elements.card.value.trim();
  if (!Object.hasOwn(clubData.cards,id) || clubData.cards[id].phoneKey) { byId('clubStatus').textContent = 'Карта с таким номером не найдена в этом браузере'; return; }
  clubData.active = id;
  byId('clubStatus').textContent = 'Вы вошли в бонусный клуб';
  storeClub(); refreshMember(); updateCartUI(); event.target.reset();
});
byId('leave').addEventListener('click', () => {
  clubData.active = null;
  byId('redeem').checked = false;
  byId('clubStatus').textContent = 'Вы вышли. Баланс карты сохранён';
  storeClub(); refreshMember(); updateCartUI();
});
byId('redeem').addEventListener('change', updateCartUI);
byId('applyBirthday').addEventListener('click', () => {
  byId('birthday').close(); applyPromoCode('BDAY20'); openModal(els.cartModal);
});
const corpForm = byId('corpForm');
const today = new Date();
corpForm.elements.day.min = [today.getFullYear(), String(today.getMonth()+1).padStart(2,'0'), String(today.getDate()).padStart(2,'0')].join('-');
corpForm.addEventListener('submit', e => {
  e.preventDefault();
  const date = new Date(corpForm.elements.day.value+'T12:00:00').toLocaleDateString('ru-RU');
  const note = corpForm.elements.note.value.trim();
  byId('corpResult').textContent = 'Демозаявка подготовлена на '+date+' · гостей: '+corpForm.elements.guests.value+(note?' · '+note:'')+'. В ресторан ничего не отправлено';
});
document.querySelectorAll('[data-footer-filter]').forEach(link => link.addEventListener('click', () => {
  state.search = ''; els.searchInput.value = ''; setFilter(link.dataset.footerFilter);
}));
function animateFacts() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-count]').forEach(node => {
    const target = Number(node.dataset.count);
    const final = node.textContent;
    const start = performance.now();
    function draw(now) {
      const t = Math.min(1,(now-start)/820);
      if (t >= 1) { node.textContent = final; return; }
      const value = target * (1-(1-t)**3);
      if (target === 2021) { node.textContent = String(2015+Math.round(6*(1-(1-t)**3))); }
      else if (target === 4.9) { node.textContent = value.toFixed(1).replace('.',',')+' ★'; }
      else { node.textContent = Math.round(value).toLocaleString('ru-RU')+(target===35?' мин':''); }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  });
}
animateFacts();
refreshMember();

// Старт
els.statCount.textContent = String(MENU_ITEMS.length);
renderCarousel();
renderCatalog();
updateCartUI();
