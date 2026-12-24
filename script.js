
(function(){
 var root=document.documentElement;
 try{var saved=localStorage.getItem('theme');if(saved){root.setAttribute('data-theme',saved);}}catch(e){}
 var t=document.getElementById('themeToggle');
 if(t){t.addEventListener('click',function(){
   var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
   root.setAttribute('data-theme',next);
   try{localStorage.setItem('theme',next);}catch(e){}
 });}
 var s=document.getElementById('shareBtn');
 if(s){s.addEventListener('click',function(){
   var data={title:document.title,text:'مصطفى محمود فرغل — الموقع الرسمي',url:location.href};
   if(navigator.share){navigator.share(data).catch(function(){});}
   else if(navigator.clipboard){navigator.clipboard.writeText(location.href).then(function(){s.textContent='اتنسخ اللينك ✓';setTimeout(function(){location.reload();},1600);});}
 });}
 document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=new Date().getFullYear();});
})();
