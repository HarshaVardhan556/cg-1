/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const files = [
  'app/resources/whats-new/page.tsx',
  'app/resources/blog/page.tsx',
  'app/resources/community/page.tsx',
  'app/resources/events/page.tsx',
  'app/resources/support/page.tsx'
];

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  
  // Replace variables
  content = content.replace(/const INDIGO = "#[0-9A-Fa-f]+";/, 'const LIME = "#AAFF00";');
  content = content.replace(/const EMERALD = "#[0-9A-Fa-f]+";/, 'const LIME = "#AAFF00";');
  content = content.replace(/const VIOLET = "#[0-9A-Fa-f]+";/, 'const LIME = "#AAFF00";');
  content = content.replace(/const AMBER = "#[0-9A-Fa-f]+";/, 'const LIME = "#AAFF00";');
  content = content.replace(/const CYAN = "#[0-9A-Fa-f]+";/, 'const LIME = "#AAFF00";');
  
  // Replace usages
  content = content.replace(/INDIGO/g, 'LIME');
  content = content.replace(/EMERALD/g, 'LIME');
  content = content.replace(/VIOLET/g, 'LIME');
  content = content.replace(/AMBER/g, 'LIME');
  content = content.replace(/CYAN/g, 'LIME');
  
  // Replace RGBs
  content = content.replace(/rgba\(99,102,241,/g, 'rgba(170,255,0,');
  content = content.replace(/rgba\(16,185,129,/g, 'rgba(170,255,0,');
  content = content.replace(/rgba\(139,92,246,/g, 'rgba(170,255,0,');
  content = content.replace(/rgba\(245,158,11,/g, 'rgba(170,255,0,');
  content = content.replace(/rgba\(6,182,212,/g, 'rgba(170,255,0,');
  
  // Replace BG
  content = content.replace(/const BG = "#[0-9A-Fa-f]+";/, 'const BG = "#030A14";');
  
  fs.writeFileSync(f, content);
});
console.log('Done!');
