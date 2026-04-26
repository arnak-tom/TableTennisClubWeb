"use strict";
(() => {
  // src/ts/main.ts
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");
  toggle.addEventListener("click", () => {
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  });
  var news = [
    {
      title: "Za\u010D\xEDn\xE1 nov\xE1 sez\xF3na",
      text: "Tr\xE9ninky budou prob\xEDhat ka\u017Ed\xE9 pond\u011Bl\xED a st\u0159edu.",
      date: "2026-04-01"
    },
    {
      title: "Turnaj ml\xE1de\u017Ee",
      text: "Zveme v\u0161echny hr\xE1\u010De na jarn\xED turnaj.",
      date: "2026-03-20"
    }
  ];
  var newsList = document.getElementById("newsList");
  if (newsList) {
    news.forEach((item) => {
      const div = document.createElement("div");
      div.className = "news-item";
      div.innerHTML = `
            <div class="date">${item.date}</div>
            <div class="title">${item.title}</div>
            <div class="text">${item.text}</div>
        `;
      newsList.appendChild(div);
    });
  }
  var contacts = [
    {
      name: "Jan Nov\xE1k",
      role: "Hlavn\xED tren\xE9r",
      email: "tren\xE9r@klub.cz",
      phone: "+420 123 456 789"
    },
    {
      name: "Petra Svobodov\xE1",
      role: "Vedouc\xED ml\xE1de\u017Ee",
      email: "mladez@klub.cz"
    }
  ];
  var contactList = document.getElementById("contactList");
  if (contactList) {
    contacts.forEach((c) => {
      const div = document.createElement("div");
      div.className = "contact-item";
      div.innerHTML = `
            <div class="name">${c.name}</div>
            <div class="role">${c.role}</div>
            <div class="info">
                ${c.email ? `<div>\u{1F4E7} <a href="mailto:${c.email}">${c.email}</a></div>` : ""}
                ${c.phone ? `<div>\u{1F4F1} <a href="tel:${c.phone}">${c.phone}</a></div>` : ""}
            </div>
        `;
      contactList.appendChild(div);
    });
  }
})();
