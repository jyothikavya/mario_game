
$(document).ready(function () {

    let player = $("#player");
    let game = $("#game");

    let x = 60;
    let y = 0;
    let velocityY = 0;
    let score = 0;
    let jumping = false;
    let gameOver = false;

    let enemyX = 650;
    let enemyDirection = 1;

    let keys = {};

    // Keyboard controls
    $(document).keydown(function (e) {
        keys[e.key] = true;

        if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(e.key)) {
            e.preventDefault();
        }
    });

    $(document).keyup(function (e) {
        keys[e.key] = false;
    });

    // Game function
    function updateGame() {

        if (gameOver) return;

        // Move right
        if (keys["ArrowRight"] || keys["d"]) {
            x += 5;
        }

        // Move left
        if (keys["ArrowLeft"] || keys["a"]) {
            x -= 5;
        }

        x = Math.max(0, Math.min(x, game.width() - 45));

        // Jump
        if (
            (keys["ArrowUp"] || keys[" "] || keys["w"]) &&
            !jumping
        ) {
            velocityY = 13;
            jumping = true;
        }

        // Gravity
        velocityY -= 0.6;
        y += velocityY;

        // Ground collision
        if (y < 0) {
            y = 0;
            velocityY = 0;
            jumping = false;
        }

        // Platform collision
        let platforms = [
            { left: 250, right: 380, top: 110 },
            { left: 500, right: 630, top: 170 },
            { left: 780, right: 910, top: 120 }
        ];

        platforms.forEach(function (p) {

            let oldY = y - velocityY;

            if (
                velocityY < 0 &&
                oldY >= p.top &&
                y <= p.top &&
                x + 45 > p.left &&
                x < p.right
            ) {
                y = p.top;
                velocityY = 0;
                jumping = false;
            }

        });

        // Update player position
        player.css({
            left: x + "px",
            bottom: y + "px"
        });

        // Collect coins
        $(".coin").each(function () {

            let coin = $(this);

            let coinX = parseInt(coin.css("left"));
            let coinY = parseInt(coin.css("bottom"));

            if (
                x < coinX + 25 &&
                x + 45 > coinX &&
                y < coinY + 25 &&
                y + 55 > coinY
            ) {
                coin.remove();

                score += 10;

                $("#score").text("Score: " + score);
            }

        });

        // Enemy movement
        enemyX += enemyDirection * 2;

        if (
            enemyX > game.width() - 40 ||
            enemyX < 400
        ) {
            enemyDirection *= -1;
        }

        $("#enemy").css("left", enemyX + "px");

        // Enemy collision
        if (
            x < enemyX + 40 &&
            x + 45 > enemyX &&
            y < 35 &&
            y + 55 > 0
        ) {
            gameOver = true;

            $("#message").text(
                "Game Over! Your Score: " + score
            );

            return;
        }

        requestAnimationFrame(updateGame);
    }

    // Restart game
    window.restartGame = function () {

        x = 60;
        y = 0;
        velocityY = 0;
        score = 0;
        jumping = false;
        gameOver = false;

        enemyX = 650;
        enemyDirection = 1;

        $("#score").text("Score: 0");

        $("#message").text("Use Arrow Keys to Play!");

        player.css({
            left: "60px",
            bottom: "0px"
        });

        $("#enemy").css("left", "650px");

        $(".coin").remove();

        let coins = [
            [280, 150],
            [330, 150],
            [550, 210],
            [600, 210],
            [830, 160]
        ];

        coins.forEach(function (coin) {

            game.append(
                '<div class="coin" style="left:' +
                coin[0] +
                'px; bottom:' +
                coin[1] +
                'px;">$</div>'
            );

        });

        requestAnimationFrame(updateGame);
    };

    // Start game
    updateGame();

});
