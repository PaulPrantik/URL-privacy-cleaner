// verify-logic.js
// Standalone runner to verify core logic without browser

// Mock the environment
global.window = {};
// Manually import logic (since it's not a module in the browser, I'll load it)
const fs = require('fs');
const path = require('path');

// Read files
const trackingRules = fs.readFileSync('js/tracking-rules.js', 'utf8');
const urlCleaner = fs.readFileSync('js/url-cleaner.js', 'utf8');

// Evaluate them
eval(trackingRules);
eval(urlCleaner);

const tests = [
    { name: 'Remove utm_source', url: 'https://example.com/?utm_source=google', expected: 'https://example.com/', options: { removeKnown: true } },
    { name: 'Remove gclid', url: 'https://example.com/?gclid=ABC', expected: 'https://example.com/', options: { removeKnown: true } },
    { name: 'Preserve functional id', url: 'https://example.com/?id=123', expected: 'https://example.com/?id=123', options: { removeKnown: true } },
    { name: 'Preserve fragment', url: 'https://example.com/?utm_source=a#hash', expected: 'https://example.com/#hash', options: { removeKnown: true } }
];

console.log('Running tests...');
let allPassed = true;
tests.forEach(test => {
    const result = window.URL_CLEANER.cleanUrl(test.url, test.options);
    const actual = result.success ? result.cleanedUrl : null;
    if (actual === test.expected) {
        console.log(`PASS: ${test.name}`);
    } else {
        console.log(`FAIL: ${test.name} (Expected: ${test.expected}, Actual: ${actual})`);
        allPassed = false;
    }
});

if (allPassed) console.log('All tests passed!');
else process.exit(1);
