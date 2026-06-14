// HEARTS
        for (let i = 0; i < 30; i++) {
            let heart = document.createElement("div");
            heart.className = "heart";
            heart.innerHTML = "❤";
            heart.style.left = Math.random() * 100 + "%";
            heart.style.fontSize = (15 + Math.random() * 30) + "px";
            heart.style.animationDuration = (5 + Math.random() * 6) + "s";
            document.getElementById("hearts").appendChild(heart);
        }

        // COUNTDOWN
        const weddingDate = new Date("2026-06-23T08:32:00").getTime();

        setInterval(() => {
            let now = new Date().getTime();
            let gap = weddingDate - now;

            document.getElementById("days").innerText = Math.floor(gap / (1000 * 60 * 60 * 24));
            document.getElementById("hours").innerText = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            document.getElementById("minutes").innerText = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
            document.getElementById("seconds").innerText = Math.floor((gap % (1000 * 60)) / 1000);
        }, 1000);