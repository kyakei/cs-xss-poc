/* Benign PoC: proves script execution origin on www.crowdstrike.com. No data leaves the browser. */
window.__XSSFIRED__ = document.domain;
try { document.title = 'XSSFIRED@' + document.domain; } catch(e){}
