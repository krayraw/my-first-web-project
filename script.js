console .log("Привет, мир!");
let userName = prompt( "Как вас зовут?" );
alert( "Привет, " + userName + "!" );
const myButton = document .getElementById( "myBtn" );
myButton.addEventListener( "click" , function () {   alert( "Кнопка нажата!" ); });
let count = 0;
const button = document.getElementById("myBtn");
myButton.addEventListener("click", function ( event )
{count++;console.log(count);})