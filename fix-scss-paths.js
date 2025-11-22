#!/usr/bin/env node

/**
 * Fix SCSS import paths in component files.
 *
 * Changes relative paths like:
 *   @import '../../../../../libraries/bootstrap/scss/accordion';
 *
 * To absolute paths like:
 *   @import '/var/www/onboarding/sandbox.house.gov/web/libraries/bootstrap/scss/accordion';
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const themeRoot = __dirname;
const librariesPath = '/var/www/onboarding/sandbox.house.gov/web/libraries';

// Find all component SCSS files
const componentsDir = path.join(themeRoot, 'components');

function fixScssFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // Fix the relative path to libraries
  const oldPattern = /@import\s+['"]\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/libraries\//g;
  if (content.match(oldPattern)) {
    content = content.replace(
      oldPattern,
      `@import '${librariesPath}/`
    );
    modified = true;
    console.log(`Fixed: ${path.relative(themeRoot, filePath)}`);
  }

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
  }

  return modified;
}

function processDirectory(dir) {
  let fixedCount = 0;

  if (!fs.existsSync(dir)) {
    console.error(`Directory not found: ${dir}`);
    return fixedCount;
  }

  const items = fs.readdirSync(dir, { withFileTypes: true });

  for (const item of items) {
    const fullPath = path.join(dir, item.name);

    if (item.isDirectory()) {
      fixedCount += processDirectory(fullPath);
    } else if (item.isFile() && item.name.endsWith('.scss')) {
      if (fixScssFile(fullPath)) {
        fixedCount++;
      }
    }
  }

  return fixedCount;
}

console.log('🔧 Fixing SCSS import paths...\n');

const fixedCount = processDirectory(componentsDir);

console.log(`\n✓ Fixed ${fixedCount} file(s)\n`);
