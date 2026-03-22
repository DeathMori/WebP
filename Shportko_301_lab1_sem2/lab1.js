document.getElementById("run-1").onclick = () => {
    let a = 2;
    let out = "";
    while (a <= 100) {
        let valid = true;
        let b = 2;
        while (b <= Math.sqrt(a)) {
            if (a % b === 0) {
                valid = false;
                break;
            }
            b++;
        }
        if (valid) out += a + " ";
        a++;
    }
    document.getElementById("out-1").innerText = out;
};

document.getElementById("run-2").onclick = () => {
    let k = 0;
    let str = "";
    do {
        if (k === 0) str += `${k} - це нуль\n`;
        else if (k % 2 === 0) str += `${k} - парне\n`;
        else str += `${k} - непарне\n`;
        k++;
    } while (k <= 10);
    document.getElementById("out-2").innerText = str;
};

document.getElementById("run-3").onclick = () => {
    let val = 10000;
    let steps = 0;
    let final;
    while (val >= 50) {
        steps++;
        val /= 2;
        final = val;
    }
    console.log("Кінцеве:", final);
    console.log("Крок:", steps);
    document.getElementById("out-3").innerText = `Рез: ${final}\nКрок: ${steps}`;
};

document.getElementById("run-4").onclick = () => {
    const raw = prompt("Вкажіть номер місяця:");
    const m = parseInt(raw);
    let n = "";
    let s = "";

    if (isNaN(m) || m < 1 || m > 12) {
        alert("Невірний ввід!");
        return;
    }

    switch (m) {
        case 1: n = "Січень"; break;
        case 2: n = "Лютий"; break;
        case 3: n = "Березень"; break;
        case 4: n = "Квітень"; break;
        case 5: n = "Травень"; break;
        case 6: n = "Червень"; break;
        case 7: n = "Липень"; break;
        case 8: n = "Серпень"; break;
        case 9: n = "Вересень"; break;
        case 10: n = "Жовтень"; break;
        case 11: n = "Листопад"; break;
        case 12: n = "Грудень"; break;
    }

    if (m === 12 || m <= 2) s = "Зима";
    else if (m <= 5) s = "Весна";
    else if (m <= 8) s = "Літо";
    else s = "Осінь";

    alert(`Місяць: ${n}\nПора: ${s}`);
};

document.getElementById("run-5").onclick = () => {
    const data = prompt("Градуси Цельсія:");
    const c = parseFloat(data);
    if (!data || isNaN(c)) {
        alert("Помилка даних");
        return;
    }
    const f = (9 / 5) * c + 32;
    alert("Фаренгейт: " + f.toFixed(1));
};

document.getElementById("run-6").onclick = () => {
    const choice = prompt("День (1-7):");
    const d = Number(choice);
    let msg = "";

    if (isNaN(d) || d < 1 || d > 7) {
        alert("Поза межами 1-7");
        return;
    }

    switch (d) {
        case 1: msg = "Понеділок"; break;
        case 2: msg = "Вівторок"; break;
        case 3: msg = "Середа"; break;
        case 4: msg = "Четвер"; break;
        case 5: msg = "П'ятниця"; break;
        case 6: msg = "Субота"; break;
        case 7: msg = "Неділя"; break;
    }
    document.getElementById("out-6").innerText = msg;
};