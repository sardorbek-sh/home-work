





const user = {
  name: "sardorbek",
  age: 13
};


const input = prompt("Введите name или age");


if (input === "name") {
  alert("Имя пользователя: " + user.name);
} else if (input === "age") {
  alert("Возраст пользователя: " + user.age);
} else {
  alert("я же сказал нужно ввести только 'name' или 'age'");
}
