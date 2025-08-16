
// Dark mode persistence
(function(){
  const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const saved = localStorage.getItem('theme');
  if(saved==='light' || (!saved && !prefers)){
    document.documentElement.classList.add('light');
  }
})();

function toggleTheme(){
  const root = document.documentElement;
  const isLight = root.classList.toggle('light');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

// Active link
function setActive(path){
  document.querySelectorAll('.navlinks a').forEach(a=>{
    if(a.getAttribute('href') === path) a.classList.add('active');
  });
}

// Habits tracker logic (on /pages/habits.html)
function initHabits(){
  const grid = document.getElementById('habit-grid');
  if(!grid) return;
  const days = 30;
  const habits = JSON.parse(localStorage.getItem('habits:list')||'["Hydratation","Sport","Lecture"]');
  const state = JSON.parse(localStorage.getItem('habits:state')||'{}');
  const today = new Date(); today.setHours(0,0,0,0);

  // Render header
  const thead = document.getElementById('habit-head');
  const hrow = document.createElement('tr');
  hrow.innerHTML = '<th>Habitude</th>' + Array.from({length:days}, (_,i)=>{
    const d = new Date(); d.setDate(today.getDate()-((days-1)-i));
    return `<th title="${d.toISOString().slice(0,10)}">${d.getDate()}</th>`;
  }).join('');
  thead.appendChild(hrow);

  // Render rows
  const tbody = document.getElementById('habit-body');
  habits.forEach(name=>{
    const key = name;
    const row = document.createElement('tr');
    row.innerHTML = `<td><strong>${name}</strong></td>`;
    for(let i=0;i<days;i++){
      const d = new Date(); d.setDate(today.getDate()-((days-1)-i));
      const ds = d.toISOString().slice(0,10);
      const checked = state[key]?.[ds] ? 'checked' : '';
      const id = btoa(key+'|'+ds);
      row.insertAdjacentHTML('beforeend', `<td style="text-align:center"><input type="checkbox" id="${id}" ${checked}></td>`);
    }
    tbody.appendChild(row);
  });

  // Listen toggles
  tbody.addEventListener('change', (e)=>{
    if(e.target.type !== 'checkbox') return;
    const decoded = atob(e.target.id).split('|');
    const [name, ds] = decoded;
    state[name] = state[name] || {};
    state[name][ds] = e.target.checked;
    localStorage.setItem('habits:state', JSON.stringify(state));
  });

  // Add habit
  const form = document.getElementById('add-habit-form');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const input = document.getElementById('new-habit');
    const val = input.value.trim();
    if(!val) return;
    if(!habits.includes(val)){
      habits.push(val);
      localStorage.setItem('habits:list', JSON.stringify(habits));
      location.reload();
    }
  });
}

// Keyboard shortcut for habits
window.addEventListener('keydown', (e)=>{ if(e.key==='g'){window._gpressed=true;} else if(window._gpressed&&e.key==='h'){window.location.href='/pages/habits.html';} else {window._gpressed=false;}});
