let screen=document.getElementById("screen");

function appendtodiplay(input) {
    screen.value+=input;
}

function cleardiplay() {
    screen.value="";
}
function calculate() {
    try {
    screen.value=eval(screen.value);
        
    } catch (erro) {
        screen.value="Error";
    }
}
