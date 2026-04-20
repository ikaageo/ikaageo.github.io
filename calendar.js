// Модуль работы с календарём и датами

function getMonthCalendar() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    
    const firstDayOfMonth = new Date(year, month, 1, 12, 0, 0);
    const daysInMonth = new Date(year, month + 1, 0, 12, 0, 0).getDate();
    
    let firstDayWeekday = firstDayOfMonth.getDay();
    
    let emptyCells;
    if (firstDayWeekday === 0) {
        emptyCells = 6;
    } else {
        emptyCells = firstDayWeekday - 1;
    }
    
    const calendarDays = [];
    
    for (let i = 0; i < emptyCells; i++) {
        calendarDays.push(null);
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
        const date = new Date(year, month, i, 12, 0, 0);
        const yearStr = date.getFullYear();
        const monthStr = String(date.getMonth() + 1).padStart(2, '0');
        const dayStr = String(date.getDate()).padStart(2, '0');
        const dateStr = yearStr + '-' + monthStr + '-' + dayStr;
        calendarDays.push(dateStr);
    }
    
    while (calendarDays.length < 42) {
        calendarDays.push(null);
    }
    
    return calendarDays;
}

function getMonthDates() {
    const calendar = getMonthCalendar();
    const result = [];
    for (let i = 0; i < calendar.length; i++) {
        if (calendar[i] !== null) {
            result.push(calendar[i]);
        }
    }
    return result;
}

function getLast30Days() {
    const dates = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        dates.push(year + '-' + month + '-' + day);
    }
    return dates;
}

function getStreak(completedDates) {
    if (!completedDates.length) return 0;
    const sorted = [...completedDates].sort();
    let streak = 1;
    let maxStreak = 1;
    for (let i = 1; i < sorted.length; i++) {
        const prev = new Date(sorted[i-1]);
        const curr = new Date(sorted[i]);
        const diff = (curr - prev) / (1000 * 60 * 60 * 24);
        if (diff === 1) {
            streak++;
            if (streak > maxStreak) maxStreak = streak;
        } else {
            streak = 1;
        }
    }
    return maxStreak;
}

function getPercent(completedDates, dateArray) {
    if (!dateArray.length) return 0;
    let count = 0;
    for (let i = 0; i < dateArray.length; i++) {
        if (completedDates.includes(dateArray[i])) {
            count++;
        }
    }
    return Math.round((count / dateArray.length) * 100);
}

function setCurrentDate() {
    const now = new Date();
    const dateElem = document.getElementById('currentDate');
    if (dateElem) {
        dateElem.textContent = now.toLocaleDateString('ru-RU', {
            day: 'numeric', month: 'long', year: 'numeric'
        });
    }
}

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];