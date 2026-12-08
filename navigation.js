(() => {
 if (window.SendReturnNavigation) { window.SendReturnNavigation.mount(); return; }
 const viewport=window.matchMedia('(min-width:1101px)');
 function mount() { document.querySelectorAll('.agency-menu').forEach(menu => {menu.open=viewport.matches;}); }
 viewport.addEventListener('change',mount);
 document.addEventListener('click',event => { const menu=event.target.closest('.agency-menu'); if(menu && event.target.closest('a') && !viewport.matches) menu.open=false; });
 window.SendReturnNavigation={mount};mount();
})();
