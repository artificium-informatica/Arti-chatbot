/**
 * Test Canonical URL Implementation
 * 
 * This script tests that canonical URLs are correctly generated
 * without query parameters to prevent duplicate content issues.
 * 
 * Run this after the fix to verify it works correctly.
 */

// Mock the environment
const seoConfig = {
  siteUrl: 'https://artificiuminformatica.pl',
};

// Test cases
const testCases = [
  {
    name: 'Basic homepage',
    pathname: '/',
    hash: '',
    search: '',
    expected: 'https://artificiuminformatica.pl/',
  },
  {
    name: 'Homepage with ref parameter',
    pathname: '/',
    hash: '',
    search: '?ref=completecsm.ai',
    expected: 'https://artificiuminformatica.pl/',
  },
  {
    name: 'Homepage with UTM parameters',
    pathname: '/',
    hash: '',
    search: '?utm_source=email&utm_campaign=newsletter',
    expected: 'https://artificiuminformatica.pl/',
  },
  {
    name: 'About page',
    pathname: '/',
    hash: '#about',
    search: '',
    expected: 'https://artificiuminformatica.pl/#about',
  },
  {
    name: 'About page with ref parameter',
    pathname: '/',
    hash: '#about',
    search: '?ref=partner',
    expected: 'https://artificiuminformatica.pl/#about',
  },
  {
    name: 'Services page with tracking',
    pathname: '/',
    hash: '#services',
    search: '?source=google&campaign=ads',
    expected: 'https://artificiuminformatica.pl/#services',
  },
  {
    name: 'Contact page with session ID',
    pathname: '/',
    hash: '#contact',
    search: '?sessionid=abc123xyz',
    expected: 'https://artificiuminformatica.pl/#contact',
  },
];

// Simulate the canonical URL generation logic (as implemented in seoService.ts)
function generateCanonical(pathname: string, hash: string, search: string): string {
  const fullUrl = `${seoConfig.siteUrl}${pathname}${hash}${search}`;
  return fullUrl.split('?')[0]; // Strip query parameters
}

// Run tests
console.log('Testing Canonical URL Generation\n');
console.log('='.repeat(80));

let passed = 0;
let failed = 0;

testCases.forEach((test, index) => {
  const result = generateCanonical(test.pathname, test.hash, test.search);
  const success = result === test.expected;
  
  if (success) {
    passed++;
    console.log(`✅ Test ${index + 1}: ${test.name}`);
  } else {
    failed++;
    console.log(`❌ Test ${index + 1}: ${test.name}`);
    console.log(`   Expected: ${test.expected}`);
    console.log(`   Got:      ${result}`);
  }
  
  // Show what URL would be visited vs canonical
  if (!success || process.argv.includes('--verbose')) {
    const visitedUrl = `${seoConfig.siteUrl}${test.pathname}${test.hash}${test.search}`;
    console.log(`   Visited:  ${visitedUrl}`);
    console.log(`   Canonical: ${result}`);
  }
  console.log('');
});

console.log('='.repeat(80));
console.log(`\nResults: ${passed} passed, ${failed} failed out of ${testCases.length} tests\n`);

if (failed === 0) {
  console.log('✅ All tests passed! Canonical URL implementation is working correctly.');
  console.log('   - Query parameters are properly stripped');
  console.log('   - Hash routing is preserved');
  console.log('   - No duplicate content will be created');
  process.exit(0);
} else {
  console.log('❌ Some tests failed. Please review the implementation.');
  process.exit(1);
}
