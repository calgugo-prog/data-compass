/* Data Compass · elige el idioma y carga la app */
(function(){var h=document.documentElement,b=h.getAttribute("data-base")||"",l=h.getAttribute("data-deflang")||"es";
 if(!h.hasAttribute("data-site")){var s=null;try{s=localStorage.getItem("dc-lang")}catch(e){}if(!s){var m=/dc-lang=(es|en)/.exec(window.name||"");if(m)s=m[1]}if(s==="es"||s==="en")l=s}
 h.lang=l;(l==="en"?["content-en.js","app-en.js"]:["content.js","app.js"]).forEach(function(f){var s=document.createElement("script");s.src=b+f;s.async=false;document.body.appendChild(s)});
})();
