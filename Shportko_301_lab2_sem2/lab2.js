const getElementDimension = function () {
    const sz = this.offsetWidth;
    const msg = `Поточна ширина: ${sz}px`;
    console.log(msg);
    document.getElementById("info-board").textContent = msg;
};

const assignHint = (e) => {
    const el = e.target;
    el.title = el.href;
    console.log("Встановлено підказку:", el.href);
    el.removeEventListener("mouseenter", assignHint);
};

const syncInputText = (e) => {
    const val = e.target.value;
    const target = document.getElementById("monitor-text");
    target.textContent = val.trim() === "" ? "Поле порожнє" : val;
};

const handleInitialHit = (e) => {
    const node = e.target;
    const data = node.value;
    const err = document.getElementById("alert-status");

    if (data.trim() === "") {
        err.textContent = "Введіть текст перед кліком";
    } else {
        err.textContent = "";
        console.log("Лог 1:", data);
        node.removeEventListener("click", handleInitialHit);
        node.addEventListener("click", handleSecondaryHit);
    }
};

const handleSecondaryHit = (e) => {
    const node = e.target;
    const data = node.value;
    const err = document.getElementById("alert-status");

    if (data.trim() === "") {
        err.textContent = "Поле очищено. Введіть текст.";
    } else {
        err.textContent = "";
        alert("Повідомлення: " + data);
    }
};

const processNumericConversion = (e) => {
    const box = e.target;
    const raw = box.textContent.toLowerCase().trim().replace(/[!?]/g, "");

    const convertor = (str) => {
        const numCheck = parseFloat(str.replace(',', '.'));
        if (!isNaN(numCheck)) return numCheck;

        const tokens = str.split(/\s+/);
        const dictionary = {
            'нуль': 0, 'один': 1, 'одна': 1, 'два': 2, 'дві': 2, 'три': 3,
            'чотири': 4, 'п\'ять': 5, 'шість': 6, 'сім': 7, 'вісім': 8, 'дев\'ять': 9,
            'десять': 10, 'одинадцять': 11, 'дванадцять': 12, 'тринадцять': 13,
            'чотирнадцять': 14, 'п\'ятнадцять': 15, 'шістнадцять': 16, 'сімнадцять': 17,
            'вісімнадцять': 18, 'дев\'ятнадцять': 19, 'двадцять': 20, 'тридцять': 30,
            'сорок': 40, 'п\'ятдесят': 50, 'шістдесят': 60, 'сімдесят': 70,
            'вісімдесят': 80, 'дев\'яносто': 90, 'сто': 100, 'двісті': 200,
            'триста': 300, 'чотириста': 400, 'п\'ятсот': 500, 'шістсот': 600,
            'сімсот': 700, 'вісімсот': 800, 'дев\'ятсот': 900, 'тисяча': 1000,
            'тисячі': 1000, 'тисяч': 1000, 'мільйон': 1000000
        };

        let total = 0;
        let accumulator = 0;

        for (const word of tokens) {
            if (['і', 'й', 'та'].includes(word)) {
                total += accumulator;
                accumulator = 0;
                continue;
            }
            const v = dictionary[word];
            if (v === undefined) continue;
            if (v >= 1000) {
                accumulator = accumulator === 0 ? v : accumulator * v;
                total += accumulator;
                accumulator = 0;
            } else {
                accumulator += v;
            }
        }
        return total + accumulator;
    };

    const finalNum = convertor(raw);
    if (!isNaN(finalNum)) {
        const power = finalNum * finalNum;
        box.textContent = power;
    }
};

const applyRed = (e) => {
    e.target.style.backgroundColor = '#ff7675';
    e.target.removeEventListener('click', applyRed);
    e.target.addEventListener('click', applyGreen);
};

const applyGreen = (e) => {
    e.target.style.backgroundColor = '#55efc4';
    e.target.removeEventListener('click', applyGreen);
    e.target.addEventListener('click', applyRed);
};

document.getElementById("asset-1").onclick = getElementDimension;
document.getElementById("asset-2").onclick = getElementDimension;
document.getElementById("asset-3").onclick = getElementDimension;

document.querySelectorAll(".nav-url").forEach(item => {
    item.addEventListener("mouseenter", assignHint);
});

document.querySelectorAll(".field-entry").forEach(el => {
    el.addEventListener("click", syncInputText);
});

document.querySelectorAll(".step-input").forEach(el => {
    el.addEventListener("click", handleInitialHit);
});

document.querySelectorAll(".math-text").forEach(el => {
    el.addEventListener("click", processNumericConversion);
});

document.querySelectorAll('.color-item').forEach(dot => {
    dot.style.backgroundColor = '#dfe6e9';
    dot.addEventListener('click', applyRed);
});