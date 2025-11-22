// Log in
const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

function registerJs () {
    registerBtn.addEventListener('click', () => {
        container.classList.add("active");
    })

    loginBtn.addEventListener('click', () => {
        container.classList.remove("active");
    })
}

const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
    if(menu.classList.contains('disp') == true) {
        menu.classList.remove('disp')
    } else {
        menu.classList.add('disp')
    }
})