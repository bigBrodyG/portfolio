#!/usr/bin/env node
/**
 * Script to generate React icon components from devicon-master SVG files
 * Usage: npm run generate-icons
 */

const fs = require('fs');
const path = require('path');

const DEVICON_PATH = path.join(__dirname, '../devicon-master/devicon-master');
const ICONS_OUTPUT_PATH = path.join(__dirname, '../src/components/icons');
const DEVICON_JSON = path.join(DEVICON_PATH, 'devicon.json');

/**
 * @typedef {Object} DeviconEntry
 * @property {string} name
 * @property {string[]} [altnames]
 * @property {string[]} tags
 * @property {Object} versions
 * @property {string[]} versions.svg
 * @property {string[]} [versions.font]
 * @property {string} [color]
 */

function toPascalCase(str) {
  return str
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

function generateIconComponent(
  iconName,
  svgContent,
  variant = 'original'
) {
  // Extract viewBox and paths from SVG
  const viewBoxMatch = svgContent.match(/viewBox="([^"]*)"/);
  const viewBox = viewBoxMatch ? viewBoxMatch[1] : '0 0 128 128';
  
  // Remove the outer <svg> tag but keep the inner content
  let innerSvg = svgContent
    .replace(/<svg[^>]*>/, '')
    .replace(/<\/svg>/, '')
    .trim();

  // Replace any xmlns attributes that might be in inner elements
  innerSvg = innerSvg.replace(/xmlns="[^"]*"/g, '');
  
  // Convert XML namespace attributes to React-compatible format
  // xlink:href -> xlinkHref
  innerSvg = innerSvg.replace(/xlink:href=/g, 'xlinkHref=');
  
  // Convert other common XML attributes to camelCase
  innerSvg = innerSvg.replace(/fill-opacity=/g, 'fillOpacity=');
  innerSvg = innerSvg.replace(/fill-rule=/g, 'fillRule=');
  innerSvg = innerSvg.replace(/clip-path=/g, 'clipPath=');
  innerSvg = innerSvg.replace(/clip-rule=/g, 'clipRule=');
  innerSvg = innerSvg.replace(/stroke-width=/g, 'strokeWidth=');
  innerSvg = innerSvg.replace(/stroke-linecap=/g, 'strokeLinecap=');
  innerSvg = innerSvg.replace(/stroke-linejoin=/g, 'strokeLinejoin=');
  innerSvg = innerSvg.replace(/stroke-dasharray=/g, 'strokeDasharray=');
  innerSvg = innerSvg.replace(/stroke-dashoffset=/g, 'strokeDashoffset=');
  innerSvg = innerSvg.replace(/stop-color=/g, 'stopColor=');
  innerSvg = innerSvg.replace(/stop-opacity=/g, 'stopOpacity=');
  innerSvg = innerSvg.replace(/font-family=/g, 'fontFamily=');
  innerSvg = innerSvg.replace(/font-size=/g, 'fontSize=');
  innerSvg = innerSvg.replace(/text-anchor=/g, 'textAnchor=');
  
  const componentName = `Icon${toPascalCase(iconName)}`;
  
  return `import { SVGProps } from "react";

export function ${componentName}(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" {...props}>
      ${innerSvg}
    </svg>
  );
}
`;
}

function generateIconsFromDevicon() {
  console.log('📦 Reading devicon.json...');
  const deviconData = JSON.parse(
    fs.readFileSync(DEVICON_JSON, 'utf-8')
  );

  const generatedIcons = [];
  const skippedIcons = [];

  console.log(`\n🔍 Found ${deviconData.length} icons in devicon.json`);
  console.log('🚀 Generating icon components...\n');

  for (const icon of deviconData) {
    const iconName = icon.name;
    const iconDir = path.join(DEVICON_PATH, 'icons', iconName);

    // Check if directory exists
    if (!fs.existsSync(iconDir)) {
      skippedIcons.push(`${iconName} (directory not found)`);
      continue;
    }

    // Prefer 'original' or 'plain' variant
    const preferredVariants = ['original', 'plain', 'line'];
    let svgFile = null;
    let variant = '';

    for (const v of preferredVariants) {
      if (icon.versions.svg.includes(v)) {
        const testFile = path.join(iconDir, `${iconName}-${v}.svg`);
        if (fs.existsSync(testFile)) {
          svgFile = testFile;
          variant = v;
          break;
        }
      }
    }

    // Fallback to any available SVG
    if (!svgFile && icon.versions.svg.length > 0) {
      const fallbackVariant = icon.versions.svg[0];
      const testFile = path.join(iconDir, `${iconName}-${fallbackVariant}.svg`);
      if (fs.existsSync(testFile)) {
        svgFile = testFile;
        variant = fallbackVariant;
      }
    }

    if (!svgFile) {
      skippedIcons.push(`${iconName} (no SVG found)`);
      continue;
    }

    try {
      // Read SVG content
      const svgContent = fs.readFileSync(svgFile, 'utf-8');
      
      // Generate component
      const componentCode = generateIconComponent(iconName, svgContent, variant);
      
      // Write to file
      const outputFile = path.join(ICONS_OUTPUT_PATH, `${iconName}.tsx`);
      fs.writeFileSync(outputFile, componentCode, 'utf-8');
      
      generatedIcons.push(iconName);
      process.stdout.write('.');
    } catch (error) {
      skippedIcons.push(`${iconName} (error: ${error})`);
    }
  }

  // Generate index.tsx with all exports
  console.log('\n\n📝 Generating index.tsx...');
  const indexContent = generatedIcons
    .sort()
    .map(icon => `export * from './${icon}';`)
    .join('\n') + '\n';
  
  fs.writeFileSync(
    path.join(ICONS_OUTPUT_PATH, 'index.tsx'),
    indexContent,
    'utf-8'
  );

  // Print summary
  console.log('\n\n✅ Generation complete!');
  console.log(`   Generated: ${generatedIcons.length} icons`);
  console.log(`   Skipped: ${skippedIcons.length} icons`);
  
  if (skippedIcons.length > 0 && skippedIcons.length < 20) {
    console.log('\n⚠️  Skipped icons:');
    skippedIcons.forEach(icon => console.log(`   - ${icon}`));
  }
}

// Run the script
generateIconsFromDevicon();
