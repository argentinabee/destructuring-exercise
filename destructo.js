/* Task 1: Unveiling the Coordinates */
const coordinates = {x: 34, y: 42, z: 67};

const { x, y } = coordinates;
console.log(x, y);


/* Task 2: The Map of Secrets */
const locations = {
  first: "Cave of Wonders",
  second: "Lake of Mystery",
  third: "Mount of Ages",
  fourth: "Desert of Shadows"
};

const { first, second, ...remaining } = locations;
console.log(first, second);
console.log(remaining);


/* Task 3: The Mysterious Door */
const doorCode = {
  upper: "Alpha",
  lower: "Omega"
};

const { upper, middle = remaining.third, lower } = doorCode;
console.log(upper, middle, lower);


/* Task 4: The Guardian's Riddle */
const riddle = {
  ancientWord: "Sphinx",
  modernWord: "Cat"
};

const { ancientWord: translation } = riddle;
console.log(translation);


/* Task 5: The Array of Elements */
const elements = ["Fire", "Water", "Earth", "Air"];

const [elementOne, elementTwo] = elements;
console.log(elementOne, elementTwo);


/* Task 6: Skipping Stones */
const stones = [1, 2, 3, 4, 5, 6];

const [firstStone, , , , , sixthStone] = stones;
console.log(firstStone, sixthStone);


/* Task 7: The Array of Shadows */
const shadows = ["Darkness", "Silence", "Whisper", "Echo"];

const [visibleShadow, ...hiddenShadows] = shadows;
console.log(visibleShadow);
console.log(hiddenShadows);


/* Task 8: The Wise Function */
function revealPath({ direction, distance }) {
  console.log(`Travel ${distance} miles toward the ${direction}.`);
}

revealPath({ direction: "North", distance: 12 });


/* Task 9: The Scroll of Defaults */
function mixPotion({ ingredient1 = "Water", ingredient2 = "Fireflower" }) {
  console.log(`Mix ${ingredient1} with ${ingredient2}.`);
}

mixPotion({});
mixPotion({ ingredient1: "Moonwater" });


/* Task 10: The Array Spell */
function castSpell([firstIngredient, secondIngredient]) {
  console.log(`Casting spell with ${firstIngredient} and ${secondIngredient}.`);
}

castSpell(["Stardust", "Dragon Scale", "Phoenix Feather"]);


/* Task 11: The Nested Secret */
const nestedSecret = {outer: {inner: "The Final Key"}};

const {
  outer: { inner }
} = nestedSecret;

console.log(inner);


/* Task 12: The Swap of Fate */
let stoneA = "Emerald";
let stoneB = "Ruby";

[stoneA, stoneB] = [stoneB, stoneA];

console.log(stoneA, stoneB);
