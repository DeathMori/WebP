const calendarData = {
    ua: {
        errorMsg: "Неправильний ввід даних! Будь ласка, введіть число від 1 до 7.",
        days: ["Понеділок", "Вівторок", "Середа", "Четвер", "П'ятниця", "Субота", "Неділя"]
    },
    en: {
        errorMsg: "Invalid input! Please enter a number between 1 and 7.",
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    }
};

function checkDay() {
    const lang = document.getElementById('lang').value;
    const dayInput = document.getElementById('dayNum').value;
    const dayNum = parseInt(dayInput);
    const resultBox = document.getElementById('resultBox');

    resultBox.style.display = "block";

    if (isNaN(dayNum) || dayNum < 1 || dayNum > 7) {
        resultBox.className = "result error";
        resultBox.innerText = calendarData[lang].errorMsg;
    } else {
        resultBox.className = "result success";
        resultBox.innerText = calendarData[lang].days[dayNum - 1];
    }
}