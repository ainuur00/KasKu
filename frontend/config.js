/* KasKu public frontend configuration.
 * Replace API_URL with the deployed Apps Script Web App URL ending in /exec.
 * This value is public; never put passwords, API secrets, or private data here.
 */
(function(root){
  const config = Object.freeze({ API_URL: 'https://script.google.com/macros/s/AKfycbwr8s0t1QGAUkbPI6KCUpa1h1wvxZzF0udH9zOnSIYLgrhey7DfjafZrDPCESyBmshdqg/exec' });
  if (typeof module !== 'undefined' && module.exports) module.exports = config;
  else root.KASKU_CONFIG = config;
})(typeof globalThis !== 'undefined' ? globalThis : this);
