// let box = document.getElementById('box')

// let students = [
//     {
//         name: 'Ahmet',
//         age: 18,
//         id: 1
//     },
//     {
//         name: 'Aktan',
//         age: 16,
//         id: 2
//     },
//     {
//         name: 'Azimbek',
//         age: 19,
//         id: 3
//     },
//     {
//         name: 'Kutman',
//         age: 14,
//         id: 4
//     }
// ]
// box.innerHTML = students.map((student) => {
//     return `
//     <h1>${student.name}</h1>
//     <p>${student.age}</p>
//     <span>${student.id}</span>
//     `
// })

// // ================
// let number = [1, 4, 5, 10]
// let adilet = number.map((item) => item*2)
// console.log(adilet)

// let numbers = [1, 2, 3, 4, 7]
// let bayastan = numbers.map((item) => item**2)
// console.log(bayastan)

// let kvadrat = document.getElementById('kvadrat')
// kvadrat.innerHTML = numbers.map((item) => item*item).join(' - ')

// // let student = [
// //     {
// //         name: 'Ahmet',
// //     },
// //     {
// //         name: 'Aktan',
// //     },
// //     {
// //         name: 'Azimbek',
// //     },
// // ]
// // box.innerHTML = student.map((student) => {
// //     return `
// //     <h1>${student.name}</h1>
// //     `
// // })

// let boys = ['Ahmet', 'Aktan','Azimbek']
// let boxes = document.getElementById('boys')
// boxes.innerHTML = boys.map((name) => {
//     return`
//     <h1>${name}</h1>
//     `
// })

// let admin =  {
//     name: 'tilek',
//     age: 16
// }
// admin.name = 'salman'
// admin['age'] = 18
// delete admin.age

// let user = {}  //создали объект
// let car = new Object()  //создали объект
// console.log(user)
// console.log(car)

//     //start      check   step
// for (let i = 0; i <= 10; i++) {
//     console.log(i)
// }

// for (let i = 0; i <= 10; i++) {
//     for(let j = 0; j = 5; j++)
//     console.log("i =", i, "j =", j)
// }

// let array = []
// for(let i = 1; i <= 20; i++) {
//     array.push(i)
// }
// console.log(array)

// let text = document.getElementById('text')
// text.textContent = "<h2>hello adilet</h2>"
// text.innerHTML = "<h2>hello adilet</h2>"

let increment = document.getElementById('increment')
let count = document.getElementById('count')
let decrement = document.getElementById('decrement')

let timer = 0
function Plus() {
    timer++
    count.innerHTML = timer
}
increment.onclick = Plus

function minus() {
    if(timer > 0){
    timer--
    }
    count.innerHTML = timer
}
decrement.onclick = minus

//     function adik(){
//         let num = prompt("Введите число")*1
//         let result = num*timer
//         count.innerHTML = result
// }
// multiply.onclick = adik

let multiply = document.getElementById('multiply')
let span = document.getElementById('result')
multiply.onclick = function() {
    let number = + prompt("Введите число:")
    let result = timer * number
    span.innerHTML = "Результат: " + result
    return result
}




// let multiply = document.getElementById('multiply')
// multiply.onclick = function() {
//     let number = + prompt("Введите число")
//     let result = timer*number
//     span.innerHTML = "Результат: " + result
//     return result
// }