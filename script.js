const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('show'));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('show')));

// Emerald Finance Dark (#0B1F1A) / Light (#F4FBF8) Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.textContent = '☀';
    themeLabel.textContent = 'Light';
  } else {
    document.documentElement.removeAttribute('data-theme');
    themeIcon.textContent = '☾';
    themeLabel.textContent = 'Dark';
  }
  localStorage.setItem('workgrid-emerald-theme', theme);
}

const savedTheme = localStorage.getItem('workgrid-emerald-theme') || 'light';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  applyTheme(isDark ? 'light' : 'dark');
});

document.getElementById('searchForm').addEventListener('submit', event => {
  event.preventDefault();
  const query = document.getElementById('jobSearch').value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll('.job-card').forEach(card => {
    const match = !query || card.dataset.search.includes(query) || card.textContent.toLowerCase().includes(query);
    card.style.display = match ? '' : 'none';
    if (match) visible++;
  });
  document.getElementById('noResults').style.display = visible ? 'none' : 'block';
  document.getElementById('jobs').scrollIntoView({ behavior: 'smooth' });
});

document.querySelectorAll('[data-demo]').forEach(button => {
  button.addEventListener('click', () => alert(button.dataset.demo + ' is a demo action. Connect the backend to make it functional.'));
});

const chatWindow = document.getElementById('chatWindow');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
document.getElementById('chatLaunch').addEventListener('click', () => chatWindow.classList.toggle('open'));
document.getElementById('chatClose').addEventListener('click', () => chatWindow.classList.remove('open'));

function getBotReply(question) {
  const q = question.toLowerCase();
  if (q.includes('escrow') || q.includes('payment') || q.includes('wallet')) {
    return 'Workgrid uses milestone-based escrow. In the planned system, the client funds a milestone, the funds stay held while work is in progress, and release happens after approval or the configured review period. This preview uses demo information only. No real payments are processed.';
  }
  if (q.includes('proposal') || q.includes('apply')) {
    return 'To send a proposal, open a job, review its scope and budget, then submit your price, timeline and a short explanation of how you would complete the work.';
  }
  if (q.includes('client') || q.includes('post') || q.includes('job')) {
    return 'Clients can create an account, post a project with clear requirements and a budget, review freelancer proposals, then agree on a contract and milestones.';
  }
  if (q.includes('milestone') || q.includes('deliver')) {
    return 'A milestone is one agreed part of a project. The freelancer submits the deliverable in the workspace, and the client can approve it or request a revision within the agreed scope.';
  }
  if (q.includes('dispute') || q.includes('problem')) {
    return 'If there is a disagreement, either party can open a dispute and provide relevant project evidence. An authorised administrator reviews it and records the resolution.';
  }
  if (q.includes('freelancer') || q.includes('profile')) {
    return 'Freelancers can build a profile with their skills, portfolio, work history and reviews. Clients can use these details to compare proposals.';
  }
  return 'I can help with finding jobs, posting projects, proposals, milestones, escrow, wallets and disputes. What would you like to know?';
}

function addMessage(text, type) {
  const message = document.createElement('div');
  message.className = type === 'user' ? 'user-message' : 'bot-message';
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendChat(text) {
  const question = text.trim();
  if (!question) return;
  addMessage(question, 'user');
  window.setTimeout(() => addMessage(getBotReply(question), 'bot'), 250);
}

document.getElementById('chatForm').addEventListener('submit', event => {
  event.preventDefault();
  sendChat(chatInput.value);
  chatInput.value = '';
});
document.querySelectorAll('.quick-questions button').forEach(button => {
  button.addEventListener('click', () => sendChat(button.textContent));
});
