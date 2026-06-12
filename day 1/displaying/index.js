let username;
let age;

document.getElementById("submit").onclick=function(){
    username=document.getElementById("username").value
    age=document.getElementById("age").value
    document.getElementById("displayname").textContent=`Username is ${username}  .`
    document.getElementById("displayage").textContent=`${username}'s age is ${age} .`
    console.log(username)
    console.log(age)

}