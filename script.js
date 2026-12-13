const gameGrid = document.getElementById("wordle-grid");

for (let i = 0; i < 6; i++) {

    // Create a row
    const row = document.createElement("div");
    row.classList.add("row");

    for (let j = 0; j < 5; j++) {

        // Create a tile
        const tile = document.createElement("div");

        tile.classList.add("tile");

        // Add tile to row
        row.appendChild(tile);
    }

    // Add completed row to game grid
    gameGrid.appendChild(row);
}

const keyboard = document.getElementById("keyboard");

// Define keyboard layout
const keyboardRows = [
    ["Q","W","E","R","T","Y","U","I","O","P"],
    ["A","S","D","F","G","H","J","K","L"],
    ["ENTER","Z","X","C","V","B","N","M","BACKSPACE"]
];

// Generate keyboard
keyboardRows.forEach(rowKeys => {

    const row = document.createElement("div");
    row.classList.add("keyboard-row");

    rowKeys.forEach(key => {

        const button = document.createElement("button");

        button.textContent = key;
        button.classList.add("key");

        if (key === "ENTER" || key === "BACKSPACE") {
            button.classList.add("special-key");
        }

        button.addEventListener("click", () => {
            console.log("You clicked:", key);
        });

        row.appendChild(button);
    });

    keyboard.appendChild(row);
});