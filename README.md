# Carnnia UI Suite Bootstrap Theme

A custom Drupal theme based on UI Suite Bootstrap, generated using the starterkit split method.

## Overview

This theme extends the UI Suite Bootstrap base theme with custom SCSS compilation for each component. It uses Bootstrap 5 and provides a comprehensive set of UI components.

## Requirements

- Node.js and npm (for SCSS compilation)
- Drupal 11
- UI Suite Bootstrap base theme
- Bootstrap library (installed in `/web/libraries/bootstrap`)

## Installation

1. Install npm dependencies:
   ```bash
   cd /var/www/onboarding/sandbox.house.gov/web/themes/custom/carnnia_ui_suite_bootstrap
   npm install
   ```

2. Build the CSS files:
   ```bash
   npm run build
   ```

## Build Commands

The theme includes several npm scripts for SCSS compilation:

### `npm run build`
Compiles all SCSS files to CSS in **expanded** format (development mode).

**Output:**
- `assets/css/styles.css` - Main theme styles
- `assets/css/ckeditor5.css` - CKEditor 5 styles
- `assets/css/form/form-required.css` - Form required field styles
- `components/*/styles/*.css` - Individual component styles

### `npm run build:production`
Compiles all SCSS files to CSS in **minified** format (production mode).

Use this command when deploying to production for optimized file sizes.

### `npm run watch`
Watches SCSS files for changes and automatically recompiles.

**Note:** Requires `chokidar` package. Install with:
```bash
npm install --save-dev chokidar
```

## Project Structure

```
carnnia_ui_suite_bootstrap/
├── assets/
│   ├── css/                    # Compiled CSS files (generated)
│   │   ├── styles.css
│   │   ├── ckeditor5.css
│   │   └── form/
│   │       └── form-required.css
│   └── scss/                   # Source SCSS files
│       ├── _bootstrap-variables.scss
│       ├── _custom-variables.scss
│       ├── _configuration-import.scss
│       ├── _bootstrap.scss
│       ├── styles.scss
│       ├── ckeditor5.scss
│       └── form/
│           ├── _import.form-required.scss
│           └── form-required.scss
├── components/                 # Bootstrap components
│   ├── accordion/
│   │   └── styles/
│   │       ├── accordion.scss
│   │       └── accordion.css   # (generated)
│   ├── alert/
│   ├── badge/
│   ├── breadcrumb/
│   ├── button_group/
│   ├── card/
│   ├── carousel/
│   ├── close_button/
│   ├── dropdown/
│   ├── list_group/
│   ├── modal/
│   ├── nav/
│   ├── navbar/
│   ├── offcanvas/
│   ├── pagination/
│   ├── progress/
│   ├── spinner/
│   ├── table/
│   └── toast/
├── templates/                  # Twig templates
├── config/                     # Theme configuration
├── build-scss.js               # Build script
├── fix-scss-paths.js           # Path correction utility
├── package.json                # npm configuration
└── README.md                   # This file
```

## Customization

### Customizing Bootstrap Variables

Edit the following SCSS files to customize Bootstrap:

- **`assets/scss/_bootstrap-variables.scss`** - Override Bootstrap default variables
- **`assets/scss/_custom-variables.scss`** - Add your custom variables

After making changes, run `npm run build` to recompile.

### Adding Custom Styles

Add your custom SCSS to:
- Main styles: `assets/scss/styles.scss`
- Component-specific styles: `components/[component]/styles/[component].scss`

### Component-Level Compilation

Each component has its own SCSS file that compiles independently. This allows for:
- Modular styling
- Better organization
- Easier maintenance
- Selective loading

## SCSS Import Paths

All SCSS files use absolute paths to the Bootstrap library:
```scss
@import '/var/www/onboarding/sandbox.house.gov/web/libraries/bootstrap/scss/functions';
```

If you move the theme or libraries, update the paths in:
- `assets/scss/_configuration-import.scss`
- Component SCSS files (use `fix-scss-paths.js` to automate this)

## Troubleshooting

### CSS Files Not Found
If you see missing CSS errors in Drupal:
```bash
npm run build
```

### SCSS Import Errors
If you see "Can't find stylesheet to import" errors:
1. Verify Bootstrap library is installed in `/web/libraries/bootstrap`
2. Check import paths in SCSS files
3. Run `node fix-scss-paths.js` to correct component paths

### Deprecation Warnings
The SCSS compilation may show deprecation warnings from Bootstrap's use of older Sass syntax. These are harmless and can be ignored. Bootstrap will update these in future versions.

## Development Workflow

1. **Make SCSS changes** in source files
2. **Build CSS**: `npm run build`
3. **Clear Drupal cache**: `drush cr`
4. **Test changes** in browser

For faster development, use watch mode:
```bash
npm run watch
```

## Production Deployment

Before deploying to production:

1. Build minified CSS:
   ```bash
   npm run build:production
   ```

2. Commit the compiled CSS files to version control (recommended) or ensure the build step is part of your deployment process.

3. Clear Drupal caches:
   ```bash
   drush cr
   ```

## Maintenance

### Updating Bootstrap

When updating the Bootstrap library:

1. Update the library in `/web/libraries/bootstrap`
2. Rebuild CSS: `npm run build`
3. Test thoroughly for any breaking changes

### Adding New Components

To add a new component:

1. Create component directory: `components/[component-name]/`
2. Create SCSS file: `components/[component-name]/styles/[component-name].scss`
3. Add imports:
   ```scss
   @import '../../../assets/scss/configuration-import';
   @import '/var/www/onboarding/sandbox.house.gov/web/libraries/bootstrap/scss/[component-name]';
   ```
4. Run `npm run build`
5. The build script will automatically detect and compile the new component

### Version Control

**Recommended files to commit:**
- All `.scss` source files
- All `.css` compiled files (ensures production readiness)
- `package.json`
- `build-scss.js`
- `fix-scss-paths.js`

**Files to ignore:**
- `node_modules/`

## Support

For issues related to:
- **UI Suite Bootstrap**: See [UI Suite Bootstrap documentation](https://www.drupal.org/project/ui_suite_bootstrap)
- **Bootstrap**: See [Bootstrap documentation](https://getbootstrap.com/docs/)
- **This theme**: Contact the theme maintainer

## License

This theme inherits the license from its parent theme (UI Suite Bootstrap) and Drupal core.
