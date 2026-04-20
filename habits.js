// Модуль управления привычками

function addHabit() {
    const input = document.getElementById('habitInput');
    const name = input.value.trim();
    if (!name) {
        alert('❌ Введите название привычки!');
        return false;
    }
    let exists = false;
    for (let i = 0; i < habits.length; i++) {
        if (habits[i].name.toLowerCase() === name.toLowerCase()) {
            exists = true;
            break;
        }
    }
    if (exists) {
        alert('❌ Такая привычка уже существует!');
        return false;
    }
    const newHabit = {
        id: Date.now().toString(),
        name: name,
        completedDates: []
    };
    habits.push(newHabit);
    saveData();
    input.value = '';
    const hint = document.querySelector('.hint');
    if (hint) {
        const originalText = hint.textContent;
        hint.style.color = '#27805b';
        hint.textContent = '✓ Привычка успешно добавлена!';
        setTimeout(function() {
            hint.style.color = '#8a9aaa';
            hint.textContent = originalText;
        }, 2000);
    }
    const tabList = document.getElementById('tabList');
    if (tabList && tabList.classList.contains('active')) {
        if (typeof renderHabitsList === 'function') {
            renderHabitsList();
        }
    }
    return true;
}

function resetAllStats() {
    if (confirm('Сбросить все отметки выполнения за все дни?')) {
        for (let i = 0; i < habits.length; i++) {
            habits[i].completedDates = [];
        }
        saveData();
        if (typeof renderHabitsList === 'function') {
            renderHabitsList();
        }
        alert('✅ Статистика сброшена');
    }
}