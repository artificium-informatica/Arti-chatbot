/**
 * Copy Static SEO Files to Dist
 * 
 * Copies the generated static SEO HTML files to the dist folder after build.
 * These files will be served to web crawlers.
 * 
 * Usage: node tools/copy-seo-files.js
 */

const fs = require('fs');
const path = require('path');

function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  
  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach(childItemName => {
      copyRecursiveSync(
        path.join(src, childItemName),
        path.join(dest, childItemName)
      );
    });
  } else {
    fs.copyFileSync(src, dest);
    console.log(`✓ Copied: ${dest.replace(process.cwd(), '.')}`);
  }
}

function main() {
  const seoDir = path.join(__dirname, '..', 'dist-seo');
  const distDir = path.join(__dirname, '..', 'dist');
  
  if (!fs.existsSync(seoDir)) {
    console.error('❌ Error: dist-seo directory not found!');
    console.log('Please run: node tools/generate-static-seo.js first');
    process.exit(1);
  }
  
  if (!fs.existsSync(distDir)) {
    console.error('❌ Error: dist directory not found!');
    console.log('Please run: npm run build first');
    process.exit(1);
  }
  
  console.log('Copying static SEO files to dist...\n');
  
  // Create a _seo directory in dist for crawler-specific files
  const seoTargetDir = path.join(distDir, '_seo');
  
  copyRecursiveSync(seoDir, seoTargetDir);
  
  console.log('\n✨ All SEO files copied successfully!');
  console.log(`\nFiles are in: ${seoTargetDir.replace(process.cwd(), '.')}`);
}

main();
