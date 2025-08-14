console.log("script loaded")

let fontSize = document.getElementById("font-size");
let text = document.getElementsByClassName("text");
let savedFont = localStorage.getItem("fontSize");

function changeSize(){
    let value = fontSize.value;
    localStorage.setItem("fontSize", value);
    for(let i = 0; i < text.length; i++){
        text[i].style.fontSize = value;
    }
    
}


if(savedFont){
    for(let i = 0; i < text.length; i ++){
        text[i].style.fontSize = savedFont;
    }  

    if(fontSize){
        fontSize.value = savedFont;
    }
}

if(fontSize){
    fontSize.addEventListener("change", changeSize);
    let value = fontSize.value;
    localStorage.setItem("fontSize", value);

    for(let i = 0; i < text.length; i++){
        text[i].style.fontSize = value;
    }
}


let darkMode = document.getElementById("dark-mode");
let savedMode = localStorage.getItem("backgroundColor");

function changeColor(){
    let color = darkMode.value;
    localStorage.setItem("backgroundColor", color);
    document.body.style.backgroundColor = color;
    document.body.style.color = (color === 'black') ? "white" : 'black';
}

if(savedMode){
    document.body.style.backgroundColor = savedMode;
    document.body.style.color = (savedMode === 'black') ? "white" : 'black';
    if(darkMode){
        darkMode.value = savedMode;
    }
}

if(darkMode){
    darkMode.addEventListener("change", changeColor);
}