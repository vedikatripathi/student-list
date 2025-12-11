function addstudent(){
    let input=document.querySelector('#input');
    let name=input.value.trim();
    let li=document.createElement('li'); //creating the list element for viewing the student list
    let span=document.createElement('span');
    span.innerText=name; 
    let del=document.createElement('button');
    del.innerText='DEL';
    ;
    del.onclick=function(){
        li.remove();
    }
     li.appendChild(span);
     li.appendChild(del);
    document.querySelector('#list').appendChild(li);
    input.value='';

}
// function removestudent()
// {
//     let listItems = document.querySelectorAll('#list li');
//     if(listItems.length > 0) {
//         listItems[listItems.length - 1].remove();
//     }
// }