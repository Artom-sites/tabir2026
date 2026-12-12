// Camp 2027 public copy. Loaded after the main site script.
(() => {
    const changes = {
    "ua": {
        "register.closed.message": "Реєстрація тривала до 25 грудня 2026 року включно.",
        "register.closed.title": "Реєстрацію закрито",
        "page.title": "Зимовий табір 2027 для сімейних пар церкви Харзевінкель",
        "hero.title": "Зимовий табір<br><em>для сімейних пар церкви Харзевінкель</em>",
        "hero.subtitle": "Християнський табір для сімейних пар церкви Харзевінкель. Лижі, спорт, тренінги та духовне зростання разом.",
        "about.lead": "Чотири дні в горах, щоб провести час разом як сім’я, навчитися новому й поспілкуватися з іншими сімейними парами.",
        "features.activities.desc": "Більярд, боулінг, волейбол та настільні ігри.",
        "included.entertainment": "Дозвілля та спілкування",
        "faq.q1.answer": "Поїхати можуть усі сімейні пари церкви в Харзевінкелі.",
        "faq.q6.answer": "Катання на лижах, більярд, боулінг, волейбол і настільні ігри. Вечорами спільний час, співи та спілкування.",
        "footer.copyright": "© 2027 Зимовий табір церкви Харзевінкель",
        "hero.dates": "З 18 січня 2027",
        "hero.couples": "до 30 учасників",
        "program.startDate": "18 січня",
        "program.day1.title": "День 1: заїзд та знайомство",
        "program.day2.title": "День 2: лижі та тренінги",
        "program.day3.title": "День 3: активності та відпочинок",
        "program.day4.title": "День 4: підсумки та виїзд",
        "speaker.speaker1.name": "Віктор Гомон",
        "speaker.speaker1.topic1": "Віхи історії",
        "speaker.speaker2.name": "Віталій Єрьоменко",
        "speaker.speaker2.topic1": "Авраам і Сара",
        "faq.linen": {
            "question": "Чи потрібно брати постільну білизну із собою?",
            "answer": "Так, постільну білизну потрібно взяти із собою."
        },
        "faq.q5.answer": "Вартість участі: <del>500 €</del> <strong>300 €</strong>. Знижка 200 €. Місце вважається заброньованим лише після повної оплати.",
        "register.subtitle": "Вартість участі: <del>500 €</del> <strong>300 €</strong>. Знижка 200 €. Реєстрація до <strong>25 грудня 2026 року включно</strong>. До 30 учасників. Місце вважається заброньованим лише після повної оплати.",
        "register.note": "Подання заявки не гарантує місця.",
        "register.success.message": "Заявку отримано. Місце вважається заброньованим лише після повної оплати.",
        "modals.calendar.text": "Початок табору: 18 січня 2027"
    },
    "ru": {
        "register.closed.message": "Регистрация была открыта до 25 декабря 2026 года включительно.",
        "register.closed.title": "Регистрация закрыта",
        "page.title": "Зимний лагерь 2027 для супружеских пар церкви в Харзевинкеле",
        "hero.title": "Зимний лагерь<br><em>для супружеских пар церкви в Харзевинкеле</em>",
        "hero.subtitle": "Христианский лагерь для супружеских пар церкви в Харзевинкеле. Лыжи, спорт, тренинги и духовный рост вместе.",
        "about.lead": "Четыре дня в горах, чтобы провести время вместе как семья, узнать новое и пообщаться с другими супружескими парами.",
        "features.activities.desc": "Бильярд, боулинг, волейбол и настольные игры.",
        "included.entertainment": "Досуг и общение",
        "faq.q1.answer": "Поехать могут все супружеские пары церкви в Харзевинкеле.",
        "faq.q6.answer": "Катание на лыжах, бильярд, боулинг, волейбол и настольные игры. По вечерам общение и совместное пение.",
        "footer.copyright": "© 2027 Зимний лагерь церкви в Харзевинкеле",
        "hero.dates": "С 18 января 2027",
        "hero.couples": "до 30 участников",
        "program.startDate": "18 января",
        "program.day1.title": "День 1: заезд и знакомство",
        "program.day2.title": "День 2: лыжи и тренинг",
        "program.day3.title": "День 3: активности и отдых",
        "program.day4.title": "День 4: итоги и выезд",
        "speaker.speaker1.name": "Виктор Гомон",
        "speaker.speaker1.topic1": "Вехи истории",
        "speaker.speaker2.name": "Виталий Ерёменко",
        "speaker.speaker2.topic1": "Авраам и Сарра",
        "faq.linen": {
            "question": "Нужно ли брать с собой постельное бельё?",
            "answer": "Да, постельное бельё нужно взять с собой."
        },
        "faq.q5.answer": "Стоимость участия: <del>500 €</del> <strong>300 €</strong>. Скидка 200 €. Место считается забронированным только после полной оплаты.",
        "register.subtitle": "Стоимость участия: <del>500 €</del> <strong>300 €</strong>. Скидка 200 €. Регистрация до <strong>25 декабря 2026 года включительно</strong>. До 30 участников. Место считается забронированным только после полной оплаты.",
        "register.note": "Подача заявки не гарантирует место.",
        "register.success.message": "Заявка получена. Место считается забронированным только после полной оплаты.",
        "modals.calendar.text": "Начало лагеря: 18 января 2027"
    }
};
    for (const [lang, entries] of Object.entries(changes)) {
        for (const [path, value] of Object.entries(entries)) {
            const parts = path.split('.');
            const leaf = parts.pop();
            const section = parts.reduce((obj, key) => obj[key], translations[lang]);
            section[leaf] = value;
        }
    }
})();

;(() => {
    const closesAt = Date.parse('2026-12-26T00:00:00+01:00');
    const originalInit = initRegistrationForm;
    initRegistrationForm = function () {
        const form = document.getElementById('registrationForm');
        if (!form) return originalInit();
        const close = () => {
            if (form.dataset.campClosed === 'true') return;
            form.dataset.campClosed = 'true';
            form.innerHTML = '<div class="registration-closed"><h3 data-i18n="register.closed.title"></h3><p data-i18n="register.closed.message"></p></div>';
            updateLanguage(currentLang);
        };
        const remaining = () => closesAt - Date.now();
        form.addEventListener('submit', event => {
            if (remaining() > 0) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            close();
        }, true);
        if (remaining() <= 0) { close(); return; }
        originalInit();
        const check = () => {
            const ms = remaining();
            if (ms <= 0) close();
            else setTimeout(check, Math.min(ms, 2147483647));
        };
        check();
    };
})();
