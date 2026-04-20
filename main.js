// Главный файл приложения

document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    loadData();
    setCurrentDate();
    renderHabitsList();
    updateSidebarStats();
    
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }
    
    const addBtn = document.getElementById('addBtn');
    const habitInput = document.getElementById('habitInput');
    
    if (addBtn) {
        addBtn.addEventListener('click', function(e) {
            e.preventDefault();
            addHabit();
        });
    }
    
    if (habitInput) {
        habitInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                addHabit();
            }
        });
    }
    
    const newTabBtn = document.querySelector('[data-tab="new"]');
    const listTabBtn = document.querySelector('[data-tab="list"]');
    
    if (newTabBtn) {
        newTabBtn.addEventListener('click', function() {
            switchTab('new');
        });
    }
    
    if (listTabBtn) {
        listTabBtn.addEventListener('click', function() {
            switchTab('list');
        });
    }
    
    const resetBtn = document.getElementById('resetBtn');
    const exportBtn = document.getElementById('exportBtn');
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetAllStats);
    }
    
    if (exportBtn) {
        exportBtn.addEventListener('click', exportCSV);
    }
    
    const saveEditBtn = document.getElementById('saveEdit');
    const deleteBtn = document.getElementById('deleteHabit');
    const closeBtn = document.querySelector('.close');
    const modal = document.getElementById('modal');
    
    if (saveEditBtn) {
        saveEditBtn.addEventListener('click', editHabit);
    }
    
    if (deleteBtn) {
        deleteBtn.addEventListener('click', deleteCurrentHabit);
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    if (modal) {
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
});