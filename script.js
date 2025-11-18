var main = document.querySelector("main");
var btn = document.querySelector("button");

btn.addEventListener("click", function() {
    var div = document.createElement("div");
    var x = Math.random() * 100;
    var y = Math.random() * 100;
    var rot = Math.random()*360;
    var c1 = Math.floor(Math.random() * 256);
    var c2 = Math.floor(Math.random() * 256);
    var c3 = Math.floor(Math.random() * 256);

    div.style.width = '50px';
    div.style.height = '50px';
    div.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
    div.style.position = 'absolute';
    div.style.left = x + '%';
    div.style.top = y + '%';
    div.style.rotate = rot+'deg';
    div.style.clipPath = "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)";

    main.appendChild(div);
});