
/* 
4. Определить по номеру недели его день
   Например: 1 -> Понедельник
             2 -> Вторник
             ....
             7 -> Воскресенье */

let month = 12;
let season = +prompt("Введите номер месяца:");
switch (season) {
    case 1:
        alert("Зима");
        break;
    case 2:
        alert("Зима");
        break;
    case 3:
        alert("Весна");
        break;
    case 4:
        alert("Весна");
        break;
    case 5:
        alert("Весна");
        break;
    case 6:
        alert("Лето");
        break;
    case 7:
        alert("Лето");
        break;
    case 8:
        alert("Лето");
        break;
    case 9:
        alert("Осень");
        break;
    case 10:
        alert("Осень");
        break;
    case 11:
        alert("Осень");
        break;
    case 12:
        alert("Зима");
        break;
    default:
        alert("Некорректный месяц");
        break;
}

let nameMonth = +prompt("Введите номер месяца:");
switch (nameMonth) {
    case 1:
        alert("Январь");
        break;
    case 2:
        alert("Февраль");
        break;
    case 3:
        alert("Март");
        break;
    case 4:
        alert("Апрель");
        break;
    case 5:
        alert("Май");
        break;
    case 6:
        alert("Июнь");
        break;
    case 7:
        alert("Июль");
        break;
    case 8:
        alert("Август");
        break;
    case 9:
        alert("Сентябрь");
        break;
    case 10:
        alert("Октябрь");
        break;
    case 11:
        alert("Ноябрь");
        break;
    case 12:
        alert("Декабрь");
        break;
    default:
        alert("Некорректное название месяца");
        break;
}

let week = +prompt("Введите номер недели:");
switch (week) {
    case 1:
        alert("Понедельник");
        break;
    case 2:
        alert("Вторник");
        break;
    case 3:
        alert("Среда");
        break;
    case 4:
        alert("Четверг");
        break;
    case 5:
        alert("Пятница");
        break;
    case 6:
        alert("Суббота");
        break;
    case 7:
        alert("Воскресенье");
        break;
    default:
        alert("Некорректный номер недели");
        break;
}