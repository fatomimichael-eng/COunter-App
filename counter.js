const plus = document.getElementById('add')
const number = document.getElementById('number')
const minus = document.getElementById('del')

plus.addEventListener('click', (e)=>{
    number.textContent= parseInt(number.textContent) + 1
})
minus.addEventListener('click', (e)=>{
    number.textContent= parseInt(number.textContent) - 1
})