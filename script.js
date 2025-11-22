// ЗАСТАВКА + АВТОЗАПУСК МУЗЫКИ
const intro = document.getElementById('intro');
const enterBtn = document.getElementById('enterBtn');
const music = document.getElementById('bg-music');

enterBtn.onclick = () => {
    intro.style.opacity = "0";
    setTimeout(() => intro.style.display = "none", 900);

    document.querySelector('.header').classList.add('show');
    document.querySelector('.cards').classList.add('show');

    music.volume = 0.75;
    music.play();
};

// Падающие блёстки
function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 5000);
}

setInterval(createSparkle, 350);

// Искры при клике
document.addEventListener("click", (e) => {
    const spark = document.createElement("div");
    spark.classList.add("click-spark");
    spark.style.left = e.clientX - 6 + "px";
    spark.style.top = e.clientY - 6 + "px";

    document.body.appendChild(spark);

    setTimeout(() => spark.remove(), 700);
});

// Открытие модалки
document.querySelectorAll('.card').forEach(card => {
    card.onclick = () => {
        const id = card.dataset.target;
        document.getElementById(id).style.display = "flex";
    };
});

// Закрытие модалки
document.querySelectorAll('.close').forEach(btn => {
    btn.onclick = () => btn.parentNode.parentNode.style.display = "none";
});

// Клик вне окна
document.querySelectorAll('.modal').forEach(modal => {
    modal.onclick = e => {
        if (e.target === modal) modal.style.display = "none";
    };
});

// Летающие сердечки
function createHeart() {
    const container = document.getElementById("hearts-container");
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤";

    // Рандомные позиции и размеры
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 15 + 10) + "px";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

    container.appendChild(heart);

    // Удаление после полёта
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Каждую секунду появится 1–3 сердечка
setInterval(createHeart, 800);

