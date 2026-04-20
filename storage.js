// Модуль хранения данных

const STORAGE_KEY = 'habits_app';
let habits = [];

function loadData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        habits = JSON.parse(saved);
    } else {
        habits = [
            { id: '1', name: 'Прогулка', completedDates: [] },
            { id: '2', name: 'Контрастный душ', completedDates: [] },
            { id: '3', name: '20 страниц книги', completedDates: [] },
            { id: '4', name: 'Утро без телефона', completedDates: [] },
            { id: '5', name: 'Тренировка', completedDates: [] },
            { id: '6', name: 'Кушать фрукты', completedDates: [] }
        ];
    }
    saveData();
}

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    if (typeof updateSidebarStats === 'function') {
        updateSidebarStats();
    }
}

function updateSidebarStats() {
    let bestStreak = 0;
    for (let i = 0; i < habits.length; i++) {
        const s = getStreak(habits[i].completedDates);
        if (s > bestStreak) bestStreak = s;
    }
    const bestSpan = document.getElementById('bestStreak');
    const totalSpan = document.getElementById('totalCount');
    if (bestSpan) bestSpan.textContent = bestStreak;
    if (totalSpan) totalSpan.textContent = habits.length;
}