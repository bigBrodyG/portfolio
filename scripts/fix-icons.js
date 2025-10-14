#!/usr/bin/env node
/**
 * Fix React incompatible SVG attributes in icon files
 */

const fs = require('fs');
const path = require('path');

const ICONS_PATH = path.join(__dirname, '../src/components/icons');

function fixSvgAttributes(content) {
  let fixed = content;
  
  // Convert XML namespace attributes to React-compatible format
  fixed = fixed.replace(/xlink:href=/g, 'xlinkHref=');
  
  // Convert hyphenated attributes to camelCase
  fixed = fixed.replace(/fill-opacity=/g, 'fillOpacity=');
  fixed = fixed.replace(/fill-rule=/g, 'fillRule=');
  fixed = fixed.replace(/clip-path=/g, 'clipPath=');
  fixed = fixed.replace(/clip-rule=/g, 'clipRule=');
  fixed = fixed.replace(/stroke-width=/g, 'strokeWidth=');
  fixed = fixed.replace(/stroke-linecap=/g, 'strokeLinecap=');
  fixed = fixed.replace(/stroke-linejoin=/g, 'strokeLinejoin=');
  fixed = fixed.replace(/stroke-dasharray=/g, 'strokeDasharray=');
  fixed = fixed.replace(/stroke-dashoffset=/g, 'strokeDashoffset=');
  fixed = fixed.replace(/stroke-miterlimit=/g, 'strokeMiterlimit=');
  fixed = fixed.replace(/stroke-opacity=/g, 'strokeOpacity=');
  fixed = fixed.replace(/stop-color=/g, 'stopColor=');
  fixed = fixed.replace(/stop-opacity=/g, 'stopOpacity=');
  fixed = fixed.replace(/font-family=/g, 'fontFamily=');
  fixed = fixed.replace(/font-size=/g, 'fontSize=');
  fixed = fixed.replace(/font-weight=/g, 'fontWeight=');
  fixed = fixed.replace(/text-anchor=/g, 'textAnchor=');
  fixed = fixed.replace(/text-decoration=/g, 'textDecoration=');
  
  return fixed;
}

function main() {
  console.log('🔧 Fixing SVG attributes in icon files...\n');
  
  const files = fs.readdirSync(ICONS_PATH)
    .filter(f => f.endsWith('.tsx') && f !== 'index.tsx');
  
  let fixedCount = 0;
  
  files.forEach(file => {
    const filePath = path.join(ICONS_PATH, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    
    if (content.includes('xlink:') || content.includes('-opacity=') || content.includes('-rule=')) {
      const fixed = fixSvgAttributes(content);
      fs.writeFileSync(filePath, fixed, 'utf-8');
      fixedCount++;
      console.log(`✓ Fixed: ${file}`);
    }
  });
  
  console.log(`\n✅ Fixed ${fixedCount} icon files!`);
}

main();
