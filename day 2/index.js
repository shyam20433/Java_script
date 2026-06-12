let is_subcribed=document.getElementById("subscribe");
let pancard=document.getElementById("pancard");
let visa=document.getElementById("visa");
let passbook=document.getElementById("passbook");

let display_sub=document.getElementById("display_sub");
let display_card=document.getElementById("display_card");

document.getElementById("submit").onclick=function(){
    if(is_subcribed.checked){
        display_sub.textContent=`you have subcribed my channel`;
    }
    else{
        display_sub.textContent=`you have not subcribed yet !!`;
    }
    if(pancard.checked){
        display_card.textContent=`you have done payment via pancard`;

    }
    else if(visa.checked){
         display_card.textContent=`you have done payment via visa`;
    }
    else if(passbook){
         display_card.textContent=`you have done payment via passbook`;
        
    }
    else{
         display_card.textContent=`you haven't done payment `;
    }
}

