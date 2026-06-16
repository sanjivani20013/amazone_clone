let button = document.querySelector('.button');
let heading = document.getElementById('heading');


button.addEventListener('click',function(){
    alert('this is alter msg');
    heading.textContent = "modified text";
    heading.style.color='red';
    document.body.style.backgroundColor='yellow';
   
});

let inputfield=document.getElementById('inputfield');

let addbtn=document.getElementById('addbtn');
let listcontainer=document.getElementById('listcontainer');
addbtn.addEventListener('click',function(){
 if(inputfield.value.trim() === ""){
    alert('please eter a task');
   }else{
let li=document.createElement('li')
    li.innerHTML=inputfield.value;
    listcontainer.appendChild(li)
    console.log(li);
   }
});


