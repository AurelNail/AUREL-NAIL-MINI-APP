
const app = document.querySelector(".app");
const API_URL = "https://aurelnailbot-production.up.railway.app";
const homeContent = app.innerHTML;

const services = [
  ["s", "Наращивание S", "1 400 ₽ · 2 часа"],
  ["m", "Наращивание M", "1 600 ₽ · 2,5 часа"],
  ["l", "Наращивание L", "1 800 ₽ · 3 часа"],
  ["xl", "Наращивание XL", "2 000 ₽ · 3 часа"],
  ["manicure", "Маникюр без покрытия", "700 ₽ · 1 час"],
  ["color", "Маникюр + однотон", "1 200 ₽ · 2 часа"],
  ["stickers_all", "Наклейки на все ногти", "200 ₽ · 5 минут"],
  ["stickers_one", "Наклейка на 1 ноготь", "25 ₽ · 5 минут"],
  ["french_all", "Френч на все ногти", "350 ₽ · 1 час"],
  ["french_one", "Френч на 1 ноготь", "50 ₽ · 15 минут"],
  ["rub_all", "Втирка на все ногти", "350 ₽ · 20 минут"],
  ["rub_one", "Втирка на 1 ноготь", "50 ₽ · 2 минуты"],
  ["drawing", "Рисунок от руки", "200 ₽ · 30 минут"]
];

function showHome() {
  app.innerHTML = homeContent;
  bindHomeButtons();
}



