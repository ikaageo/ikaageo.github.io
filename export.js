// Модуль экспорта данных

function exportCSV() {
    if (!habits.length) {
        alert('❌ Нет привычек для экспорта');
        return;
    }
    const monthDates = getMonthDates();
    const last30Days = getLast30Days();
    let csv = '\uFEFFПривычка;Серия (макс);% за месяц;% за 30 дней;Всего выполнений\n';
    for (let i = 0; i < habits.length; i++) {
        const habit = habits[i];
        const monthPercent = getPercent(habit.completedDates, monthDates);
        const last30Percent = getPercent(habit.completedDates, last30Days);
        const streak = getStreak(habit.completedDates);
        csv += '"' + habit.name + '";' + streak + ';' + monthPercent + ';' + last30Percent + ';' + habit.completedDates.length + '\n';
    }
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = 'habits_export_' + new Date().toISOString().split('T')[0] + '.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    alert('✅ Экспорт завершён! Файл сохранён.');
}