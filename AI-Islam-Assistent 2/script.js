const buttons = document.querySelectorAll('.card');
const aiButton = document.querySelector('.ai-card');

const main = document.querySelector('main');
const aiPage = document.getElementById('aiPage');
const contentPage = document.getElementById('contentPage');
const morePage = document.getElementById('morePage');
const pageTitle = document.getElementById('pageTitle');

const backButtons = document.querySelectorAll('.backBtn');

function hideAllPages() {
  aiPage.classList.add('hidden');
  contentPage.classList.add('hidden');
  morePage.classList.add('hidden');
  main.classList.remove('hidden');
}

aiButton.addEventListener('click', () => {
  main.classList.add('hidden');
  aiPage.classList.remove('hidden');
});

buttons.forEach(btn => {
  btn.addEventListener('click', () => {

    const pageName = btn.dataset.page;

    if (pageName === 'more') {
      main.classList.add('hidden');
      morePage.classList.remove('hidden');
    } else {
      main.classList.add('hidden');
      contentPage.classList.remove('hidden');
      pageTitle.textContent = btn.textContent;
    }

  });
});

backButtons.forEach(btn => {
  btn.addEventListener('click', hideAllPages);
});



document.addEventListener('DOMContentLoaded', function () {

  const themeBtn = document.getElementById('themeToggle');

  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeBtn.textContent =
      document.body.classList.contains('dark')
        ? '☀️ Светлая тема'
        : '🌙 Тёмная тема';
  });

});


sendBtn.addEventListener('click', () => {
  if (!userInput.value) return;

  const userMsg = document.createElement('div');
  userMsg.className = 'message user';
  userMsg.textContent = userInput.value;

  chat.appendChild(userMsg);

  const aiMsg = document.createElement('div');
  aiMsg.className = 'message ai';
  aiMsg.textContent = 'Ответ будет добавлен позже.';

  chat.appendChild(aiMsg);

  userInput.value = '';
});



    const pageName = btn.dataset.page;
    pageTitle.textContent = btn.textContent;

    main.classList.add('hidden');
    page.classList.remove('hidden');

    