 const slides=document.querySelectorAll(".slides img")
 let slideindex=0;
 let intervalId=null

 document.addEventListener("DOMContentLoaded",start)
 function start() {
    slides[slideindex].classList.add("displaySlides")
    intervalId=setInterval(next,5000);
    
 }

 function show(index) {
    
 }
 function prev() {
    
 }
function next() {
    slideindex++;
    show(slideindex)
}