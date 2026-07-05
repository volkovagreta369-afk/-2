const button = document.querySelector('.button');

button.addEventListener('click', changeBackgroundColor);

function changeBackgroundColor() {
    document.body.classList.toggle('red-mode');
}