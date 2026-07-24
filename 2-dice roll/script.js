const button = document.getElementById("dicebtn");

const finalresult = document.getElementById("result");

button.addEventListener('click', function(){
    finalresult.textContent = Math.floor((Math.random()*6)+1);
});