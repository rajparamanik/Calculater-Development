// get element from html---
let ans = document.getElementById("ans");

// displayitems----
const displayitem=(p)=>{
        if(ans.innerText === "0"){
                ans.innerText=p;
        }else{
                ans.innerText+=p;
        }
}

// calculate all
const calculate=()=>{
        try{
                ans.innerText = eval(ans.innerText);
        }catch(error){
                ans.innerText = "Error";
        }
}

// clear properties
const cleardisplay=()=>{
        ans.innerText ="0";
}
