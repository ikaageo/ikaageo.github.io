// Модуль управления тёмной темой

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) themeBtn.textContent = '☀️ Светлая тема';
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const themeBtn = document.getElementById('themeToggle');
    if (document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
        if (themeBtn) themeBtn.textContent = '☀️ Светлая тема';
    } else {
        localStorage.setItem('theme', 'light');
        if (themeBtn) themeBtn.textContent = '🌙 Тёмная тема';
    }
}