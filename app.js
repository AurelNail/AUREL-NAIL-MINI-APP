
const app = document.querySelector(".app");

const homeContent = app.innerHTML;

const services = [
  ["Наращивание S", "1 400 ₽ · 2 часа"],
  ["Наращивание M", "1 600 ₽ · 2,5 часа"],
  ["Наращивание L", "1 800 ₽ · 3 часа"],
  ["Наращивание XL", "2 000 ₽ · 3 часа"],
  ["Маникюр без покрытия", "700 ₽ · 1 час"],
  ["Маникюр + однотон", "1 200 ₽ · 2 часа"],
  ["Наклейки на все ногти", "200 ₽ · 5 минут"],
  ["Наклейка на 1 ноготь", "25 ₽ · 5 минут"],
  ["Френч на все ногти", "350 ₽ · 1 час"],
  ["Френч на 1 ноготь", "50 ₽ · 15 минут"],
  ["Втирка на все ногти", "350 ₽ · 20 минут"],
  ["Втирка на 1 ноготь", "50 ₽ · 2 минуты"],
  ["Рисунок от руки", "200 ₽ · 30 минут"]
];

function showHome() {
  app.innerHTML = homeContent;
  bindHomeButtons();
}


function showServices() {
  alert("Новая версия showServices работает");
  let selectedService = null;

  app.innerHTML = `
    <header class="header">
      <div class="logo">AUREL</div>
      <div class="subtitle">N A I L &nbsp; S T U D I O</div>
    </header>

    <div class="divider"></div>

    <h1 class="welcome">Выберите процедуру 🤍</h1>
    <p class="description">Нажмите на услугу, которая вам нравится</p>

    <div class="menu">
      ${services.map((service, index) => `
        <button class="menu-button service-option" data-index="${index}">
          ✧ ${service[0]}
          <span>${service[1]}</span>
        </button>
      `).join("")}
    </div>

    <div id="selected-info" class="description" style="margin-top:24px">
      Выберите процедуру
    </div>

    <button class="primary-button" id="continue-booking" disabled>
      Продолжить запись
    </button>

    <button class="menu-button back-button" style="margin-top:12px">
      ← На главную
    </button>
  `;

  app.querySelectorAll(".service-option").forEach(button => {
    button.onclick = () => {
      selectedService = services[Number(button.dataset.index)];

      app.querySelectorAll(".service-option").forEach(item => {
        item.style.borderColor = "#eadbd5";
        item.style.background = "#ffffff";
      });

      button.style.borderColor = "#c99596";
      button.style.background = "#f5e9e5";

     app.querySelectorAll(".service-option").forEach(button => {
  button.onclick = () => {
    selectedService = services[Number(button.dataset.index)];

    app.innerHTML = `
      <header class="header">
        <div class="logo">AUREL</div>
        <div class="subtitle">N A I L &nbsp; S T U D I O</div>
      </header>

      <div class="divider"></div>

      <h1 class="welcome">${selectedService[0]} 🤍</h1>

      <p class="description">
        Стоимость: ${selectedService[1]}
      </p>

      <button class="primary-button choose-service">
        Выбрать эту процедуру
      </button>

      <button class="menu-button back-button" style="margin-top:12px">
        ← К списку процедур
      </button>
    `;

    app.querySelector(".choose-service").onclick = () => {
      showSimplePage(
        "Выбор даты",
        `Ваша процедура: ${selectedService[0]} 🤍`
      );
    };

    app.querySelector(".back-button").onclick = showServices;
  };
});

  app.querySelector("#continue-booking").onclick = () => {
    if (!selectedService) return;

    showSimplePage(
      "Выбор даты",
      `Ваша процедура: ${selectedService[0]}. Скоро здесь появится календарь записи 🤍`
    );
  };

  app.querySelector(".back-button").onclick = showHome;
}


function showGallery() {
  showSimplePage("Галерея работ", "Здесь скоро появятся наши работы 🤍");
}


function showBookings() {
  showSimplePage("Мои записи", "Здесь будут отображаться ваши записи 🤍");
}

function showContacts() {
  showSimplePage("Контакты", "Нижнекамск, ул. Строителей, д. 19");
}

function showSimplePage(title, description) {
  app.innerHTML = `
    <header class="header">
      <div class="logo">AUREL</div>
      <div class="subtitle">N A I L &nbsp; S T U D I O</div>
    </header>
    <div class="divider"></div>
    <h1 class="welcome">${title}</h1>
    <p class="description">${description}</p>
    <button class="primary-button back-button">← На главную</button>
  `;
  app.querySelector(".back-button").onclick = showHome;
}

function bindHomeButtons() {
  const buttons = app.querySelectorAll(".menu-button");
  buttons[0].onclick = showServices;
  buttons[1].onclick = showGallery;
  buttons[2].onclick = showBookings;
  buttons[3].onclick = showContacts;
  app.querySelector(".primary-button").onclick = showServices;
}

bindHomeButtons();
