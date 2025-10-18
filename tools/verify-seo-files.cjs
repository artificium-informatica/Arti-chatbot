#!/usr/bin/env node

/**
 * SEO Files Verification Script
 * 
 * Verifies that generated SEO files are correct and don't contain
 * the problematic React SPA script tag.
 * 
 * Usage: node tools/verify-seo-files.cjs
 */

const fs = require('fs');
const path = require('path');

const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const YELLOW = '\x1b[33m';
const RESET = '\x1b[0m';

let passed = 0;
let failed = 0;
let warnings = 0;

function log(message, color = RESET) {
  console.log(`${color}${message}${RESET}`);
}

function checkFile(filePath) {
  const relativePath = filePath.replace(process.cwd(), '.');
  
  if (!fs.existsSync(filePath)) {
    log(`✗ File not found: ${relativePath}`, RED);
    failed++;
    return false;
  }
  
  const content = fs.readFileSync(filePath, 'utf-8');
  const size = (content.length / 1024).toFixed(2);
  
  let fileOk = true;
  
  // Check 1: Should NOT contain React SPA script
  if (content.includes('<script type="module" src="/src/main.tsx">')) {
    log(`✗ ${relativePath} contains React SPA script tag!`, RED);
    log(`  This defeats SEO! Crawlers will load React.`, RED);
    failed++;
    fileOk = false;
  }
  
  // Check 2: Should contain explanatory comment
  if (!content.includes('do NOT load the SPA')) {
    log(`⚠ ${relativePath} missing explanatory comment`, YELLOW);
    warnings++;
  }
  
  // Check 3: Should contain full content (size check)
  if (content.length < 8000) { // ~8 KB minimum
    log(`⚠ ${relativePath} is too small (${size} KB)`, YELLOW);
    log(`  Expected 8-12 KB with full content`, YELLOW);
    warnings++;
  }
  
  // Check 4: Should contain keywords meta tag
  if (!content.includes('<meta name="keywords"')) {
    log(`✗ ${relativePath} missing keywords meta tag`, RED);
    failed++;
    fileOk = false;
  }
  
  // Check 5: Should contain proper heading structure
  if (!content.includes('<h1>') || !content.includes('<h2>')) {
    log(`✗ ${relativePath} missing proper heading structure`, RED);
    failed++;
    fileOk = false;
  }
  
  // Check 6: Should contain crawler detection
  if (!content.includes('bot|crawler|spider')) {
    log(`✗ ${relativePath} missing crawler detection`, RED);
    failed++;
    fileOk = false;
  }
  
  if (fileOk && warnings === 0) {
    log(`✓ ${relativePath} (${size} KB)`, GREEN);
    passed++;
  }
  
  return fileOk;
}

function main() {
  console.log('🔍 Verifying SEO files...\n');
  
  const seoDir = path.join(__dirname, '..', 'dist-seo');
  
  if (!fs.existsSync(seoDir)) {
    log('✗ dist-seo directory not found!', RED);
    log('  Run: npm run generate:seo', YELLOW);
    process.exit(1);
  }
  
  const pages = ['index.html', 'about.html', 'services.html', 'products.html', 'pricing.html', 'contact.html'];
  const locales = ['en', 'pl'];
  
  locales.forEach(locale => {
    log(`\nChecking ${locale.toUpperCase()} files:`, YELLOW);
    pages.forEach(page => {
      const filePath = path.join(seoDir, locale, page);
      checkFile(filePath);
    });
  });
  
  console.log('\n' + '='.repeat(60));
  console.log(`\n📊 Results:`);
  console.log(`   ✓ Passed: ${passed}`);
  if (warnings > 0) {
    console.log(`   ⚠ Warnings: ${warnings}`);
  }
  if (failed > 0) {
    log(`   ✗ Failed: ${failed}`, RED);
  }
  
  if (failed > 0) {
    log('\n❌ SEO verification FAILED!', RED);
    log('   Fix the issues above and regenerate:', YELLOW);
    log('   npm run generate:seo', YELLOW);
    process.exit(1);
  } else if (warnings > 0) {
    log('\n⚠️  SEO verification passed with warnings', YELLOW);
    log('   Consider addressing the warnings above', YELLOW);
  } else {
    log('\n✅ All SEO files are correct!', GREEN);
    log('   Ready for production deployment', GREEN);
  }
}

main();
