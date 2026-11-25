(function(){
  var doc=document.documentElement;
  var burger=document.getElementById('hamburger');
  var drawer=document.getElementById('mobDrawer');
  var overlay=document.getElementById('mobOverlay');
  var closeBtn=document.getElementById('drawerClose');
  function openDrawer(){
    drawer.hidden=false;overlay.classList.add('visible');burger.setAttribute('aria-expanded','true');
    doc.style.overflow='hidden';closeBtn.focus();
  }
  function closeDrawer(){
    drawer.hidden=true;overlay.classList.remove('visible');burger.setAttribute('aria-expanded','false');
    doc.style.overflow='';burger.focus();
  }
  if(burger&&drawer){
    burger.addEventListener('click',function(){drawer.hidden?openDrawer():closeDrawer();});
    closeBtn.addEventListener('click',closeDrawer);
    overlay.addEventListener('click',closeDrawer);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!drawer.hidden)closeDrawer();});
    window.addEventListener('resize',function(){if(window.innerWidth>768&&!drawer.hidden){drawer.hidden=true;overlay.classList.remove('visible');burger.setAttribute('aria-expanded','false');doc.style.overflow='';}});
  }
  var qs=document.querySelectorAll('.faq-q');
  for(var i=0;i<qs.length;i++){
    qs[i].addEventListener('click',function(){
      var item=this.parentNode.parentNode;
      var open=item.classList.toggle('open');
      this.setAttribute('aria-expanded',open?'true':'false');
      var a=item.querySelector('.faq-a');
      a.setAttribute('aria-hidden',open?'false':'true');
    });
  }
})();
