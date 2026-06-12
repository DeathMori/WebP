async function calculateSquare() {
    const numberInput = document.getElementById('numberInput');
    const resultDiv = document.getElementById('result');
    const value = parseFloat(numberInput.value);

    // Скидання стилів результату
    resultDiv.className = "";

    if (isNaN(value)) {
        resultDiv.className = "error";
        resultDiv.innerText = "⚠️ Будь ласка, введіть коректне число";
        return;
    }

    // Повідомлення про процес завантаження
    resultDiv.innerText = "🔄 Надсилання запиту...";

    try {
        const response = await fetch("http://localhost:3000/calculate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ number: value })
        });

        if (response.ok) {
            const data = await response.json();
            resultDiv.className = "success";
            resultDiv.innerText = `✅ Відповідь сервера: ${data.square}`;
            console.log("Отримано дані:", data);
        } else {
            resultDiv.className = "error";
            resultDiv.innerText = `❌ Помилка сервера: статус ${response.status}`;
        }
    } catch (error) {
        resultDiv.className = "error";
        resultDiv.innerText = "📡 Не вдалося з'єднатися з сервером";
        console.error("Помилка запиту:", error);
    }
}