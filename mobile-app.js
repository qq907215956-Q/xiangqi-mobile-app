(function(){
  function startOnly(){
    var ids=['startbtn','pvebtn','efbtn'];
    ids.forEach(function(id){var e=document.getElementById(id);if(e)e.click()});
    setTimeout(function(){var e=document.querySelector('.level-btn[data-level="6"]');if(e)e.click()},180);
  }
  document.addEventListener('DOMContentLoaded',function(){
    var style=document.createElement('style'); style.textContent='#pvpbtn,#evebtn,#helpbtn{display:none!important}';document.head.appendChild(style);
    setTimeout(startOnly,120);
  });

})();
