// <!--1) Напишите функцию для извлечения чисел - это функция которая принимает строку и возвращает массив всех чисел в строке 
// Пример: 

// const extractNumbers(str) {
//     return // Ваш код
// }

// extractNumbers("a1fg5hj6") // вернёт [1, 5, 6] -->

const str = "a1fg5hj6";

// Извлекаем все цифры и превращаем их в числа
const numbers = (str.match(/\d/g) || []).map(Number);

console.log(numbers); // [1, 5, 6]


// 2) Напишите функцию рекурсию которая будет выводить в консоль числа
//  фибоначчи с задержкой в одну секунду (ограничение число 144)

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


async function findnumber(max = 144) {
    try {
        let a = 0,
        b = 1;

        while (a <= max) {
            console.log(a);
            await delay(1000); 
            let next = a + b;
            a = b;
            b = next;
        }
    } catch (error) {
        console.error(error);
    }
}

findnumber();


// 3) Сделать запрос на API используя async await и try catch 
// Делайте запроса на этот API => https://fakestoreapi.com/products
// Из полученных данных возьмите ключ title у каждого объекта и выведите их в консоль 

async function fetchProductTitles() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();

        data.forEach(product => {
            console.log(product.title);
        });

    } catch (error) {
        console.error( error);
    }
}

fetchProductTitles();


// 4) Создайте 5 кнопок внутри которого будут названия цветов на английском
// Пример:

// 9

// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Делегирование событий</title>
// </head>
// <body>

// <div>
//     <button>red</button>
//     <button>green</button>
//     <button>blue</button>
//     <button>yellow</button>
//     <button>purple</button>
// </div>

// </body>
// </html>

// При помощи делегирования событий сделайте так чтобы при нажатии на какую либо из кнопок менялся цвет заднего фона body на цвет нажатой кнопки
const container = document.getElementById('color-buttons');

container.addEventListener('click', function(event) {
    if (event.target.tagName === 'BUTTON') {
        const color = event.target.textContent;
        document.body.style.backgroundColor = color;
    }
});

// 5) Создайте кнопку которая будет отображать блок либо скрывать его
// Надо сделать блок просто квадратным, а рядом кнопка , если нажать на 
//  неё то блок скроется, если снова нажать на ту же кнопку то блок снова покажется


const block = document.getElementById('block');
const button = document.getElementById('blockButton');

button.addEventListener('click',() => {
    if (block.style.display === 'none') {
        block.style.display = 'block'; 
    } else {
    block.style.display = 'none';
    }
});


// 6) Отобразите на странице цифру ноль и начните его увеличивать на +1 каждую мили-секунду  -
//  остановите отсчёт когда счётчик дойдёт до 100


let value = 0; 
const popo = document.getElementById('popo');

const interval = setInterval(function() {
    value++;
    popo.textContent = value;

    if (value >= 100) {
        clearInterval(interval);
    }
},0.1);


// 7) Создайте кнопку при нажатии на которую будет отправляться GET запрос на JSON и полученные 
// данные от туда выводите в консоль (JSON создавайте на своё усмотрение) используйте async await

const buttonABC = document.getElementById('abcButton');

buttonABC.onclick = async function() {
    try {
        const response = await fetch('data.json');
        const data = await response.json();
        console.log(data); 

    } catch (error) {
        console.error(error);
    }
};