let menu = document.getElementById('menu');

let lastElemnt =  menu.lastElementChild;

// create a new li node
let li = document.createElement('li');
li.textContent = 'Services';
lastElemnt.parentNode.insertBefore(li, lastElemnt.nextSibling);