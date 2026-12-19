
if(localStorage.getItem('currentTheme')==='light')
    document.body.classList.add('light-theme');

const themeToggle=document.getElementById('themeToggle');
function updateThemeButton()
    {
        if(!themeToggle)
            return;
        const light=document.body.classList.contains('light-theme');
        const label=light?'Switch to dark mode':'Switch to light mode';
        themeToggle.setAttribute('aria-pressed',String(light));
        themeToggle.setAttribute('aria-label',label);
        themeToggle.setAttribute('title',label);
        themeToggle.querySelector('.theme-icon').textContent=light?'☾':'☀';
    }
if(themeToggle)
    {
        updateThemeButton();
        themeToggle.addEventListener('click',()=>{document.body.classList.toggle('light-theme');
            localStorage.setItem('currentTheme',document.body.classList.contains('light-theme')?'light':'dark');
            updateThemeButton();
        });
    }
const descButton=document.getElementById('descriptionToggle'),desc=document.getElementById('homeDescription');
if(descButton&&desc)
    {
        descButton.addEventListener('click',()=>{const opening=desc.hidden;desc.hidden=!opening;descButton.setAttribute('aria-expanded',String(opening));
            descButton.querySelector('span').textContent=opening?'－':'＋';
        });
    }
document.querySelectorAll('.year').forEach(el=>el.textContent=new Date().getFullYear());