function showServices() {
  let selectedService = null;

  app.innerHTML = `
    <header class="header">
      <div class="logo">AUREL</div>
      <div class="subtitle">N A I L &nbsp; S T U D I O</div>
    </header>

    <div class="divider"></div>

    <h1 class="welcome">Услуги и цены 🤍</h1>
    <p class="description">Выберите процедуру</p>

  <div class="menu">
  ${services.map((service, index) => `
    <button class="menu-button service-option" data-index="${index}">
      ✧ ${service[1]}
      <span>${service[2]}</span>
    </button>
  `).join("")}
</div>

    <button class="menu-button back-button" style="margin-top:12px">
      ← На главную
    </button>
  `;

  app.querySelectorAll(".service-option").forEach(button => {
    button.onclick = () => {
      selectedService = services[Number(button.dataset.index)];

      app.innerHTML = `
        <header class="header">
          <div class="logo">AUREL</div>
          <div class="subtitle">N A I L &nbsp; S T U D I O</div>
        </header>

        <div class="divider"></div>

        <h1 class="welcome">${selectedService[1]} 🤍</h1>

        <p class="description">
          Стоимость и длительность: ${selectedService[2]}
        </p>

        <button class="primary-button choose-service">
          Выбрать эту процедуру
        </button>

        <button class="menu-button back-button" style="margin-top:12px">
          ← К списку процедур
        </button>
      `;

      app.querySelector(".choose-service").onclick = () => {
  showCalendar(selectedService);
};

      app.querySelector(".back-button").onclick = showServices;
    };
  });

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

function showCustomerForm(service, date, time) {
  
  app.innerHTML = `
    <header class="header">
      <div class="logo">AUREL</div>
      <div class="subtitle">N A I L &nbsp; S T U D I O</div>
    </header>

    <div class="divider"></div>

    <h1 class="welcome">Ваши данные 🤍</h1>
    <p class="description">Заполните данные для записи</p>

    <div class="menu">
      <input
        id="client-name"
        type="text"
        placeholder="Ваше имя"
      >

      <input
        id="client-phone"
        type="tel"
        placeholder="Номер телефона"
      >
    </div>

    <button class="primary-button" id="send-booking">
      Отправить заявку
    </button>

    <button class="menu-button back-button" style="margin-top:12px">
      ← Назад
    </button>
  `;

  app.querySelector("#send-booking").onclick = async () => {
  const name = app.querySelector("#client-name").value.trim();
  const phone = app.querySelector("#client-phone").value.trim();
  const button = app.querySelector("#send-booking");

  if (!name || !phone) {
    alert("Заполните имя и телефон");
    return;
  }

  button.disabled = true;
  button.textContent = "Отправляем заявку...";

  try {
    const response = await fetch(`${API_URL}/api/web-booking`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        serviceId: service[0],
        date: date,
        time: time,
        name: name,
        phone: phone
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Не удалось отправить заявку");
    }

    showSimplePage(
      "Заявка отправлена 🤍",
      `Имя: ${name}<br>Телефон: ${phone}<br>Услуга: ${service[1]}<br>Дата: ${date}<br>Время: ${time}<br><br>Ожидайте подтверждения мастера 💗`
    );

  } catch (error) {
    alert(error.message);
    button.disabled = false;
    button.textContent = "Отправить заявку";
  }
};

  app.querySelector(".back-button").onclick = showServices;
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


function showCalendar(selectedService) {
  const today = new Date();
  let selectedDate = null;
  let selectedTime = null;

  const dates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return {
      value: `${year}-${month}-${day}`,
      label: date.toLocaleDateString("ru-RU", {
        weekday: "short",
        day: "numeric",
        month: "short"
      })
    };
  });

  app.innerHTML = `
    <header class="header">
      <div class="logo">AUREL</div>
      <div class="subtitle">N A I L &nbsp; S T U D I O</div>
    </header>

    <div class="divider"></div>
    <h1 class="welcome">Выберите дату 🤍</h1>
   <p class="description">${selectedService[1]}</p>

    <div class="menu">
      ${dates.map(date => `
        <button class="menu-button date-option" data-date="${date.value}">
          ✧ ${date.label}
        </button>
      `).join("")}
    </div>

    <div id="date-info" class="description">
      Выберите удобный день
    </div>

    <button class="menu-button back-button">
      ← Назад к процедуре
    </button>
  `;

  app.querySelectorAll(".date-option").forEach(button => {
  button.onclick = async () => {
    selectedDate = button.dataset.date;
    selectedTime = null;

    app.querySelectorAll(".date-option").forEach(item => {
      item.style.background = "#ffffff";
      item.style.borderColor = "#eadbd5";
    });

    button.style.background = "#f5e9e5";
    button.style.borderColor = "#c99596";

    const dateInfo = app.querySelector("#date-info");
    dateInfo.innerHTML = `
      Выбрана дата: ${button.textContent.trim()}
      <div style="margin-top:20px">
        <h3>Свободное время 🤍</h3>
        <div class="menu" id="time-slots">Загружаем время...</div>
        <button class="primary-button" id="continue-booking" style="margin-top:16px; display:none">
          Продолжить
        </button>
      </div>
    `;

    try {
      const response = await fetch(
        `${API_URL}/api/available-slots?date=${selectedDate}&serviceId=${selectedService[0]}`
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Не удалось загрузить время");
      }

      const timeSlots = app.querySelector("#time-slots");

      if (!result.slots || result.slots.length === 0) {
        timeSlots.textContent = "На эту дату свободного времени нет 🤍";
        return;
      }

      timeSlots.innerHTML = result.slots.map(time => `
        <button class="menu-button time-option" data-time="${time}">
          ${time}
        </button>
      `).join("");

      app.querySelectorAll(".time-option").forEach(timeButton => {
        timeButton.onclick = () => {
          selectedTime = timeButton.dataset.time;

          app.querySelectorAll(".time-option").forEach(item => {
            item.style.background = "#ffffff";
            item.style.borderColor = "#eadbd5";
          });

          timeButton.style.background = "#f5e9e5";
          timeButton.style.borderColor = "#c99596";

          const continueButton = app.querySelector("#continue-booking");
          continueButton.style.display = "block";

          continueButton.onclick = () => {
            showCustomerForm(selectedService, selectedDate, selectedTime);
          };
        };
      });

    } catch (error) {
      app.querySelector("#time-slots").textContent = error.message;
    }
  };
});
  app.querySelector(".back-button").onclick = showServices;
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
