// The registry of all content. To add a deck, import it and add it to the list.
import categories from './categories.js';
import general from './models/general.js';
import situations from './situations.js';

export { categories, situations };

export const allModels = [...general];
