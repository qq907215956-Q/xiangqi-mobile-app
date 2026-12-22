(function(){
  var aiSide='r';
  function startGame(){
    document.body.classList.remove('choosing-ai');
    var setup=document.getElementById('game-setup');
    if(setup)setup.classList.add('hide');
    var options=document.getElementById('board-options');
    if(options)options.classList.add('hide');
    if(window.onGameStart)window.onGameStart('pve',aiSide==='r'?'b':'r',6);
  }
  window.openGameSetup=function(){
    if(window.pauseGame)window.pauseGame();
    document.body.classList.add('choosing-ai');
    var setup=document.getElementById('game-setup');
    if(setup)setup.classList.remove('hide');
    var summary=document.getElementById('game-summary');
    if(summary)summary.classList.add('hide');
  };
  document.addEventListener('DOMContentLoaded',function(){
    var style=document.createElement('style'); style.textContent='#pvpbtn,#evebtn,#helpbtn{display:none!important}';document.head.appendChild(style);
    var options=document.getElementById('board-options');if(options)options.classList.add('hide');
    document.querySelectorAll('.ai-side-choice').forEach(function(btn){btn.addEventListener('click',function(){aiSide=btn.dataset.aiSide;document.querySelectorAll('.ai-side-choice').forEach(function(other){var active=other===btn;other.classList.toggle('selected',active);other.setAttribute('aria-pressed',String(active));});});});
    var start=document.getElementById('start-game');if(start)start.addEventListener('click',startGame);
    var fresh=document.getElementById('new-match');if(fresh)fresh.addEventListener('click',window.openGameSetup);
  });

})();
