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
    ["Enter","Z","X","C","V","B","N","M","Backspace"]
];

// Generate keyboard
keyboardRows.forEach(rowKeys => {

    const row = document.createElement("div");
    row.classList.add("keyboard-row");

    rowKeys.forEach(key => {

        const button = document.createElement("button");

        button.textContent = key;
        button.classList.add("key");

        if (key === "Enter" || key === "Backspace") {
            button.classList.add("special-key");
        }

        button.addEventListener("click", () => {
            keyPressed(key);
        });

        row.appendChild(button);
    });

    keyboard.appendChild(row);
});

let numberOfTilesFilled = 0;
let numberOfRowsFilled = 0;

document.addEventListener("keydown", function(keyboardPressedEvent) {
    keyPressed(keyboardPressedEvent.key);
});

function keyPressed (key) {
    if(/^[a-zA-Z]$/.test(key)) {

        if(numberOfTilesFilled < 5) {
            gameGrid.children[numberOfRowsFilled].children[numberOfTilesFilled].textContent = key.toUpperCase();
            numberOfTilesFilled++;
        }
    }

    else if(key === "Backspace"){
        if(numberOfTilesFilled > 0){
            numberOfTilesFilled--;
            gameGrid.children[numberOfRowsFilled].children[numberOfTilesFilled].textContent = "";
        }
    }
    else if(key === "Enter") {
        if(numberOfTilesFilled == 5){
            //heavy code check word + submission of word
            
        }
    }
}