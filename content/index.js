// The registry of all content. To add a deck, import it and add it to the list.
import categories from './categories.js';
import general from './models/general.js';
import science from './models/science.js';
import systems from './models/systems.js';
import math from './models/math.js';
import economics from './models/economics.js';
import art from './models/art.js';
import strategy from './models/strategy.js';
import human from './models/human.js';
import situations from './situations.js';

export { categories, situations };

export const allModels = [...general, ...science, ...systems, ...math, ...economics, ...art, ...strategy, ...human];
