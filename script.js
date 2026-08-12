const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
const count=document.querySelector('#bag-count');
const toast=document.querySelector('#toast');
let bagCount=0;

menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

document.querySelectorAll('.add').forEach(btn=>{
  btn.addEventListener('click',()=>{
    bagCount++;
    count.textContent=bagCount;
    toast.textContent=`${btn.dataset.product} added to your bag`;
    toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'),2200);
  });
});

document.querySelector('#year').textContent=new Date().getFullYear();
