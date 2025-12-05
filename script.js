document.addEventListener('DOMContentLoaded', () => {
    const calculatorWrite = document.querySelector('.calculator-write');
    const calculatorResult = document.querySelector('.calculator-result');

    const clearAll = document.querySelector('.btn-clear-all');
    const clearOne = document.querySelector('.btn-clear');
    const resultBtn = document.querySelector('.btn-result');

    const btnsNumbers = document.querySelectorAll('.btn-number');
    const btnDot = document.querySelector('.btn-dot');

    const btnPluse = document.querySelector('.btn-pluse');
    const btnMinuse = document.querySelector('.btn-minuse');
    const btnDivision = document.querySelector('.btn-division');
    const btnMultiple = document.querySelector('.btn-multiple');

    const btnSin = document.querySelector('.btn-sin');
    const btnDeg = document.querySelector('.btn-deg');
    const btnE = document.querySelector('.btn-e');
    const btnY = document.querySelector('.btn-y');

    let isDeg = false;

    // Числа
    btnsNumbers.forEach(btn => {
        btn.addEventListener('click', () => {
            if (calculatorWrite.value === "0") calculatorWrite.value = "";
            calculatorWrite.value += btn.value;
        });
    });

    // Точка
    btnDot.addEventListener('click', () => {
        calculatorWrite.value += '.';
    });

    // Операції
    [btnPluse, btnMinuse, btnMultiple, btnDivision].forEach(btn => {
        btn.addEventListener('click', () => {
            calculatorWrite.value += ` ${btn.textContent.trim()} `;
        });
    });

    // e — число Ейлера
    btnE.addEventListener('click', () => {
        calculatorWrite.value += Math.E;
    });

    // y — використаємо як піднесення до степеня (x ^ y)
    btnY.addEventListener('click', () => {
        calculatorWrite.value += '**';
    });

    // sin
    btnSin.addEventListener('click', () => {
        let val = parseFloat(calculatorWrite.value);
        if (isDeg) val = val * (Math.PI / 180);
        const result = Math.sin(val);
        calculatorResult.value = result.toFixed(10);
    });

    // Перемикання градуси/радіани
    btnDeg.addEventListener('click', () => {
        isDeg = !isDeg;
        btnDeg.classList.toggle('active');
        btnDeg.textContent = isDeg ? 'rad' : 'deg';
    });

    // AC
    clearAll.addEventListener('click', () => {
        calculatorWrite.value = "0";
        calculatorResult.value = "0";
    });

    // ←
    clearOne.addEventListener('click', () => {
        calculatorWrite.value = calculatorWrite.value.slice(0, -1);
        if (calculatorWrite.value === "") calculatorWrite.value = "0";
    });

    // =
    resultBtn.addEventListener('click', () => {
        try {
            // Обробка виразів з ** (степінь)
            let expr = calculatorWrite.value;
            let result = eval(expr);
            calculatorResult.value = result;
        } catch (err) {
            calculatorResult.value = "Помилка";
        }
    });
});
