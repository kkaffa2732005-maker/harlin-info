/* Pictogrammen: eigen lijnstijl, 24x24, ronde uiteinden. Ook los als SVG voor het boekje. */
window.ICONS = {
  natuur:    '<path d="M12 21v-8"/><path d="M12 13c0-4-3-6.5-8-6.5 0 4.2 3.2 6.5 8 6.5z"/><path d="M12 11c0-3.6 2.8-6 7.5-6 0 3.9-3 6-7.5 6z"/><path d="M8 21h8"/>',
  creatief:  '<path d="M11 3a8.5 8.5 0 1 0 0 17c1.5 0 2-1 2-2 0-1.1-1-1.5-1-2.6 0-1 .8-1.6 1.9-1.6h1.7a3.9 3.9 0 0 0 3.9-3.9C19.5 6.2 15.7 3 11 3z"/><circle cx="6.8" cy="10.6" r="1.2" fill="currentColor" stroke="none"/><circle cx="9.2" cy="6.6" r="1.2" fill="currentColor" stroke="none"/><circle cx="13.6" cy="6.5" r="1.2" fill="currentColor" stroke="none"/><path d="M20.5 13.5l-4 6.5M15.6 21.2l.9-1.2"/>',
  eten:      '<path d="M5 3v6a2 2 0 0 0 4 0V3M7 3v18"/><path d="M17.5 3c-1.9 0-3 2.4-3 5s1.2 4 3 4 3-1.5 3-4-1.1-5-3-5zM17.5 12v9"/>',
  leren:     '<path d="M9.5 17.5h5M10.3 20.5h3.4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/><path d="M12 6.4a2.8 2.8 0 0 0-2.8 2.8M3 9h-1M22 9h-1M4.6 3.6l.8.7M19.4 3.6l-.8.7"/>',
  naaien:    '<rect x="5" y="3" width="10" height="3" rx="1"/><rect x="5" y="18" width="10" height="3" rx="1"/><path d="M6.5 6v12M13.5 6v12M6.5 9.5l7 2M6.5 13l7 2"/><path d="M15 12.5c3.2 0 5 1.6 4.5 5"/><path d="M19.6 17.4l1.4 3.6"/>',
  muziek:    '<path d="M9 18V5.5l11-2.2v12.5"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="15.8" r="3"/>',
  dans:      '<circle cx="13" cy="4" r="2"/><path d="M13 6.5l-1.4 6 3.4 3.6-1 5M11.6 12.5 8 15.2 6 20.5M12.6 8.4l4.6 1.6 2-3.2M12.6 8.4 8 8.1 5.8 5"/>',
  kunst:     '<path d="M12 3a9 9 0 1 0 0 18c1.6 0 2.2-1 2.2-2 0-1.2-1.1-1.6-1.1-2.7 0-1 .9-1.6 2-1.6H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.6" cy="11.2" r="1.3" fill="currentColor" stroke="none"/><circle cx="10.2" cy="7.2" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="7.4" r="1.3" fill="currentColor" stroke="none"/>',
  kinderen:  '<circle cx="12" cy="5.5" r="2.8"/><path d="M12 8.5v6.5M7 11.5l5-1.5 5 1.5M12 15l-3.5 5.5M12 15l3.5 5.5"/>',
  buiten:    '<path d="M12 21v-9.5"/><path d="M12 12C12 8 9 5.8 4.5 5.8c0 4.2 3 6.2 7.5 6.2z"/><path d="M12 10c0-3.3 2.6-5.5 7-5.5 0 3.6-2.7 5.5-7 5.5z"/><path d="M7 21h10"/>',
  kalender:  '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="8" cy="14.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="14.5" r="1.2" fill="currentColor" stroke="none"/>',
  chat:      '<path d="M5 4.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10l-5 4v-4H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z"/><circle cx="8.5" cy="11" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="11" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="11" r="1.2" fill="currentColor" stroke="none"/>',
  kleur:     '<circle cx="9" cy="9" r="5.5"/><circle cx="15" cy="9" r="5.5"/><circle cx="12" cy="14.5" r="5.5"/>',
  pakket:    '<path d="M3 7.5l9-4.5 9 4.5-9 4.5-9-4.5z"/><path d="M3 7.5v9l9 4.5 9-4.5v-9"/><path d="M12 12v9"/><path d="M7.5 5.2l9 4.6"/>',
  geld:      '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.6a4.3 4.3 0 1 0 0 6.8"/><path d="M7 10.8h6M7 13.4h6"/>',
  plek:      '<path d="M12 21s-7-6.4-7-11.2a7 7 0 0 1 14 0C19 14.6 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.6"/>',
  aanmelden: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 2.8h6v3.2H9z"/><path d="M8.8 13.2l2.2 2.2 4.2-4.4"/>',
  taal:      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>',
  helpen:    '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
  privacy:   '<rect x="5" y="10.5" width="14" height="10.5" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.6" r="1.3" fill="currentColor" stroke="none"/>',
  contact:   '<path d="M6 3.5h3l2 5-2.4 1.6a11 11 0 0 0 5.3 5.3L15.5 13l5 2v3a2.5 2.5 0 0 1-2.5 2.5A15.5 15.5 0 0 1 3.5 6 2.5 2.5 0 0 1 6 3.5z"/>',
  vraag:     '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.3a2.7 2.7 0 1 1 3.8 2.5c-.8.4-1.2 1-1.2 1.8"/><circle cx="12" cy="16.8" r="1.2" fill="currentColor" stroke="none"/>',
  luister:   '<path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4z"/><path d="M16.2 9.2a4 4 0 0 1 0 5.6M18.8 6.6a7.6 7.6 0 0 1 0 10.8"/>',
  huis:      '<path d="M3.5 11L12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  stuur:     '<path d="M4 12h15M13 6l6 6-6 6"/>',
  vink:      '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  camera:    '<path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
  qr:        '<rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><path d="M14.5 14.5h2.5v2.5M20.5 14.5v.01M14.5 20.5h6v-3"/>',
  tik:       '<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 10.5V9.5a1.5 1.5 0 0 1 3 0v1.5a1.5 1.5 0 0 1 3 0v4c0 3-2 5.5-5 5.5h-1c-2 0-3.2-.8-4.3-2.3L4.6 15a1.5 1.5 0 0 1 2.4-1.8L9 15"/>',
  terug:     '<path d="M20 12H5M11 6l-6 6 6 6"/>'
};
window.icon = function(name, size){
  const p = window.ICONS[name];
  if(!p) return null;
  return '<svg class="ic" viewBox="0 0 24 24" width="'+(size||24)+'" height="'+(size||24)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
};
