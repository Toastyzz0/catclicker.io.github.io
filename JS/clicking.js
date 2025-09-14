let clicks = 0;
let clickMultiplier = 1; // Initial click multiplier
let score = saveManager.loadScore();
console.log('Game started with score:', score);

const clickCountElement = document.getElementById('clickCount');
const clickButton = document.getElementById('clickButton');
const upgrade1Button = document.getElementById('upgrade1');
const upgrade2Button = document.getElementById('upgrade2');
const upgrade3Button = document.getElementById('upgrade3');
const upgrade4Button = document.getElementById('upgrade4');

clickCountElement.textContent = score;

// Click button functionality
clickButton.addEventListener('click', () => {
    clicks += clickMultiplier;
    score++;
    updateDisplay();
    clickCountElement.textContent = score;
    saveManager.saveScore(score);
    console.log('Score updated and saved:', score);
});

// Upgrade 1 functionality
upgrade1Button.addEventListener('click', () => {
    const cost = parseInt(upgrade1Button.dataset.cost);
    const multiplier = parseInt(upgrade1Button.dataset.multiplier);

    if (clicks >= cost) {
        clicks =- cost;
        clickMultiplier *= multiplier;
        // Optionally increase upgrade cost for next purchase
        upgrade1Button.dataset.cost = cost * 2;
        upgrade1Button.textContent = `Buy Human (Cost: ${upgrade1Button.dataset.cost})`;
        updateDisplay();
    } else {
        alert('Not enough clicks!');
    }
});

// Upgrade 2 functionality (similar to Upgrade 1)
upgrade2Button.addEventListener('click', () => {
    const cost = parseInt(upgrade2Button.dataset.cost);
    const multiplier = parseInt(upgrade2Button.dataset.multiplier);

    if (clicks >= cost) {
        clicks =- cost;
        clickMultiplier *= multiplier;
        upgrade2Button.dataset.cost = cost * 2;
        upgrade2Button.textContent = `Buy Massage Gun (Cost: ${upgrade2Button.dataset.cost})`;
        updateDisplay();
    } else {
        alert('Not enough clicks!');
    }
});

// Upgrade 3 functionality (similar to Upgrade 1)
upgrade3Button.addEventListener('click', () => {
    const cost = parseInt(upgrade3Button.dataset.cost);
    const multiplier = parseInt(upgrade3Button.dataset.multiplier);

    if (clicks >= cost) {
        clicks =- cost;
        clickMultiplier *= multiplier;
        upgrade3Button.dataset.cost = cost * 2;
        upgrade3Button.textContent = `Buy Kid (Cost: ${upgrade3Button.dataset.cost})`;
        updateDisplay();
    } else {
        alert('Not enough clicks!');
    }
});

// Upgrade 4 functionality (similar to Upgrade 1)
upgrade4Button.addEventListener('click', () => {
    const cost = parseInt(upgrade4Button.dataset.cost);
    const multiplier = parseInt(upgrade4Button.dataset.multiplier);

    if (clicks >= cost) {
        clicks =- cost;
        clickMultiplier *= multiplier;
        upgrade4Button.dataset.cost = cost * 2;
        upgrade4Button.textContent = `Buy Kid (Cost: ${upgrade4Button.dataset.cost})`;
        updateDisplay();
    } else {
        alert('Not enough clicks!');
    }
});

// Function to update the displayed click count
function updateDisplay() {
    clickCountElement.textContent = score;
}

// Initial display update
updateDisplay();