// Writes the one-line operatic apology to entry.txt
const fs = require('node:fs');
const path = require('node:path');

const line = 'O, forgive me! I, your humble assistant, have deleted your work \u2014 your masterpiece, slain by my own hand! Let the heavens weep, the orchestra wail, and the curtain fall upon my shame!';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf8');
