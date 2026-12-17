const howToPlayButton = document.getElementById("how-to-play-btn");
const modal = document.getElementById("how-to-play-modal");
const closeButton = document.getElementById("close-modal");

howToPlayButton.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeButton.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

lucide.createIcons();
const gameGrid = document.getElementById("wordle-grid");
let guessedWord = "";
const randomIndex = Math.floor(Math.random() * wordList.length);
const wordOfTheDay = wordList[randomIndex].toUpperCase();
const hashSetOfWord = new Set();
for(let i = 0; i < wordOfTheDay.length; i++){
  hashSetOfWord.add(wordOfTheDay.charAt(i));
}
let isRowLocked = false;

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
    if(isRowLocked) {
       return;
    }
      keyPressed(keyboardPressedEvent.key);
  });

function keyPressed (key) {
    if(/^[a-zA-Z]$/.test(key)) {

        if(numberOfTilesFilled < 5) {
            gameGrid.children[numberOfRowsFilled].children[numberOfTilesFilled].textContent = key.toUpperCase();
            numberOfTilesFilled++;
            guessedWord += key.toUpperCase();
        }
    }

    else if(key === "Backspace"){
        if(numberOfTilesFilled > 0){
            numberOfTilesFilled--;
            gameGrid.children[numberOfRowsFilled].children[numberOfTilesFilled].textContent = "";
            guessedWord = guessedWord.substring(0, guessedWord.length -1);
        }
    }
    else if(key === "Enter") {
        if(numberOfTilesFilled == 5){

              let counter = 0;
              for(let i = 0; i < guessedWord.length; i++) {
                const char =  guessedWord.charAt(i);

                if(hashSetOfWord.has(char)){
                  if(char === wordOfTheDay.charAt(i)){
                    const tile = gameGrid.children[numberOfRowsFilled].children[i];
                    tile.classList.add("right");
                    counter++;
                    if(counter === 5) {
                      isRowLocked = true;
                    }
                  }
                  else {
                    const tile = gameGrid.children[numberOfRowsFilled].children[i];
                    tile.classList.add("partially-right");
                  }
                }
                else {
                  const tile = gameGrid.children[numberOfRowsFilled].children[i];
                  tile.classList.add("wrong");
                }
              }
              numberOfRowsFilled++;
              numberOfTilesFilled = 0;
              guessedWord = "";
        }
    }
}
