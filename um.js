/* Medición anónima con Umami (solo en la página pública calgugo-prog.github.io).
   Sin cookies, respeta "No rastrear", nunca envía texto escrito por la persona.
   Se apaga en Ajustes; la preferencia es la misma para todas las apps (y Research Compass). */
(function(){
"use strict";
var HOST="calgugo-prog.github.io",ID="e45dd367-5bbd-4d96-b537-901c6bb58746",APP="dc",TITLE="Data Compass",KEYS=["cg-noan","rc-noan"];
if(location.hostname!==HOST)return;
var EN=(document.documentElement.lang||"es").slice(0,2)==="en";
function off(){try{return KEYS.some(function(k){return localStorage.getItem(k)==="1"})}catch(e){return false}}
function setOff(v){try{KEYS.forEach(function(k){if(v)localStorage.setItem(k,"1");else localStorage.removeItem(k)})}catch(e){}}
var Q=[],LAST="";
function ready(){return window.umami&&typeof window.umami.track==="function"}
function send(f){if(off())return;if(ready()){try{f()}catch(e){}}else if(Q.length<40)Q.push(f)}
function load(){if(off()||document.getElementById("cg-umami"))return;var s=document.createElement("script");s.id="cg-umami";s.defer=true;s.src="https://cloud.umami.is/script.js";
 s.setAttribute("data-website-id",ID);s.setAttribute("data-auto-track","false");s.setAttribute("data-domains",HOST);s.setAttribute("data-do-not-track","true");
 s.onload=function(){var n=0;(function go(){if(ready()){var q=Q;Q=[];q.forEach(function(f){try{f()}catch(e){}})}else if(n++<20)setTimeout(go,250)})()};
 document.head.appendChild(s)}
var SAFE=/^[a-z0-9_-]{1,24}$/;
function route(){var h=location.hash.slice(1).split("?")[0].toLowerCase();return h&&/^[a-z0-9_-]{1,30}$/.test(h)?h:""}
function base(){return APP==="hub"?"/hub/"+(EN?"en/":""):location.pathname.replace(/index\.html$/,"")}
function view(){var r=route(),u=base()+r;if(u===LAST)return;LAST=u;send(function(){window.umami.track(function(p){var o={};for(var k in p)o[k]=p[k];o.url=u;o.title=TITLE;return o})})}
function track(ev,p){if(!SAFE.test(ev))return;var d={app:APP,lang:EN?"en":"es"};if(p)for(var k in p){var v=p[k];if(/^[a-z]{1,12}$/.test(k)&&(typeof v==="number"||SAFE.test(String(v))))d[k]=v}
 send(function(){window.umami.track(ev,d)})}
window.cgTrack=track;
document.addEventListener("click",function(e){var t=e.target&&e.target.closest?e.target.closest("[data-act],[data-um],a[href]"):null;if(!t)return;
 if(t.dataset.um){track(t.dataset.um,t.dataset.umv?{v:t.dataset.umv}:null);return}
 if(t.dataset.act){var v=t.dataset.v;track(t.dataset.act.toLowerCase(),v&&SAFE.test(v)?{v:v}:null);return}
 var href=t.getAttribute("href")||"";if(!href||href.charAt(0)==="#"||/^(mailto|tel|javascript|data|blob):/i.test(href))return;
 try{var u=new URL(href,location.href);if(u.hostname===HOST){if(u.pathname===location.pathname)return;var seg=u.pathname.split("/")[1]||"inicio";if(/\.(zip|html?)$/i.test(u.pathname)&&u.pathname.indexOf("/download/")>-1)track("zip_descargado");else track("abrir_app",{to:seg.slice(0,24)})}
 else if(/^https?:$/.test(u.protocol))track("enlace_externo",{to:u.hostname.replace(/^www\./,"").replace(/\./g,"-").slice(0,24)})}catch(err){}
},true);
/* opción para apagarla: tarjeta en Ajustes (apps) o casilla con data-anopt (página principal) */
var TXT=EN?{h:"Anonymous usage measurement",d:"Public site only: counts which screens and buttons get used, with no cookies, no names and nothing you type. It shows us where people get stuck. This choice applies to every Compass app on this device.",on:"Anonymous measurement on",offt:"Measurement off on this device"}
 :{h:"Medición anónima de uso",d:"Solo en la página pública: cuenta qué pantallas y botones se usan, sin cookies, sin nombres y sin nada de lo que escribes. Nos ayuda a ver dónde se atora la gente. Esta opción aplica a todas las apps Compass en este dispositivo.",on:"Medición anónima activada",offt:"Medición desactivada en este dispositivo"};
function card(){if(APP==="hub"||route()!=="ajustes")return;var v=document.getElementById("view");if(!v||document.getElementById("umopt"))return;
 var s=document.createElement("section");s.className="card stack";s.id="umopt";
 s.innerHTML='<label style="display:flex;gap:14px;align-items:flex-start;justify-content:space-between;cursor:pointer"><span><b></b><br><span class="small muted"></span></span><input type="checkbox" role="switch" data-anopt="1" style="flex:none"></label>';
 s.querySelector("b").textContent=TXT.h;s.querySelector(".small").textContent=TXT.d;s.querySelector("input").checked=!off();
 var last=v.querySelector('a.btn[href="#acerca"]');if(last&&last.parentNode===v)v.insertBefore(s,last);else v.appendChild(s)}
function syncBoxes(){var on=!off();Array.prototype.forEach.call(document.querySelectorAll("[data-anopt]"),function(b){b.checked=on})}
document.addEventListener("change",function(e){var t=e.target;if(!t||!t.dataset||t.dataset.anopt==null)return;setOff(!t.checked);syncBoxes();
 var m=document.getElementById("umnote");if(m)m.textContent=t.checked?TXT.on:TXT.offt;else if(typeof window.toast==="function")window.toast(t.checked?TXT.on:TXT.offt);
 if(t.checked){load();LAST="";view()}});
function start(){load();view();card();syncBoxes();window.addEventListener("hashchange",function(){view();setTimeout(card,0)});
 var v=document.getElementById("view");if(v&&window.MutationObserver)new MutationObserver(function(){if(!document.getElementById("umopt"))card()}).observe(v,{childList:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
