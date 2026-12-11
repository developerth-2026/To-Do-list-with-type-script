// DOM
const input = document.querySelector<HTMLInputElement>("#task-input");
const addBtn = document.querySelector<HTMLButtonElement>("#add-task-btn");
const listEl = document.querySelector<HTMLDivElement>("#task-list");
const empty_task = document.querySelector<HTMLDivElement>(".empty-state")
const total = document.querySelector<HTMLElement>("#total-count")
let nextId = 1; 


interface option{
    readonly id:number
    name:string
    status:boolean
}
function checkEmpty() {
    const pending = list.filter(t => !t.status).length;
    empty_task?.classList.toggle("d-none", pending > 0);
}


let list:option[]=[
    

]
function checklenght(){
    let count = list.length;
    if (total) total.textContent =`${count}`;

}

checklenght();

function createItem(task: option) {
    const item = document.createElement("div");
    const text = document.createElement("span");
    const doneBtn = document.createElement("div");

    text.textContent = task.name;
    doneBtn.textContent = "✓";
    if (task.status) item.classList.add("done");

    item.addEventListener("click", () => {
    task.status = true;
    item.classList.add("done");
    setTimeout(() => {
        item.remove();
        list = list.filter(t => t.id !== task.id);
        checkEmpty();          // بعد از برداشتن آیتم از صفحه
        checklenght();
    }, 600);
    });

    item.append(text, doneBtn);
    listEl?.append(item);
    item.classList.add("task-item");
    doneBtn.classList.add("done-btn");
}

for (const task of list) createItem(task);
checkEmpty();


addBtn?.addEventListener("click",()=>{
    const text = input?.value.trim() ?? "";
    if (text === "") return;
    const task = {id: nextId, name: text ,status:false};
    list.push(task);
    nextId++
    createItem(task);
    if (input) input.value = "";
    checklenght();
    checkEmpty();
    
})


