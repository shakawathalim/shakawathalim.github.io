if(matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches){
document.querySelectorAll(".tilt,.service-card,.about-image-wrapper,.heroImage").forEach(el=>{
el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
el.style.transform=`perspective(900px) rotateX(${-y*10}deg) rotateY(${x*10}deg)`});
el.addEventListener("mouseleave",()=>el.style.transform="")})}
