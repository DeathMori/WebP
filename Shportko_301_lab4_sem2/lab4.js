const calcRemainder = (t) => t % 60;

const calcPolygon = (s, c) => s * c;

const runFizzBuzz = (limit) => {
    for (let k = 1; k <= limit; k++) {
        let msg = "";
        if (k % 3 === 0) msg += "Fizz";
        if (k % 5 === 0) msg += "Buzz";
        console.log(msg || k);
    }
};

const getMean = (a, b, c) => (a + b + c) / 3;

const checkDiv = (n, x, y) => n % x === 0 && n % y === 0;

const generateStats = (size) => {
    let collection = Array.from({ length: size }, () => Math.floor(Math.random() * 100));
    return {
        high: Math.max(...collection),
        low: Math.min(...collection),
        total: collection.reduce((prev, curr) => prev + curr, 0),
        avg: collection.reduce((p, c) => p + c, 0) / collection.length,
        unpaired: collection.filter(v => v % 2 !== 0),
        raw: collection
    };
};

const createGrid = () => {
    let grid = [];
    for (let r = 0; r < 5; r++) {
        let row = [];
        for (let c = 0; c < 5; c++) {
            row.push(Math.floor(Math.random() * 21) - 10);
        }
        grid.push(row);
    }
    for (let i = 0; i < 5; i++) {
        if (grid[i][i] < 0) grid[i][i] = 0;
        else if (grid[i][i] > 0) grid[i][i] = 1;
    }
    return grid;
};

const mathOps = {
    plus: (a, b) => a + b,
    minus: (a, b) => a - b,
    times: (a, b) => a * b,
    slash: (a, b) => b === 0 ? "Zero Error" : a / b
};

const checkPrimeStatus = (val) => {
    let x = Math.abs(val);
    if (x <= 1) return false;
    for (let i = 2; i <= Math.sqrt(x); i++) {
        if (x % i === 0) return false;
    }
    return true;
};

const getNumericInfo = (num) => {
    return {
        positivity: num > 0 ? "Додатнє" : num < 0 ? "Від'ємне" : "Нуль",
        isPrime: checkPrimeStatus(num) ? "Так" : "Ні",
        divs: [2, 5, 3, 6, 9].filter(item => num % item === 0)
    };
};

const flipAndSquare = (list) => {
    return [...list].reverse().map(entry => {
        let parsed = Number(entry);
        let isValid = !isNaN(parsed) && entry !== "" && entry !== null && typeof entry !== 'boolean';
        return isValid ? parsed * parsed : entry;
    });
};

const dropRepeats = (list) => [...new Set(list)];

function execSeconds() {
    const input = document.getElementById('val-total').value;
    const res = calcRemainder(Number(input));
    document.getElementById('view-1').innerText = `Залишок: ${res} сек.`;
}

function execPerimeter() {
    const s = document.getElementById('val-side').value;
    const c = document.getElementById('val-count').value;
    document.getElementById('view-2').innerText = `Сума сторін: ${calcPolygon(Number(s), Number(c))}`;
}

function execFizzBuzz() {
    const n = document.getElementById('val-3').value;
    runFizzBuzz(Number(n));
}

function execAverage() {
    const a = Number(document.getElementById('num-a').value);
    const b = Number(document.getElementById('num-b').value);
    const c = Number(document.getElementById('num-c').value);
    document.getElementById('view-4').innerText = `Середнє: ${getMean(a, b, c).toFixed(2)}`;
}

function execDivCheck() {
    const n = Number(document.getElementById('in-n').value);
    const x = Number(document.getElementById('in-x').value);
    const y = Number(document.getElementById('in-y').value);
    document.getElementById('view-5').innerText = `Кратність: ${checkDiv(n, x, y)}`;
}

function execArrayGen() {
    const sz = Number(document.getElementById('in-size').value);
    const info = generateStats(sz);
    document.getElementById('view-6').innerText =
        `Масив: [${info.raw.join(", ")}]\n` +
        `Екстремуми: ${info.high} / ${info.low}\n` +
        `Середнє: ${info.avg.toFixed(1)}\n` +
        `Непарні: ${info.unpaired.length}`;
}

function execMatrix() {
    const m = createGrid();
    document.getElementById('view-7').innerText = m.map(r => r.join("\t")).join("\n");
}

function execCalc() {
    const a = Number(document.getElementById('v1-8').value);
    const b = Number(document.getElementById('v2-8').value);
    const op = document.getElementById('mode-8').value;
    document.getElementById('view-8').innerText = `Результат: ${mathOps[op](a, b)}`;
}

function execAnalyze() {
    const n = Number(document.getElementById('val-9').value);
    const obj = getNumericInfo(n);
    document.getElementById('view-9').innerText =
        `Тип: ${obj.positivity}\n` +
        `Просте: ${obj.isPrime}\n` +
        `Дільники: ${obj.divs.join(", ") || 'немає'}`;
}

function execTransform() {
    const raw = document.getElementById('data-10').value.split(',').map(s => s.trim());
    const out = flipAndSquare(raw);
    document.getElementById('view-10').innerText = `[${out.join(", ")}]`;
}

function execUnique() {
    const raw = document.getElementById('data-11').value.split(',').map(s => s.trim()).filter(s => s !== "");
    document.getElementById('view-11').innerText = `Set: [${dropRepeats(raw).join(", ")}]`;
}