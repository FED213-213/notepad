const input = document.querySelector('#input')
const button = document.querySelector('.button')
const display = document.querySelector('.contain-list')



let array = JSON.parse(localStorage.getItem('pad'));


if (JSON.parse(localStorage.getItem('pad')) === null ){
array = [];
}
else{
array = JSON.parse(localStorage.getItem('pad'))
};


function current (lastchild){
    const s = document.createElement("p")
    s.className = "content"
    s.textContent = lastchild
    
    display.appendChild(s)

};

button.addEventListener('click', function(){
let data = input.value

if (input.value === "")
{

}else{
array.push(data)

let lastchild = array[array.length - 1];

current(lastchild);
}

input.value = '';
console.log(array)

let history = array;
localStorage.setItem('pad', JSON.stringify(history));

});

JSON.parse(localStorage.getItem('pad'))

array.filter(Boolean).forEach(child => {
    const p = document.createElement("p")
    p.className = "content"
    p.textContent = child
    
    display.appendChild(p)
});


