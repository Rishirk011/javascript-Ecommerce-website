let hero=document.querySelector(".hero");
let phoArr=["pho1.jpg","pho2.jpg","pho3.jpg"];
let index=0;
let int=0;
auto();
function auto(x){
    if(x===1){
        clearInterval(int);
    }
    else{
        int=setInterval(nxtSlide,3000);
    }
}
let dots=document.querySelectorAll(".dot");
function select(){
    index;
    auto(1);
    hero.style.backgroundImage=`url(${phoArr[0]})`;
} 
let buttons=[];
dots.forEach(dot=>{
    buttons.push(dot);
});
buttons.forEach(button=>{
    button.onclick=()=>{
        auto(1);
        hero.style.backgroundImage=`url(${phoArr[buttons.indexOf(button)]})`;
    }
}
)
function slider(){
    if(index>phoArr.length-1){
        index=0;
    }
    else if(index<=0){
        index=phoArr.length-1;
    }
    hero.style.backgroundImage=`url(${phoArr[index]})`;
}
function nxtSlide(){
    ++index;
    slider();
}
let shoes=document.querySelectorAll(".shoe");
let obs=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    })
    },
    {
        threshold: 1
    }
)
shoes.forEach(shoe=>{
    obs.observe(shoe);
})
let reviews =document.querySelectorAll(".card");
let obs2=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("slide");
            observer.unobserve(entry.target);
        }
    })
    },
    {
        threshold: 1,
    }
)
reviews.forEach(review=>{
    obs2.observe(review);
})
let heroText=document.querySelector(".hero-face");
let about=document.querySelector(".about-sec");
let socials=document.querySelector(".connect");
let conditions=document.querySelector(".conditions")
let copyRight=document.querySelector(".copy");
let nav=document.querySelector(".nav");
let animationsList=[nav,heroText,about,socials,
    conditions,copyRight,socials];
let obs3=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    })
},{
    threshold: 1
}
)
animationsList.forEach(list=>{
    obs3.observe(list);
})