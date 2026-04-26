const params = [
    {
        name: "Електрична потужність",
        unit: "кВт",
        min: 0,
        max: 1000,
        normal: [300, 900],
        decimals: 0
    },
    {
        name: "Теплова потужність",
        unit: "кВт",
        min: 0,
        max: 1200,
        normal: [400, 1000],
        decimals: 0
    },
    {
        name: "Загальний ККД",
        unit: "%",
        min: 75,
        max: 90,
        normal: [80, 88],
        decimals: 1
    },
    {
        name: "Температура димових газів",
        unit: "°C",
        min: 100,
        max: 180,
        normal: [120, 160],
        decimals: 0
    }
];

let autoInterval = null;
let isAutoEnabled = false;


function getRandom(min, max, decimals = 0) {
    const value = Math.random() * (max - min) + min;
    return Number(value.toFixed(decimals));
}

function getStatus(value, param) {
    const v = parseFloat(value);
    if (v >= param.normal[0] && v <= param.normal[1]) {
        return 'normal';
    }
    if (v >= param.min && v <= param.max) {
        return 'warning';
    }
    return 'danger';
}

function getStatusHTML(status) {
    const icons = {
        normal: '<i class="bi bi-check-circle"></i> Норма',
        warning: '<i class="bi bi-exclamation-triangle"></i> Попередження',
        danger: '<i class="bi bi-x-octagon"></i> Критично'
    };
    return icons[status] || icons.normal;
}

function updateParameter(index, value, param) {
    const paramEl = document.getElementById('param' + index);
    if (paramEl) {
        paramEl.textContent = value;
    }

    const status = getStatus(value, param);
    const statusEl = document.getElementById('status' + index);

    if (statusEl) {
        statusEl.className = 'status-indicator status-' + status;
        statusEl.innerHTML = getStatusHTML(status);
    }
}

function updateMode() {
    const modes = [
        { text: 'Електро пріоритет', icon: 'bi-lightning-charge', class: 'mode-elec' },
        { text: 'Тепло пріоритет', icon: 'bi-fire', class: 'mode-heat' }
    ];
    const mode = modes[Math.floor(Math.random() * modes.length)];
    const badge = document.getElementById('modeBadge');

    if (badge) {
        badge.className = 'mode-badge ' + mode.class;
        badge.innerHTML = `<i class="bi ${mode.icon}"></i> ${mode.text}`;
    }
}

function updateEconomy() {
    const value = getRandom(25, 45, 0);
    const bar = document.getElementById('economyBar');
    const valEl = document.getElementById('economyValue');

    if (bar) {
        bar.style.width = value + '%';

        if (value >= 35) {
            bar.style.background = 'linear-gradient(90deg, #4CAF50, #8BC34A)';
        } else if (value >= 30) {
            bar.style.background = 'linear-gradient(90deg, #FF9800, #FFC107)';
        } else {
            bar.style.background = 'linear-gradient(90deg, #f44336, #ff5722)';
        }
    }

    if (valEl) {
        valEl.textContent = value + '%';
    }
}

function updateMaintenance() {
    const hours = getRandom(120, 2000, 0);
    const el = document.getElementById('hoursToMaint');
    if (el) {
        el.textContent = hours;
    }
}

function formatTime() {
    const now = new Date();
    return now.toLocaleTimeString('uk-UA', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

function updateAll() {
    params.forEach((param, index) => {
        const value = getRandom(param.min, param.max, param.decimals);
        updateParameter(index, value, param);
    });

    updateMode();
    updateEconomy();
    updateMaintenance();

    const timeEl = document.getElementById('lastUpdate');
    if (timeEl) {
        timeEl.textContent = formatTime();
    }

    console.log('Дані оновлено:', formatTime());
}

function toggleAuto() {
    const btn = document.getElementById('autoBtn');
    const status = document.getElementById('autoStatus');

    if (!isAutoEnabled) {
        autoInterval = setInterval(updateAll, 3000);
        isAutoEnabled = true;

        if (btn) {
            btn.innerHTML = '<i class="bi bi-pause-fill"></i> Зупинити';
            btn.className = 'btn-custom btn-stop';
        }

        if (status) {
            status.textContent = 'Увімкнено (3 сек)';
            status.className = 'auto-status auto-on ms-2';
        }

        console.log('Автооновлення увімкнено');
    } else {
        clearInterval(autoInterval);
        isAutoEnabled = false;

        if (btn) {
            btn.innerHTML = '<i class="bi bi-play-fill"></i> Автооновлення';
            btn.className = 'btn-custom btn-auto';
        }

        if (status) {
            status.textContent = 'Вимкнено';
            status.className = 'auto-status auto-off ms-2';
        }

        console.log('Автооновлення вимкнено');
    }
}

updateAll();

const updateBtn = document.getElementById('updateBtn');
if (updateBtn) {
    updateBtn.addEventListener('click', function() {
        updateAll();
        this.style.transform = 'rotate(360deg)';
        setTimeout(() => this.style.transform = 'rotate(0deg)', 500);
    });
}

const autoBtn = document.getElementById('autoBtn');
if (autoBtn) {
    autoBtn.addEventListener('click', toggleAuto);
}

console.log('Система моніторингу ініціалізована');