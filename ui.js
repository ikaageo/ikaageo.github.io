// Модуль отрисовки интерфейса

function renderHabitsList() {
    const container = document.getElementById('habitsContainer');
    if (!container) return;
    if (!habits.length) {
        container.innerHTML = '<div class="empty">✨ Нет привычек. Добавьте первую!</div>';
        return;
    }
    
    const monthCalendar = getMonthCalendar();
    const monthDates = getMonthDates();
    const last30Days = getLast30Days();
    const daysInMonth = monthDates.length;
    
    const weeks = [];
    for (let i = 0; i < monthCalendar.length; i += 7) {
        weeks.push(monthCalendar.slice(i, i + 7));
    }
    
    let html = '';
    for (let h = 0; h < habits.length; h++) {
        const habit = habits[h];
        const monthPercent = getPercent(habit.completedDates, monthDates);
        const last30Percent = getPercent(habit.completedDates, last30Days);
        const streak = getStreak(habit.completedDates);
        
        let weeksHtml = '';
        for (let w = 0; w < weeks.length; w++) {
            const week = weeks[w];
            let daysHtml = '';
            for (let d = 0; d < week.length; d++) {
                const date = week[d];
                if (date === null) {
                    daysHtml += '<div class="day empty-day"></div>';
                } else {
                    const isDone = habit.completedDates.includes(date);
                    const dayNum = parseInt(date.split('-')[2], 10);
                    daysHtml += '<div class="day ' + (isDone ? 'completed' : '') + '" data-id="' + habit.id + '" data-date="' + date + '">' + dayNum + '</div>';
                }
            }
            weeksHtml += '<div class="week-block"><div class="days-grid">' + daysHtml + '</div></div>';
        }
        
        let weekdaysHtml = '<div class="weekday-names">';
        for (let i = 0; i < WEEKDAYS.length; i++) {
            weekdaysHtml += '<div class="weekday-name">' + WEEKDAYS[i] + '</div>';
        }
        weekdaysHtml += '</div>';
        
        html += '<div class="habit-card">';
        html += '<div class="habit-header">';
        html += '<div class="habit-name">' + escapeHtml(habit.name) + '</div>';
        html += '<div class="habit-stats">';
        html += '<span>🔥 ' + streak + ' дн.</span>';
        html += '<span>📆 Месяц: ' + monthPercent + '% (' + daysInMonth + ' дн.)</span>';
        html += '<span>✅ Всего: ' + habit.completedDates.length + '</span>';
        html += '</div></div>';
        html += '<div class="month-calendar">' + weeksHtml + weekdaysHtml + '</div>';
        html += '<div class="habit-actions">';
        html += '<button class="edit-btn" data-id="' + habit.id + '">✏️ Редактировать</button>';
        html += '</div></div>';
    }
    container.innerHTML = html;
    
    const days = document.querySelectorAll('.day:not(.empty-day)');
    for (let i = 0; i < days.length; i++) {
        days[i].addEventListener('click', function(e) {
            e.stopPropagation();
            const id = this.getAttribute('data-id');
            const date = this.getAttribute('data-date');
            let habit = null;
            for (let j = 0; j < habits.length; j++) {
                if (habits[j].id === id) {
                    habit = habits[j];
                    break;
                }
            }
            if (habit) {
                const index = habit.completedDates.indexOf(date);
                if (index === -1) {
                    habit.completedDates.push(date);
                } else {
                    habit.completedDates.splice(index, 1);
                }
                saveData();
                renderHabitsList();
                updateSidebarStats();
            }
        });
    }
    
    const editBtns = document.querySelectorAll('.edit-btn');
    for (let i = 0; i < editBtns.length; i++) {
        editBtns[i].addEventListener('click', function(e) {
            const id = this.getAttribute('data-id');
            if (typeof openModal === 'function') {
                openModal(id);
            }
        });
    }
}

function switchTab(tab) {
    const tabNew = document.getElementById('tabNew');
    const tabList = document.getElementById('tabList');
    const btnNew = document.querySelector('[data-tab="new"]');
    const btnList = document.querySelector('[data-tab="list"]');
    const title = document.getElementById('pageTitle');
    if (tab === 'new') {
        if (tabNew) tabNew.classList.add('active');
        if (tabList) tabList.classList.remove('active');
        if (btnNew) btnNew.classList.add('active');
        if (btnList) btnList.classList.remove('active');
        if (title) title.textContent = 'Новая привычка';
    } else {
        if (tabList) tabList.classList.add('active');
        if (tabNew) tabNew.classList.remove('active');
        if (btnList) btnList.classList.add('active');
        if (btnNew) btnNew.classList.remove('active');
        if (title) title.textContent = 'Мои привычки';
        renderHabitsList();
    }
}

function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}