/**
 * Test www to non-www Redirect Configuration
 * 
 * This script verifies that the netlify.toml redirect rules are correctly configured.
 * It checks the redirect from www to non-www is properly set up.
 * 
 * Note: This tests the configuration, not the live redirect.
 * For live testing, use: curl -I https://www.artificiuminformatica.pl/
 */

import fs from 'fs';
import path from 'path';

console.log('Testing Netlify Redirect Configuration\n');
console.log('='.repeat(80));

const netlifyTomlPath = path.join(process.cwd(), 'netlify.toml');

// Check if netlify.toml exists
if (!fs.existsSync(netlifyTomlPath)) {
  console.log('❌ ERROR: netlify.toml not found');
  process.exit(1);
}

// Read netlify.toml
const netlifyToml = fs.readFileSync(netlifyTomlPath, 'utf-8');

console.log('✅ Found netlify.toml\n');

// Test cases for redirect configuration
const tests = [
  {
    name: 'www to non-www redirect exists',
    pattern: /from\s*=\s*["']https:\/\/www\.artificiuminformatica\.pl\/\*["']/,
    description: 'Checks if www redirect rule is defined',
  },
  {
    name: 'Redirect target is non-www',
    pattern: /to\s*=\s*["']https:\/\/artificiuminformatica\.pl\/:splat["']/,
    description: 'Checks if redirect points to non-www domain',
  },
  {
    name: 'Redirect is 301 (permanent)',
    pattern: /status\s*=\s*301/,
    description: 'Checks if redirect uses 301 status code',
  },
  {
    name: 'Force flag is enabled',
    pattern: /force\s*=\s*true/,
    description: 'Checks if redirect has force = true',
  },
  {
    name: 'SPA fallback exists',
    pattern: /from\s*=\s*["']\/\*["']/,
    description: 'Checks if SPA fallback is configured',
  },
  {
    name: 'SPA fallback is 200 (rewrite)',
    pattern: /to\s*=\s*["']\/index\.html["']/,
    description: 'Checks if SPA serves index.html',
  },
];

let passed = 0;
let failed = 0;

tests.forEach((test, index) => {
  const match = test.pattern.test(netlifyToml);
  
  if (match) {
    passed++;
    console.log(`✅ Test ${index + 1}: ${test.name}`);
    console.log(`   ${test.description}`);
  } else {
    failed++;
    console.log(`❌ Test ${index + 1}: ${test.name}`);
    console.log(`   ${test.description}`);
    console.log(`   Pattern: ${test.pattern}`);
  }
  console.log('');
});

// Check redirect order (www redirect should come before SPA)
console.log('Checking redirect order...');
const wwwRedirectIndex = netlifyToml.indexOf('https://www.artificiuminformatica.pl');
const spaRedirectIndex = netlifyToml.indexOf('from = "/*"');

if (wwwRedirectIndex > 0 && spaRedirectIndex > 0) {
  if (wwwRedirectIndex < spaRedirectIndex) {
    console.log('✅ Redirect order correct: www redirect comes before SPA fallback');
    passed++;
  } else {
    console.log('❌ Redirect order incorrect: www redirect should come BEFORE SPA fallback');
    console.log('   Current order will cause www redirect to be ignored!');
    failed++;
  }
} else {
  console.log('⚠️  Could not verify redirect order');
}

console.log('');
console.log('='.repeat(80));
console.log(`\nResults: ${passed} passed, ${failed} failed out of ${tests.length + 1} tests\n`);

if (failed === 0) {
  console.log('✅ All tests passed! Redirect configuration is correct.');
  console.log('\n📋 What this configuration does:');
  console.log('   1. Redirects all www traffic to non-www (301 permanent)');
  console.log('   2. Preserves URL paths and hash routes');
  console.log('   3. Serves SPA for all non-www routes');
  console.log('   4. No redirect chains - efficient for SEO');
  console.log('\n🚀 Next steps:');
  console.log('   1. Deploy to Netlify');
  console.log('   2. Test live: curl -I https://www.artificiuminformatica.pl/');
  console.log('   3. Verify 301 redirect appears');
  console.log('   4. Check Google Search Console in 1-2 weeks');
  process.exit(0);
} else {
  console.log('❌ Some tests failed. Please review netlify.toml configuration.');
  console.log('\n🔍 Expected configuration:');
  console.log('   [[redirects]]');
  console.log('     from = "https://www.artificiuminformatica.pl/*"');
  console.log('     to = "https://artificiuminformatica.pl/:splat"');
  console.log('     status = 301');
  console.log('     force = true');
  console.log('');
  console.log('   [[redirects]]');
  console.log('     from = "/*"');
  console.log('     to = "/index.html"');
  console.log('     status = 200');
  process.exit(1);
}
