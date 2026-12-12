// Camp 2027 public copy. Loaded after the main site script.
(() => {
    const changes = {
    "ua": {
        "hero.dates": "З 18 січня 2027",
        "hero.couples": "до 37 учасників",
        "program.startDate": "18 січня",
        "program.day1.title": "День 1: заїзд та знайомство",
        "program.day2.title": "День 2: лижі та тренінги",
        "program.day3.title": "День 3: активності та відпочинок",
        "program.day4.title": "День 4: підсумки та виїзд",
        "speaker.speaker1.name": "Віталій Гомун",
        "speaker.speaker1.topic1": "Віхи історії",
        "speaker.speaker2.name": "Віталій Єрьоменко",
        "speaker.speaker2.topic1": "Авраам і Сара",
        "faq.linen": {
            "question": "Чи потрібно брати постільну білизну із собою?",
            "answer": "Так, постільну білизну потрібно взяти із собою."
        },
        "faq.q5.answer": "Вартість участі: <strong>300 €</strong>. Місце вважається заброньованим лише після повної оплати.",
        "register.subtitle": "Вартість участі: 300 €. До 37 учасників. Місце вважається заброньованим лише після повної оплати.",
        "register.note": "Подання заявки не гарантує місця.",
        "register.success.message": "Заявку отримано. Місце вважається заброньованим лише після повної оплати.",
        "modals.calendar.text": "Початок табору: 18 січня 2027"
    },
    "ru": {
        "hero.dates": "С 18 января 2027",
        "hero.couples": "до 37 участников",
        "program.startDate": "18 января",
        "program.day1.title": "День 1: заезд и знакомство",
        "program.day2.title": "День 2: лыжи и тренинг",
        "program.day3.title": "День 3: активности и отдых",
        "program.day4.title": "День 4: итоги и выезд",
        "speaker.speaker1.name": "Виталий Гомун",
        "speaker.speaker1.topic1": "Вехи истории",
        "speaker.speaker2.name": "Виталий Ерёменко",
        "speaker.speaker2.topic1": "Авраам и Сарра",
        "faq.linen": {
            "question": "Нужно ли брать с собой постельное бельё?",
            "answer": "Да, постельное бельё нужно взять с собой."
        },
        "faq.q5.answer": "Стоимость участия: <strong>300 €</strong>. Место считается забронированным только после полной оплаты.",
        "register.subtitle": "Стоимость участия: 300 €. До 37 участников. Место считается забронированным только после полной оплаты.",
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
