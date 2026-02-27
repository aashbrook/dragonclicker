document.addEventListener('DOMContentLoaded', () => {
    // Prompt user for their name and display a greeting message
    let gamerName = prompt('Enter your first name:');

    const greeting = `Are you ready to play the game, ${gamerName}?`;
    const greetingElement = document.createElement('p');
    greetingElement.textContent = greeting;
    greetingElement.style.color = '#FFFFFF';
    greetingElement.style.fontSize = '18px';

    const contentElement = document.getElementById('content');
    if (contentElement) {
        const directionsElement = contentElement.querySelector('#directions');
        if (directionsElement) {
            if (directionsElement.nextSibling && directionsElement.parentNode === contentElement) {
                contentElement.insertBefore(greetingElement, directionsElement.nextSibling);
            } else {
                console.error('Failed to insert before directionsElement.nextSibling. Appending instead.');
                contentElement.appendChild(greetingElement); // Fallback
            }
        } else {
            console.error('#directions element not found');
        }
    } else {
        console.error('#content element not found');
    }

    const startButton = document.getElementById('start_button');
    const scoreDisplay = document.getElementById('score');
    const timerDisplay = document.querySelector('.timer');
    const gamespace = document.getElementById('gamespace');
    let score = 0;
    let gameActive = false;
    let countdown;
    let timerInterval;
    let imageIntervals = [];
    let imageCount = 0;
    const maxImages = 5;

    // Function to start the game
    function startGame() {
        alert('Game Started! Click the dragon to score points.');
        score = 0;
        scoreDisplay.textContent = '0 pts';
        countdown = 30;
        gameActive = true;
        timerDisplay.style.display = 'block';
        timerDisplay.textContent = `${countdown} seconds left`;
        startButton.disabled = true;
        imageCount = 0;

        // Function to decrement the game timer
        function decrementTimer() {
            if (countdown > 0) {
                countdown--;
                timerDisplay.textContent = `${countdown} seconds left`;
            } else {
                clearInterval(timerInterval);
                gameActive = false;
                clearImageIntervals();
                alert(`Game Over! Your score is ${score}`);
                $('#start_button').on('click', startGame);
                startButton.disabled = false;
                $('.game-image').remove();
            }
        }

        timerInterval = setInterval(decrementTimer, 1000);
        addImages();
    }

    // Event listener to start the game when the button is clicked
    startButton.addEventListener('click', () => {
        if (!gameActive) {
            startGame();
        }
    });

    // Function to increment the score
    function incrementScore() {
        score += 10;
        scoreDisplay.textContent = `${score} pts`;
    }

    // Function to get random position within the game space
    function getRandomPosition() {
        const gamespaceWidth = gamespace.clientWidth;
        const gamespaceHeight = gamespace.clientHeight;
        const dragonWidth = 50; // Assume each dragon image is 50px wide
        const dragonHeight = 50; // Assume each dragon image is 50px tall

        const maxX = gamespaceWidth - dragonWidth;
        const maxY = gamespaceHeight - dragonHeight;

        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);

        return { x: randomX, y: randomY };
    }

    // Function to move the dragon to a new random position
    function moveDragon(dragon) {
        const { x, y } = getRandomPosition();
        dragon.style.left = `${x}px`;
        dragon.style.top = `${y}px`;
        dragon.style.position = 'absolute';
    }

    // Event listener for clicking on a dragon image
    gamespace.addEventListener('click', (event) => {
        if (event.target.classList.contains('game-image') && gameActive) {
            incrementScore();
            moveDragon(event.target);
        }
    });

    // Function to add a new image to the game space and set its behavior
    function addImage() {
        if (imageCount < maxImages) {
            const dragon = document.createElement('img');
            dragon.src = 'img/Dragon.webp';
            dragon.className = 'game-image';
            dragon.alt = 'Clickable Game Image';
            gamespace.appendChild(dragon);
            moveDragon(dragon);
            imageCount++;

            // Set interval to randomly move and hide the dragon
            const interval = setInterval(() => {
                if (gameActive) {
                    moveDragon(dragon);
                    if (Math.random() < 1) { // Randomly hide the dragon
                        dragon.style.display = 'none';
                        setTimeout(() => {
                            if (gameActive) dragon.style.display = 'block';
                        }, 2000); // Image stays hidden for 2 seconds
                    }
                }
            }, 2000); // Interval for reappearing
            imageIntervals.push(interval);
        }
    }

    // Function to add images at intervals until the maximum is reached
    function addImages() {
        gamespace.innerHTML = ''; // Ensure the game space is empty before adding dragons
        const imageAddingInterval = setInterval(() => {
            if (imageCount < maxImages) {
                addImage();
            } else {
                clearInterval(imageAddingInterval);
            }
        }, 1500); // Add a new image every 1.5 seconds
    }

    // Function to clear all image intervals
    function clearImageIntervals() {
        imageIntervals.forEach(clearInterval);
        imageIntervals = [];
    }

    // Style the start button
    startButton.style.width = '150px';
    startButton.style.height = '50px';
    startButton.style.fontSize = '18px';
    startButton.style.backgroundColor = '#28a745';
    startButton.style.color = '#ffffff';
});
