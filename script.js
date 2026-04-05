function check(answer){

if(answer=="C"){

window.location="thanhxuan.html"

}

else{

let a=document.getElementById("alert")

a.style.display="block"

setTimeout(()=>{

a.style.display="none"

},2000)

}

}

/* slideshow */

let images=[

"img/1.jpg",
"img/2.jpg",
"img/3.jpg",
"img/4.jpg",
"img/5.jpg",
"img/6.jpg"

]

let i=0

function slide(){

let img=document.getElementById("slide")

if(img){

img.src=images[i]

i++

if(i>=images.length){

i=0

}

}

}

setInterval(slide,3000)

/* hearts */

setInterval(()=>{

let heart=document.createElement("div")

heart.className="heart"

heart.innerHTML="💖"

heart.style.left=Math.random()*100+"vw"

heart.style.fontSize=(20+Math.random()*30)+"px"

document.body.appendChild(heart)

setTimeout(()=>{

heart.remove()

},6000)

},500)

/* stars */

for(let i=0;i<120;i++){

let star=document.createElement("div")

star.className="star"

star.style.left=Math.random()*100+"vw"
star.style.top=Math.random()*100+"vh"

document.body.appendChild(star)

}

/* music iphone */

let music=document.getElementById("music")

function startMusic(){

if(music){

music.play().catch(()=>{})

}

}

document.addEventListener("touchstart",startMusic)
document.addEventListener("click",startMusic)