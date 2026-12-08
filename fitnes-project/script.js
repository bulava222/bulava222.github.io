 const icons=document.querySelector(".burger-icons")
 const burger=document.querySelector("#burger")
 const close1=document.querySelector("#close1")
 const menu=document.querySelector(".mobile-list")

 icons.addEventListener("click",function(){
    burger.classList.toggle("hide")
    close1.classList.toggle("hide")
    menu.classList.toggle("show-mobile")
 })