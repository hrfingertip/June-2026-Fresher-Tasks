function addTask(){

let text=document.getElementById("taskInput").value;
let priority=document.getElementById("priority").value;

if(text==""){
alert("Enter Task");
return;
}

let task=document.createElement("div");
task.className="task";

task.innerHTML=
"<b>"+text+"</b><br>"+
"<span class='badge'>"+priority+"</span>"+
"<div class='buttons'>"+
"<button onclick='move(this,\"progress\")'>></button>"+
"<button onclick='removeTask(this)'>X</button>"+
"</div>";

document.getElementById("todo").appendChild(task);

document.getElementById("taskInput").value="";
}

function move(btn,column){

let task=btn.parentElement.parentElement;

if(column=="progress"){
task.querySelector(".buttons").innerHTML=
"<button onclick='move(this,\"done\")'>></button>"+
"<button onclick='move(this,\"todo\")'><</button>"+
"<button onclick='removeTask(this)'>X</button>";
}

if(column=="done"){
task.querySelector(".buttons").innerHTML=
"<button onclick='move(this,\"progress\")'><</button>"+
"<button onclick='removeTask(this)'>X</button>";
}

if(column=="todo"){
task.querySelector(".buttons").innerHTML=
"<button onclick='move(this,\"progress\")'>></button>"+
"<button onclick='removeTask(this)'>X</button>";
}

document.getElementById(column).appendChild(task);
}
