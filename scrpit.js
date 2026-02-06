const list = document.getElementById("list");
const input = document.getElementById("input-tsk");


function addtask() {
  const tasklist = document.createElement("li");
  if(input.value!=""){
  list.append(tasklist);

  
  

  tasklist.innerText = input.value;
  input.value = "";
  }
  deletetask(tasklist);

}

function deletetask(tasklist) {
  const deletebttn = document.createElement("button");
  deletebttn.innerText = "Delete";
  tasklist.append(deletebttn);
  deletebttn.onclick = function () {
    tasklist.remove();
  }
}

