const daysRef = document.querySelector('[data-value="days"]');
const hoursRef = document.querySelector('[ data-value="hours"]');
const minsRef = document.querySelector('[data-value="mins"]');
const secRef = document.querySelector('[data-value="secs"]');
const output = document.querySelector(".output");


const targetDate = new Date("2026/1/1 00:00:00");
// const targetDate = new Date("2025/12/14 11:20:00");

const intervalId = setInterval(() => {
    const currentDate = new Date();
    const time = targetDate - currentDate;

    if (time <= 0) {
        daysRef.textContent = "00";
        hoursRef.textContent = "00";
        minsRef.textContent = "00";
        secRef.textContent = "00";
        document.body.style.backgroundColor = "green";
        output.textContent = "Happy New Year!!"
        clearInterval(intervalId);
        return
    }

    const secs = String(Math.floor((time % (1000 * 60)) / 1000)).padStart(2, "0")
    const mins = String(Math.floor((time % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0")
    const hours = String(Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, "0")
    const days = String(Math.floor(time / (1000 * 60 * 60 * 24))).padStart(2, "0")


    daysRef.textContent = days;
    hoursRef.textContent = hours;
    minsRef.textContent = mins;
    secRef.textContent = secs;
}, 1000)
