const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data', 'prompts.js');
let contents = fs.readFileSync(filePath, 'utf-8');

// A simple eval environment
const sandbox = { window: {} };
const script = `
  const window = {};
  ${contents}
  module.exports = window.promptsData;
`;

// Evaluate the script to get the object
const promptsData = eval(script);

const impostorCats = promptsData.impostor.categories;
const headsUpCats = promptsData.heads_up.categories;

// Special merge: 'Comida' and 'Comida e Bebida' -> 'Comida e Bebida'
let comidaEBebida = new Set([
  ...(impostorCats['Comida e Bebida'] || []),
  ...(headsUpCats['Comida'] || [])
]);
delete headsUpCats['Comida']; // Remove the old 'Comida'

const allCategoriesNames = new Set([
  ...Object.keys(impostorCats),
  ...Object.keys(headsUpCats),
  'Comida e Bebida'
]);

const mergedForImpostor = {};
const mergedForHeadsUp = {};

for (const catName of allCategoriesNames) {
  let combined;
  if (catName === 'Comida e Bebida') {
    combined = Array.from(comidaEBebida);
  } else {
    const fromImp = impostorCats[catName] || [];
    const fromHeads = headsUpCats[catName] || [];
    combined = Array.from(new Set([...fromImp, ...fromHeads]));
  }
  
  // We want to keep the copies separate so they don't point to the same array reference
  mergedForImpostor[catName] = [...combined];
  mergedForHeadsUp[catName] = [...combined];
}

promptsData.impostor.categories = mergedForImpostor;
promptsData.heads_up.categories = mergedForHeadsUp;

// Now we need to stringify it properly
// The original file lacked quotes on some keys but had quotes on others. JSON.stringify puts quotes on all keys.
// Also we need to ensure the truth/dare arrays with trailing commas don't break JSON.stringify, which they don't.
const newFileContent = `window.promptsData = ${JSON.stringify(promptsData, null, 2)};\n`;

fs.writeFileSync(filePath, newFileContent);
console.log('Merge complete!');
