// Sends the Enquire buttons to the form page. Without this file the buttons still open an email.
(function(){
  document.querySelectorAll('a.la-btn[href^="mailto:"]').forEach(function(a){
    var m=a.getAttribute("href").match(/[?&]subject=([^&]*)/), s="";
    try{s=m?decodeURIComponent(m[1]):"";}catch(e){}
    var leg=/^Empty leg L/.test(s)?s.replace(/^Empty leg /,""):"";
    a.href="enquiry.html"+(leg?"?leg="+encodeURIComponent(leg):"");
    a.target="_top";
  });
})();
// Loads the region buttons (regions.js).
(function(){
  if(!document.querySelector(".la-el table"))return;
  var s=document.createElement("script");s.src="regions.js";document.body.appendChild(s);
})();
