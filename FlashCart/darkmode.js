const toggle=document.getElementById('theme-toggle');
const root=document.documentElement;

const saved=localStorage.getItem('theme');
const systemDark=window.matchMedia("(prefers-color-scheme: dark)").matches;
const initial=saved|| (systemDark ? 'dark' : 'light');
setTheme(initial);

toggle.addEventListener('click',()=>{
    const current=root.getAttribute('data-theme');
    const newTheme=current==='dark'?'light':'dark';
    setTheme(next);
});

function setTheme(theme){
    root.setAttribute('data-theme',theme);
    localStorage.setItem('theme',theme);
    toggle.textContent=theme==='dark'?'Light Mode':'Dark Mode';
}
