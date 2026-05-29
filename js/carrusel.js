var imagenes=[
    "imgs/1.jpg",
    "imgs/2.jpg",
    "imgs/3.jpg",
    "imgs/5.jpg",
    "imgs/4.jpg"
];
var i=0;

document.getElementById("siguiente").addEventListener("click",()=>{
    if(i<4){
        i++;
    }
    document.getElementById("carrusel").setAttribute("src",imagenes[i]);
});

document.getElementById("anterior").addEventListener("click",()=>{
    if(i>0){
        i--;
    }
    document.getElementById("carrusel").setAttribute("src",imagenes[i]);
});