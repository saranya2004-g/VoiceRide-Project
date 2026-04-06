/**
 * VoiceRide — shared hands-free emergency detection (all pages).
 * Triggers on whole words: SOS, emergency, help, danger (not substrings like "helpful").
 */
(function (global) {
  var EMERGENCY_HREF = 'emergency.html';

  function detectEmergencyPhrase(text) {
    if (!text || typeof text !== 'string') return false;
    var t = text.toLowerCase();
    if (/\bsos\b/.test(t)) return true;
    if (/\bemergency\b/.test(t)) return true;
    if (/\bhelp\b/.test(t)) return true;
    if (/\bdanger\b/.test(t)) return true;
    if (/\bdistress\b/.test(t)) return true;
    return false;
  }

  global.VoiceRideEmergency = {
    EMERGENCY_HREF: EMERGENCY_HREF,
    detectEmergencyPhrase: detectEmergencyPhrase
  };
})(typeof window !== 'undefined' ? window : this);
