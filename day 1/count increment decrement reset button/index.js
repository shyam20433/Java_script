let count;

count=window.prompt("enter count value")
count=Number(count)
document.getElementById("myh1").textContent=`displaying the count ${count}`

const descrease=document.getElementById("decrease");
const reset=document.getElementById("reset");
const increase=document.getElementById("increase");
const count_label=document.getElementById("myh1");

descrease.onclick=function(){
    count--;
    count_label.textContent=`displaying the count ${count}`

}
increase.onclick=function(){
    count++;
    count_label.textContent=`displaying the count ${count}`

}
reset.onclick=function(){
    count=0;
    count_label.textContent=`displaying the count ${count}`

}