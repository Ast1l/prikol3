const contentData = {
    ru: { name: "Коробка", info: "Это содержимое секретной коробки №" },
    en: { name: "Box", info: "This is the content of secret box #" },
    de: { name: "Karton", info: "Dies ist der Inhalt der Geheimbox №" }
};

let currentLang = 'ru';

function initGrid() {
    const grid = document.getElementById('box-grid');
    grid.innerHTML = '';
    
    for (let i = 1; i <= 30; i++) {
        const btn = document.createElement('button');
        btn.className = 'box-button';
        btn.innerText = i; // Просто номер на коробке
        btn.onclick = () => openBox(i);
        grid.appendChild(btn);
    }
}

function openBox(num) {
    const view = document.getElementById('full-view');
    const container = document.getElementById('inner-data');
    
    // Сюда можно добавить условие для фото (например, если num === 3)
    container.innerHTML = `
        <h1>${contentData[currentLang].name} ${num}</h1>
        <p>${contentData[currentLang].info}${num}</p>
    `;
    
    view.style.display = 'block';
}

function closeBox() {
    document.getElementById('full-view').style.display = 'none';
}

function setLanguage(lang) {
    currentLang = lang;
    initGrid(); // Перерисовываем сетку, если нужно менять текст на кнопках
}

// Запуск
initGrid();