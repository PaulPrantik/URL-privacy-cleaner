// app.js
// UI logic for URL Privacy Cleaner.

document.addEventListener('DOMContentLoaded', () => {
    const inputUrl = document.getElementById('input-url');
    const btnClean = document.getElementById('btn-clean');
    const btnClear = document.getElementById('btn-clear');
    const chkKnown = document.getElementById('chk-known');
    const chkCustom = document.getElementById('chk-custom');
    const inputCustom = document.getElementById('input-custom');
    const inputAllow = document.getElementById('input-allow');

    const outputResult = document.getElementById('output-result');
    const outputReport = document.getElementById('output-report');
    const btnCopy = document.getElementById('btn-copy');

    btnClean.addEventListener('click', () => {
        const url = inputUrl.value.trim();
        if (!url) {
            alert('Please enter a URL.');
            return;
        }

        const options = {
            removeKnown: chkKnown.checked,
            removeCustom: chkCustom.checked,
            customParams: inputCustom.value.split(','),
            allowList: inputAllow.value.split(',')
        };

        const result = window.URL_CLEANER.cleanUrl(url, options);

        if (!result.success) {
            outputResult.textContent = 'Error: ' + result.error;
            outputReport.innerHTML = '';
            return;
        }

        outputResult.textContent = result.cleanedUrl;

        // Build report
        let reportHtml = '';
        const removedCount = Object.values(result.removedParams).reduce((a, b) => a + b, 0);

        if (removedCount === 0) {
            reportHtml = '<p>No tracking parameters detected. Your URL is already clean.</p>';
        } else {
            reportHtml = '<h4>Removal Report:</h4><ul>';
            for (const [param, count] of Object.entries(result.removedParams)) {
                reportHtml += `<li>${param}: Removed (${count} occurrence${count > 1 ? 's' : ''})</li>`;
            }
            reportHtml += '</ul>';
        }

        if (result.warnings.length > 0) {
            reportHtml += '<div class="warning">' + result.warnings.join('<br>') + '</div>';
        }

        outputReport.innerHTML = reportHtml;
    });

    btnClear.addEventListener('click', () => {
        inputUrl.value = '';
        outputResult.textContent = '';
        outputReport.innerHTML = '';
    });

    btnCopy.addEventListener('click', () => {
        const text = outputResult.textContent;
        if (!text || text.startsWith('Error:')) return;

        navigator.clipboard.writeText(text).then(() => {
            alert('Copied to clipboard!');
        }).catch(err => {
            alert('Failed to copy: ' + err);
        });
    });
});
