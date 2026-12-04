let h1 = document.getElementsByTagName('h1')[0];
let btn = document.getElementsByTagName('button')[0];
let p = document.getElementsByTagName('p')[0]

btn.addEventListener('click', () => {
    h1.innerHTML = 'hello annu babu'
    p.innerHTML = 'hello how are you '
    p.style.color = "red"
    p.style.fontSize = '20px'
});
