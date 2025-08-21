const dayTitle = document.querySelector(`.dayTitle`);
const monthTitle = document.querySelector(`.monthTitle`);
const yearTitle = document.querySelector(`.yearTitle`);
const dayInput = document.querySelector('.dayInput');
const monthInput = document.querySelector('.monthInput');
const yearInput = document.querySelector('.yearInput');
const dayOutput = document.querySelector('.dayOutput');
const monthOutput = document.querySelector('.monthOutput');
const yearOutput = document.querySelector('.yearOutput');
const icon = document.querySelector('.icon');
const dayError = document.querySelector(`.day__error`);
const monthError = document.querySelector(`.month__error`);
const yearError = document.querySelector(`.year__error`);

//-------------------------------------------------

const clearAll = () => {
    dayError.textContent = ``;
    dayInput.classList.remove(`error__display`);
    dayTitle.style.color = `hsl(0, 0%, 8%)`;
    monthError.textContent = ``;
    monthInput.classList.remove(`error__display`);
    monthTitle.style.color = `hsl(0, 0%, 8%)`;
    yearError.textContent = ``;
    yearInput.classList.remove(`error__display`);
    yearTitle.style.color = `hsl(0, 0%, 8%)`;
}

dayInput.addEventListener(`focus`, () => {
    dayError.textContent = ``;
    dayInput.classList.remove(`error__display`);
    dayTitle.style.color = `hsl(0, 0%, 8%)`;
    clearAll();
})
monthInput.addEventListener(`focus`, () => {
    monthError.textContent = ``;
    monthInput.classList.remove(`error__display`);
    monthTitle.style.color = `hsl(0, 0%, 8%)`;
    clearAll();
})
yearInput.addEventListener(`focus`, () => {
    yearError.textContent = ``;
    yearInput.classList.remove(`error__display`);
    yearTitle.style.color = `hsl(0, 0%, 8%)`;
    clearAll();
})

const dateError = () => {
    dayError.textContent = `Must be a valid date`;
    dayTitle.style.color = `hsl(0, 100%, 67%)`;
    dayInput.classList.add(`error__display`);
    monthInput.classList.add(`error__display`);
    monthTitle.style.color = `hsl(0, 100%, 67%)`;
    yearInput.classList.add(`error__display`);
    yearTitle.style.color = `hsl(0, 100%, 67%)`;
}

icon.addEventListener(`click`, () => {
    const userData = `${monthInput.value} ${dayInput.value} ${yearInput.value}`;
    const dateOfBirth = new Date(userData);
    let YearOfBirth = dateOfBirth.getFullYear();
    const monthOfBirth = dateOfBirth.getMonth();
    let dayOfBirth = dateOfBirth.getDate();
    let currentDate = new Date();
    let currentYear = currentDate.getFullYear();
    let currentMonth = currentDate.getMonth();
    let currentDay = currentDate.getDate();
    let yearAge = currentYear - YearOfBirth;
    let monthAge = currentMonth - monthOfBirth;
    let dayAge = currentDay - dayOfBirth;
    const monVal = parseInt(monthInput.value);
    const dayVal = parseInt(dayInput.value);
    const yearVal = parseInt(yearInput.value);

    let leapYearTest = (YearOfBirth % 100 === 0) ? (YearOfBirth % 400 === 0) : (YearOfBirth % 4 === 0);
    console.log(leapYearTest);
    console.log(dateOfBirth);

    const calcAge = () => {


        checkVal(dayVal, dayError, 31, dayErr);
        checkVal(monVal, monthError, 12, monErr);
        checkVal(yearVal, yearError, currentYear, yearErr);

        if (dayAge < 0) {
            monthAge--;
            dayAge += 30;
        }

        if (monthAge < 0) {
            yearAge--;
            monthAge += 12;
        }

        let years = yearOutput.innerHTML = "<em>" + yearAge + "</em>";
        let months = monthOutput.innerHTML = "<em>" + monthAge + "</em>";
        let days = dayOutput.innerHTML = "<em>" + dayAge + "</em>";

        let age = {
            years, months, days
        };

        console.log(age);

        monthInput.value = '';
        dayInput.value = '';
        yearInput.value = '';
        return age;
    }

    const checkedDate = [];

    const dayErr = () => {
        dayError.textContent = `Must be a valid day`;
        dayInput.classList.add(`error__display`);
        dayTitle.style.color = `hsl(0, 100%, 67%)`;
    }

    const monErr = () => {
        monthError.textContent = `Must be a valid month`;
        monthInput.classList.add(`error__display`);
        monthTitle.style.color = `hsl(0, 100%, 67%)`;
    }

    const yearErr = () => {
        yearError.textContent = `Must be in the past`;
        yearInput.classList.add(`error__display`);
        yearTitle.style.color = `hsl(0, 100%, 67%)`;
    }

    const checkVal = (val, error, variable, func) => {
        if (!val) {
            error.textContent = `This field is required`;
        } else if (val > variable) {
            func;
        } else {
            checkedDate.push(parseInt(val));
        }
    }

    checkVal(dayVal, dayError, 31, dayErr);
    checkVal(monVal, monthError, 12, monErr);
    checkVal(yearVal, yearError, currentYear, yearErr)

    const monthsArr = [31, `february`, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    if (yearVal > currentYear) {
        yearErr();
    } else {
        if (monVal > 12) {
            monErr();
        } else if (dayVal > 31) {
            dayErr();
        } else {
            if (leapYearTest) {
                if (monVal == 2) {
                    if (dayVal <= 29) {
                        return calcAge();
                    } else {
                        dayError.textContent = `Must be a valid day`;
                        dayInput.classList.add(`error__display`);
                        dayTitle.style.color = `hsl(0, 100%, 67%)`;
                    }
                } else if (monVal > 2 || monVal < 2) {
                    for (month of monthsArr) {
                        if (dayVal <= monthsArr[monVal - 1]) {
                            return calcAge();
                        } else if (dayVal > monthsArr[monVal - 1]) {
                            dateError();
                        } else {
                            dayError.textContent = `Must be a valid day`;
                            dayInput.classList.add(`error__display`);
                            dayTitle.style.color = `hsl(0, 100%, 67%)`;
                        }
                    }
                }
            }

            if (!leapYearTest) {
                if (monVal == 2) {
                    if (dayVal <= 28) {
                        return calcAge();
                    } else {
                        dayError.textContent = `Must be a valid day`;
                        dayInput.classList.add(`error__display`);
                    }
                } else if (monVal > 2 || monVal < 2) {
                    for (month of monthsArr) {
                        if (dayVal <= monthsArr[monVal - 1]) {
                            return calcAge();
                        } else if (dayVal > monthsArr[monVal - 1]) {
                            dateError();
                        } else {
                            dayError.textContent = `Must be a valid day`;
                            dayInput.classList.add(`error__display`);
                            dayTitle.style.color = `hsl(0, 100%, 67%)`;
                        }
                    }
                }
            }
        }
    }

})




