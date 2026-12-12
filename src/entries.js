import instructions from './instructions.js';
import { getCoreEntries } from './core.js';
import { getClaudeEntries } from './claude.js';
import { getBrowserEntries } from './browser.js';

export const getInstructions = () => instructions;

export const getEntries = (fns) => ([
    ...getCoreEntries(fns),
    ...getClaudeEntries(fns),
    ...getBrowserEntries(fns),
]);
