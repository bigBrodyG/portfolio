#!/usr/bin/env node
/**
 * Helper script to find available icons
 * Usage: node scripts/find-icon.js react
 */

const fs = require('fs');
const path = require('path');

const ICONS_PATH = path.join(__dirname, '../src/components/icons');
const searchTerm = process.argv[2];

if (!searchTerm) {
  console.log('Usage: node scripts/find-icon.js <search-term>');
  console.log('Example: node scripts/find-icon.js react');
  process.exit(1);
}

// Read all icon files
const files = fs.readdirSync(ICONS_PATH)
  .filter(f => f.endsWith('.tsx') && f !== 'index.tsx' && f !== 'icon-showcase.tsx')
  .map(f => f.replace('.tsx', ''));

// Filter by search term
const matches = files.filter(name => 
  name.toLowerCase().includes(searchTerm.toLowerCase())
);

if (matches.length === 0) {
  console.log(`❌ No icons found matching "${searchTerm}"`);
  console.log('\nTry browsing all icons at: https://devicon.dev/');
  process.exit(0);
}

// Convert to component names
function toPascalCase(str) {
  return str
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

console.log(`\n✨ Found ${matches.length} icon(s) matching "${searchTerm}":\n`);

matches.forEach(name => {
  const componentName = `Icon${toPascalCase(name)}`;
  console.log(`  📦 ${name}`);
  console.log(`     Component: ${componentName}`);
  console.log(`     Import: import { ${componentName} } from '@/components/icons';`);
  console.log(`     Usage: <${componentName} className="w-8 h-8" />\n`);
});

console.log(`\nℹ️  Total icons available: ${files.length}`);
