
// ЧЕКАЄМО ЗАВАНТАЖЕННЯ СТОРІНКИ

document.addEventListener("DOMContentLoaded", function () {

    // ПЕРЕХІД МІЖ СТОРІНКАМИ

    function changePage(hide, show) {

        const oldPage = document.getElementById(hide);
        const newPage = document.getElementById(show);

        if (!oldPage || !newPage) {
            console.error("Сторінку не знайдено!");
            return;
        }

        oldPage.style.display = "none";
        newPage.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    // КНОПКИ ПРОДОВЖИТИ

    window.showApology = function () {
        changePage("page0", "page1");
    };

    window.showChoice = function () {
        changePage("page1", "page2");
    };


    // ВІДПОВІДІ ДАНІ

    window.forgive = function () {

        const answer = document.getElementById("answer");

        answer.innerHTML = `
            ❤️ Дякую тобі, Даня!
            <br><br>
            Я дуже ціную твоє прощення.
            Обіцяю працювати над собою!
        `;

        answer.style.display = "block";
    };


    window.think = function () {

        const answer = document.getElementById("answer");

        answer.innerHTML = `
            🥺 Я розумію.
            <br><br>
            Не поспішай. Я почекаю,
            скільки буде потрібно.
        `;

        answer.style.display = "block";
    };


    // МУЗИКА

    const music = document.getElementById("music");
    const musicButton = document.getElementById("musicButton");

    window.playMusic = async function () {

        if (!music || !musicButton) {
            alert("Не знайдено аудіо або кнопку музики!");
            return;
        }

        if (music.paused) {

            try {

                await music.play();

                musicButton.innerHTML = "⏸️ Зупинити музику";

            } catch (error) {

                console.error(error);

                alert(
                    "Не вдалося відтворити музику. Перевір music.mp3!"
                );

            }

        } else {

            music.pause();

            musicButton.innerHTML = "🎵 Увімкнути музику";

        }
    };


    // АНІМАЦІЯ СЕРДЕЧОК

    function createHeart() {

        const heart = document.createElement("div");

        heart.className = "heart";

        const hearts = ["❤️", "💕", "💗", "💖", "💘"];

        heart.innerHTML =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.animationDuration =
            (4 + Math.random() * 5) + "s";

        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 9000);
    }


    // СТВОРЮЄМО СЕРДЕЧКА

    setInterval(createHeart, 500);

});
