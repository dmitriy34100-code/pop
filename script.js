function checkName() {
    const input = document.getElementById('nameInput');
    const resultDiv = document.getElementById('result');
    const name = input.value.trim().toLowerCase();
    
    let message = "";
    let statusClass = "normal";

    if (name === "") {
        message = "Пожалуйста, введите имя";
        statusClass = "";
    } else if (name === "марина") {
        message = "Вы чебурашка";
        statusClass = "danger";
    } else if (name === "алексей") {
        message = "Ты гомолодрила";
        statusClass = "danger";
    } else if (name === "вероника") {
        message = "Вы дурочка";
        statusClass = "danger";
    } else if (name === "митя") {
        message = "Вы очень хороший человек";
        statusClass = "success";
    } else if (name === "александр" || name === "антон") {
        message = "Вы нормальный человек";
        statusClass = "normal";
    } else {
        message = "Я вас не знаю, но вы загадочная личность";
        statusClass = "normal";
    }

    // Вывод результата с анимацией
    resultDiv.textContent = message;
    resultDiv.className = "result-box " + statusClass;
}

// Позволяет нажимать Enter для проверки
document.getElementById('nameInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        checkName();
    }
});
