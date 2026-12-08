/* Smooth transitions between pages: fade the page out, then navigate.
   Same-page links (only a #hash, or the page itself) scroll smoothly instead. */
(function(){
 var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 var here=location.pathname.split("/").pop()||"index.html";
 document.addEventListener("click",function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;
  var href=a.getAttribute("href");
  if(a.target==="_blank"||a.hasAttribute("download")||/^(https?:|mailto:|tel:)/.test(href)||!/\.html(#|$)|^#/.test(href))return;
  var parts=href.split("#"),file=parts[0]||here,hash=parts[1]||"";
  if(file===here){
   e.preventDefault();
   var t=hash?document.getElementById(hash):null;
   if(hash&&t){t.scrollIntoView({behavior:rm?"auto":"smooth"});try{history.replaceState(null,"","#"+hash)}catch(_){}}
   else if(!hash){window.scrollTo({top:0,behavior:rm?"auto":"smooth"})}
   else{location.hash=hash}
   return;
  }
  if(rm)return;
  e.preventDefault();
  document.documentElement.classList.add("leaving");
  setTimeout(function(){location.href=href},210);
 });
 window.addEventListener("pageshow",function(){document.documentElement.classList.remove("leaving")});
})();
