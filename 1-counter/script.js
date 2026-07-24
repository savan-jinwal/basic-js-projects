let count = 0;

const countLabel = document.getElementById("count");
const forwardBtn = document.getElementById("forward");
const backwardBtn = document.getElementById("backward");
const resetBtn = document.getElementById("reset");

forwardBtn.onclick = function () {
    count++;
    countLabel.textContent = count;
};

backwardBtn.onclick = function () {
    count--;
    countLabel.textContent = count;
};

resetBtn.onclick = function () {
    count = 0;
    countLabel.textContent = count;
};