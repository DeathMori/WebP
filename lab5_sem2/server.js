const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/calculate', (req, res) => {
    const { number } = req.body;

    if (number === undefined || isNaN(number)) {
        console.log(`[Помилка] Отримано некоректні дані:`, req.body);
        return res.status(400).json({ error: "Некоректні дані" });
    }

    const square = Math.pow(number, 2);
    console.log(`[Успіх] Вхідне число: ${number} -> Квадрат: ${square}`);

    res.json({ square: square });
});

app.listen(3000, () => {
    console.log('🚀 Сервер успішно запущено на http://localhost:3000');
});