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

localStorage.setItem('pad', JSON.stringify(array))


button.addEventListener('click', function(){
let data = input.value

array.push(data)

localStorage.setItem('pad', JSON.stringify(array));
JSON.parse(localStorage.getItem('pad'));


array.filter(Boolean).forEach(child => {
    const p = document.createElement("p")
    p.className = "p"
    p.textContent = child
    
    display.appendChild(p)
});

input.value = '';

console.log(array)
});

localStorage.setItem('pad', JSON.stringify(array))
JSON.parse(localStorage.getItem('pad'));

array.filter(Boolean).forEach(child => {
    const p = document.createElement("p")
    p.className = "p"
    p.textContent = child
    
    display.appendChild(p)
});

console.log(array)