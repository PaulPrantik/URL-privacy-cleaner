// url-cleaner.js
// Logic for URL cleaning.

/**
 * Validates the URL and cleans tracking parameters.
 * @param {string} urlString
 * @param {Object} options
 * @param {boolean} options.removeKnown
 * @param {boolean} options.removeCustom
 * @param {string[]} options.customParams
 * @param {string[]} options.allowList
 * @returns {Object} { cleanedUrl: string, removedParams: Object, warnings: string[] }
 */
function cleanUrl(urlString, options = {}) {
    try {
        const url = new URL(urlString);

        // Validation
        if (!['http:', 'https:'].includes(url.protocol)) {
            throw new Error('Unsupported protocol: ' + url.protocol);
        }
        if (url.username || url.password) {
            throw new Error('URL contains embedded credentials.');
        }

        const params = new URLSearchParams(url.search);
        const removedParams = {};
        const warnings = [];

        // Normalize custom parameters and allowList
        const customToRemove = (options.customParams || []).map(p => p.trim().toLowerCase()).filter(p => p);
        const allowList = (options.allowList || []).map(p => p.trim().toLowerCase()).filter(p => p);

        const newParams = new URLSearchParams();

        // Process parameters
        // We need to iterate over all entries to support duplicates
        for (const [key, value] of params.entries()) {
            const lowerKey = key.toLowerCase();

            // Check sensitivity
            if (window.TRACKING_RULES.isSensitiveParameter(key)) {
                warnings.push(`Warning: The URL contains a potentially sensitive parameter: "${key}".`);
            }

            // Determine if to remove
            let shouldRemove = false;

            // 1. Allowlist override
            if (allowList.includes(lowerKey)) {
                shouldRemove = false;
            } else {
                // 2. Check tracking rules
                if (options.removeKnown && window.TRACKING_RULES.isTrackingParameter(key)) {
                    shouldRemove = true;
                }
                // 3. Check custom removal
                if (options.removeCustom && customToRemove.includes(lowerKey)) {
                    shouldRemove = true;
                }
            }

            if (shouldRemove) {
                removedParams[key] = (removedParams[key] || 0) + 1;
            } else {
                newParams.append(key, value);
            }
        }

        url.search = newParams.toString();

        return {
            cleanedUrl: url.toString(),
            removedParams,
            warnings,
            success: true
        };
    } catch (e) {
        return { success: false, error: e.message };
    }
}

window.URL_CLEANER = {
    cleanUrl
};
