import './late.js';
import { start } from './show.js';
if (!/[?&]three=none/.test(location.search)) setTimeout(start, 0);
