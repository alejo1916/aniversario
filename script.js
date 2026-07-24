const btn = document.getElementById("startBtn");

btn.onclick = () => {

document.querySelectorAll(".hidden").forEach(item=>{

item.classList.add("show");

});

window.scrollTo({

top:window.innerHeight,

behavior:"smooth"

});

}


const love=document.getElementById("love");

love.onclick=()=>{

for(let i=0;i<80;i++){

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.className="heart";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-50px";

heart.style.fontSize=(20+Math.random()*35)+"px";

heart.style.animationDuration=(2+Math.random()*3)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},5000);

}

}