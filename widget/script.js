const search =document.querySelector('.search');
const input=document.querySelector('input');
const btn=document.querySelector('.btn');

btn.addEventlistener('click',()=>{
    search.classList.toggle('active');
    input.focus();
});