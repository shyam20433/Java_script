/* let username;
let age;
let phone;
let mail;

username=window.prompt(`enter the user name`);
age=window.prompt(`enter the age`);
phone=window.prompt(`enter the phone `);
mail=window.prompt(`enter the mail`);

document.getElementById('username').textContent=`username is ${username}`;
document.getElementById('age').textContent=`age is ${age}`;
document.getElementById('phone').textContent=`ph no is ${phone}`;
document.getElementById('mail').textContent=`mail id  is ${mail}`; */

let count;

count=window.prompt(`enter count`);
count=Number(count)
display=document.getElementById('h1').textContent=count
const count_var=document.getElementById('h1');
const increase=document.getElementById("increase");
const decrease=document.getElementById("decrease");
const reset=document.getElementById("reset");

increase.onclick=function(){
    count++;
    count_var.textContent=count;
    
}
decrease.onclick=function(){
    count--;
    count_var.textContent=count;
    
}
reset.onclick=function(){
    count=0;
    count_var.textContent=count;
    
}
