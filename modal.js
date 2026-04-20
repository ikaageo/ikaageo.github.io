// Модуль модального окна

let currentEditId = null;

function openModal(id) {
    currentEditId = id;
    let habit = null;
    for (let i = 0; i < habits.length; i++) {
        if (habits[i].id === id) {
            habit = habits[i];
            break;
        }
    }
    if (habit) {
        document.getElementById('editInput').value = habit.name;
        document.getElementById('modal').style.display = 'flex';
    }
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
    currentEditId = null;
}

function editHabit() {
    const newName = document.getElementById('editInput').value.trim();
    if (!newName) {
        alert('Название не может быть пустым');
        return;
    }
    let habit = null;
    for (let i = 0; i < habits.length; i++) {
        if (habits[i].id === currentEditId) {
            habit = habits[i];
            break;
        }
    }
    if (habit) {
        habit.name = newName;
        saveData();
        if (typeof renderHabitsList === 'function') {
            renderHabitsList();
        }
        closeModal();
    }
}

function deleteCurrentHabit() {
    if (confirm('Удалить привычку навсегда?')) {
        const newHabits = [];
        for (let i = 0; i < habits.length; i++) {
            if (habits[i].id !== currentEditId) {
                newHabits.push(habits[i]);
            }
        }
        habits = newHabits;
        saveData();
        if (typeof renderHabitsList === 'function') {
            renderHabitsList();
        }
        closeModal();
    }
}