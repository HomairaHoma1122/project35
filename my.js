const box = document.querySelector("div");
box.style.cssText = "border: 1px solid green; border-radius: 15px; height:290px; width: 70%; margin: 12px auto; "
const h1 =document.createElement("h1");
const poto = document.createElement("img");
const dokme = document.createElement("button");
dokme.textContent = "Change Img";
poto.setAttribute("src", "https://images.unsplash.com/photo-1511497584788-876760111969?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Zm9yZXN0fGVufDB8fDB8fHww")
box.append(h1, poto, dokme);
dokme.className = "b";
h1.textContent = "Sport Photo "
h1.className = "h";
poto.classList.add("a")
dokme.addEventListener("click", ()=>{
    poto.setAttribute("src", "https://plus.unsplash.com/premium_photo-1664300792059-863ccfe55932?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9yZXN0fGVufDB8fDB8fHww")
})