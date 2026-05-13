let aman = document.getElementById("inp")
let b = document.querySelector(".text")

function Add() {
    if (aman.value == "") {
        alert("Please Enter Task")
    }else{
        let newEle = document.createElement("ul");
        newEle.innerHTML=`${aman.value}<i class="fa-solid fa-delete-left"></i>`;
        b.appendChild(newEle);
        aman.value="";
        newEle.querySelector('i').addEventListener("click",remove);
        function remove (){
            newEle.remove()
        }
    }
}