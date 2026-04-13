let time = 10;
let timer ;
function updateTimer(){
    document.getElementById("timer").innerText=time;

    if(time === 0){
        clearInterval(timer);
        alert("TIMES UP !!!!!");
    }
    time--;
}
function startcount(){
    time=10;
    timer= setInterval( updateTimer, 1000);
}