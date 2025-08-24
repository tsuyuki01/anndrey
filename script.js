// Abas com hash + animações
const tabs = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.tab-panel');

function selectTab(id){
  panels.forEach(p => p.classList.remove('active'));
  tabs.forEach(t => t.setAttribute('aria-selected','false'));
  const panel = document.getElementById(id);
  const btn = [...tabs].find(t => t.dataset.tab === id);
  if(panel && btn){
    panel.classList.add('active');
    btn.setAttribute('aria-selected','true');
    history.replaceState(null, '', '#' + id);
    // micro animação ao trocar
    panel.animate([{opacity:0, transform:'translateY(6px)'},{opacity:1, transform:'none'}], {duration:250, easing:'ease-out'});
  }
}

tabs.forEach(btn => btn.addEventListener('click', () => selectTab(btn.dataset.tab)));

// On load via hash
window.addEventListener('DOMContentLoaded', () => {
  const hash = location.hash.replace('#','');
  if(hash){ selectTab(hash); }
});

// Botão voltar ao topo
const scrollBtn = document.querySelector('.scroll-top');
window.addEventListener('scroll', () => {
  if(window.scrollY > 200){ scrollBtn.classList.add('show'); }
  else{ scrollBtn.classList.remove('show'); }
});
scrollBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// Mural (salva no localStorage)
const form = document.getElementById('form-mural');
const lista = document.getElementById('mural-lista');
const STORAGE_KEY = 'mural-aj';

function renderMensagens(){
  const msgs = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  lista.innerHTML = '';
  msgs.forEach(({nome, mensagem, quando}) => {
    const div = document.createElement('div');
    div.className = 'msg';
    div.innerHTML = `<b>${escapeHTML(nome)}</b> — <small>${new Date(quando).toLocaleString()}</small><br>${escapeHTML(mensagem)}`;
    lista.appendChild(div);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();
  if(!nome || !mensagem) return;
  const msgs = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  msgs.unshift({nome, mensagem, quando: Date.now()});
  localStorage.setItem(STORAGE_KEY, JSON.stringify(msgs.slice(0, 50)));
  form.reset();
  renderMensagens();
});

function escapeHTML(str){
  return str.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

renderMensagens();
