$(function(){
  var page=location.pathname.split('/').pop()||'index.html';
  $('nav a.link').each(function(){if($(this).attr('href')===page)$(this).addClass('active').attr('aria-current','page');});
  var roles=['Computer Science student','Aspiring ML engineer','Future scientist'],r=0,c=0,$t=$('#typing');
  if($t.length){(function type(){var w=roles[r];$t.text(w.slice(0,c++));
    if(c>w.length){setTimeout(function(){c=0;r=(r+1)%roles.length;type();},1400);}else{setTimeout(type,70);}})();}
  $('.bar i').each(function(){var $b=$(this);setTimeout(function(){$b.css('width',$b.data('level')+'%');},200);});
  $('#printBtn').on('click',function(){window.print();});
  $('#contactForm').on('submit',function(e){
    e.preventDefault();var ok=true,n=$.trim($('#name').val()),m=$.trim($('#email').val()),g=$.trim($('#msg').val());
    $('.err').text('');
    if(n.length<2){$('#nameErr').text('Enter your name (at least 2 letters).');ok=false;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){$('#emailErr').text('Enter a valid email, like name@example.com.');ok=false;}
    if(g.length<10){$('#msgErr').text('Write at least 10 characters.');ok=false;}
    if(ok){$('#done').text('Thanks, '+n+'. Your message is ready to send.').hide().fadeIn(300);this.reset();}
  });
});
