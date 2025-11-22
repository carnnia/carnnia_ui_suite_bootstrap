#!/usr/bin/env node

/**
 * Build script to compile all SCSS files for carnnia_ui_suite_bootstrap theme.
 *
 * Usage:
 *   npm run build              - Compile SCSS to CSS (expanded)
 *   npm run build:production   - Compile SCSS to CSS (minified)
 *   npm run watch              - Watch and recompile on changes
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Parse command line arguments
const args = process.argv.slice(2);
const isMinified = args.includes('--minified');
const isWatch = args.includes('--watch');

// Configuration
const themeRoot = __dirname;
const outputStyle = isMinified ? 'compressed' : 'expanded';

// Define SCSS to CSS mappings
const scssFiles = [
  // Main styles
  {
    input: 'assets/scss/styles.scss',
    output: 'assets/css/styles.css'
  },
  // CKEditor styles
  {
    input: 'assets/scss/ckeditor5.scss',
    output: 'assets/css/ckeditor5.css'
  },
  // Form styles
  {
    input: 'assets/scss/form/form-required.scss',
    output: 'assets/css/form/form-required.css'
  }
];

// Find all component SCSS files
const componentsDir = path.join(themeRoot, 'components');
if (fs.existsSync(componentsDir)) {
  const componentFolders = fs.readdirSync(componentsDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  componentFolders.forEach(component => {
    const scssPath = path.join('components', component, 'styles', `${component}.scss`);
    const cssPath = path.join('components', component, 'styles', `${component}.css`);
    const fullScssPath = path.join(themeRoot, scssPath);

    if (fs.existsSync(fullScssPath)) {
      scssFiles.push({
        input: scssPath,
        output: cssPath
      });
    }
  });
}

/**
 * Create directory if it doesn't exist
 */
function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
}

/**
 * Compile a single SCSS file
 */
function compileSCSS(inputPath, outputPath) {
  const fullInputPath = path.join(themeRoot, inputPath);
  const fullOutputPath = path.join(themeRoot, outputPath);

  if (!fs.existsSync(fullInputPath)) {
    console.warn(`⚠️  SCSS file not found: ${inputPath}`);
    return false;
  }

  ensureDir(fullOutputPath);

  try {
    const sassCmd = `npx sass "${fullInputPath}" "${fullOutputPath}" --style=${outputStyle} --no-source-map`;
    execSync(sassCmd, { stdio: 'inherit' });
    console.log(`✓ Compiled: ${inputPath} → ${outputPath}`);
    return true;
  } catch (error) {
    console.error(`✗ Error compiling ${inputPath}:`, error.message);
    return false;
  }
}

/**
 * Compile all SCSS files
 */
function compileAll() {
  console.log('\n🎨 Compiling SCSS files...\n');
  console.log(`Output style: ${outputStyle}\n`);

  let successCount = 0;
  let errorCount = 0;

  scssFiles.forEach(({ input, output }) => {
    if (compileSCSS(input, output)) {
      successCount++;
    } else {
      errorCount++;
    }
  });

  console.log('\n' + '='.repeat(50));
  console.log(`✓ Successfully compiled: ${successCount} file(s)`);
  if (errorCount > 0) {
    console.log(`✗ Failed to compile: ${errorCount} file(s)`);
  }
  console.log('='.repeat(50) + '\n');

  return errorCount === 0;
}

/**
 * Watch mode
 */
function watch() {
  console.log('👀 Watching SCSS files for changes...\n');
  console.log('Press Ctrl+C to stop\n');

  // Initial compilation
  compileAll();

  // Watch all SCSS files
  const watchPaths = scssFiles.map(f => path.join(themeRoot, f.input));

  // Also watch the shared configuration files
  watchPaths.push(path.join(themeRoot, 'assets/scss/_configuration-import.scss'));
  watchPaths.push(path.join(themeRoot, 'assets/scss/_bootstrap-variables.scss'));
  watchPaths.push(path.join(themeRoot, 'assets/scss/_custom-variables.scss'));
  watchPaths.push(path.join(themeRoot, 'assets/scss/_bootstrap.scss'));

  const chokidar = require('chokidar');
  const watcher = chokidar.watch(watchPaths, {
    persistent: true,
    ignoreInitial: true
  });

  watcher.on('change', (changedPath) => {
    console.log(`\n📝 Changed: ${path.relative(themeRoot, changedPath)}`);
    compileAll();
  });

  watcher.on('error', error => {
    console.error('Watcher error:', error);
  });
}

// Main execution
if (isWatch) {
  // Check if chokidar is installed
  try {
    require.resolve('chokidar');
    watch();
  } catch (e) {
    console.error('❌ Error: chokidar is required for watch mode.');
    console.error('Install it with: npm install --save-dev chokidar');
    process.exit(1);
  }
} else {
  const success = compileAll();
  process.exit(success ? 0 : 1);
}
