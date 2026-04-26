const toggle = document.querySelector('.menu-toggle') as HTMLButtonElement;
const nav = document.querySelector('.nav') as HTMLElement;

toggle.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

type NewsItem = {
    title: string;
    text: string;
    date: string;
};

const news: NewsItem[] = [
    {
        title: "Začíná nová sezóna",
        text: "Tréninky budou probíhat každé pondělí a středu.",
        date: "2026-04-01"
    },
    {
        title: "Turnaj mládeže",
        text: "Zveme všechny hráče na jarní turnaj.",
        date: "2026-03-20"
    }
];

const newsList = document.getElementById("newsList");

if (newsList) {
    news.forEach(item => {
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

type Contact = {
    name: string;
    role: string;
    email?: string;
    phone?: string;
};

const contacts: Contact[] = [
    {
        name: "Jan Novák",
        role: "Hlavní trenér",
        email: "trenér@klub.cz",
        phone: "+420 123 456 789"
    },
    {
        name: "Petra Svobodová",
        role: "Vedoucí mládeže",
        email: "mladez@klub.cz"
    }
];

const contactList = document.getElementById("contactList");

if (contactList) {
    contacts.forEach(c => {
        const div = document.createElement("div");
        div.className = "contact-item";

        div.innerHTML = `
            <div class="name">${c.name}</div>
            <div class="role">${c.role}</div>
            <div class="info">
                ${c.email ? `<div>📧 <a href="mailto:${c.email}">${c.email}</a></div>` : ""}
                ${c.phone ? `<div>📱 <a href="tel:${c.phone}">${c.phone}</a></div>` : ""}
            </div>
        `;

        contactList.appendChild(div);
    });
}
