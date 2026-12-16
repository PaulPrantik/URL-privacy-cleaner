// tests.js
// Test runner and cases for URL Privacy Cleaner.

const tests = [
    { name: 'Remove utm_source', url: 'https://example.com/?utm_source=google', expected: 'https://example.com/', options: { removeKnown: true } },
    { name: 'Remove gclid', url: 'https://example.com/?gclid=ABC', expected: 'https://example.com/', options: { removeKnown: true } },
    { name: 'Preserve functional id', url: 'https://example.com/?id=123', expected: 'https://example.com/?id=123', options: { removeKnown: true } },
    { name: 'Handle invalid URL', url: 'not-a-url', expected: null, options: {} },
    { name: 'Preserve fragment', url: 'https://example.com/?utm_source=a#hash', expected: 'https://example.com/#hash', options: { removeKnown: true } }
];

function runTests() {
    let passed = 0;
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';

    tests.forEach(test => {
        const result = window.URL_CLEANER.cleanUrl(test.url, test.options);
        const actual = result.success ? result.cleanedUrl : null;
        const isPassed = actual === test.expected;
        if (isPassed) passed++;

        const div = document.createElement('div');
        div.innerHTML = `<strong>${test.name}</strong>: ${isPassed ? 'PASS' : 'FAIL'} (Expected: ${test.expected}, Actual: ${actual})`;
        div.style.color = isPassed ? 'green' : 'red';
        resultsDiv.appendChild(div);
    });

    const summary = document.createElement('p');
    summary.textContent = `Total: ${tests.length}, Passed: ${passed}, Failed: ${tests.length - passed}`;
    resultsDiv.appendChild(summary);
}
