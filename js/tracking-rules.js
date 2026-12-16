// tracking-rules.js
// Definitions of tracking parameters and sensitive parameters for the URL Privacy Cleaner.

const KNOWN_TRACKING_PARAMS = [
    // Google and advertising
    'gclid', 'dclid', 'gclsrc', 'gbraid', 'wbraid', 'gad_source', 'gad_campaignid',
    // Facebook and Instagram
    'fbclid', 'igshid',
    // Microsoft
    'msclkid',
    // TikTok
    'ttclid',
    // LinkedIn
    'li_fat_id',
    // Other tracking systems
    'twclid', 'yclid', 'srsltid', 'wickedid', 'mc_cid', 'mc_eid', 'vero_id', 'vero_conv',
    '_hsenc', '_hsmi', 'mkt_tok', 'oly_anon_id', 'oly_enc_id', 'rb_clickid', 's_cid',
    'epik', 'sc_cid', 'rdt_cid',
    // Google Analytics
    '_ga', '_gl'
];

// Parameters that might be sensitive, requiring a warning to the user
const SENSITIVE_PARAMS = [
    'access_token', 'token', 'api_key', 'password', 'secret', 'authorization', 'code'
];

// Utility to check if a parameter is a known tracker
function isTrackingParameter(name) {
    const lowerName = name.toLowerCase();
    return KNOWN_TRACKING_PARAMS.includes(lowerName) || lowerName.startsWith('utm_');
}

// Utility to check if a parameter might be sensitive
function isSensitiveParameter(name) {
    return SENSITIVE_PARAMS.includes(name.toLowerCase());
}

// Export for use in other files (if using modules) or keep in global scope
window.TRACKING_RULES = {
    isTrackingParameter,
    isSensitiveParameter
};
