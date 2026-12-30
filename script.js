(function(){
  var toggle=document.getElementById('menuToggle');
  var links=document.getElementById('navLinks');
  var icon=toggle.querySelector('i');
  toggle.addEventListener('click',function(){
    var open=links.classList.toggle('open');
    toggle.setAttribute('aria-expanded',open?'true':'false');
    toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
    icon.className=open?'ti ti-x':'ti ti-menu-2';
  });
  var navLinks=links.querySelectorAll('a');
  for(var i=0;i<navLinks.length;i++){
    navLinks[i].addEventListener('click',function(){
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Open menu');
      icon.className='ti ti-menu-2';
    });
  }
})();