/* All courses, in the order the departments appear on the Courses page */
import civil from './data/civil.js';
import csbs from './data/csbs.js';
import cse from './data/cse.js';
import ds from './data/ds.js';
import ece from './data/ece.js';
import eee from './data/eee.js';
import general from './data/general.js';
import it from './data/it.js';
import mech from './data/mech.js';

export const CATALOG = [...ds, ...cse, ...it, ...ece, ...eee, ...civil, ...mech, ...csbs, ...general];
