'use strict';

const reasons = document.getElementById('reasons');
const comment = document.getElementById('comment');
const copy = document.getElementById('copy');
const status = document.getElementById('copy-status');
document.getElementById('delivery-hint').hidden = false;
copy.hidden = false;

function showStatus(message, error = false) {
  status.textContent = message;
  status.classList.toggle('error', error);
}

reasons.addEventListener('change', () => showStatus(''));
comment.addEventListener('input', () => showStatus(''));

copy.addEventListener('click', async () => {
  const selected = Array.from(reasons.querySelectorAll('input:checked'), input => `• ${input.value}`);
  const note = comment.value.trim();
  if (!selected.length && !note) {
    showStatus('Выберите причину или добавьте комментарий.', true);
    return;
  }

  const feedback = ['Отзыв о MAX Chat Exporter', ...selected, ...(note ? ['', note] : [])].join('\n');
  try {
    await navigator.clipboard.writeText(feedback);
    showStatus('Отзыв скопирован. Вставьте его в сообщение в Telegram.');
  } catch {
    showStatus('Не удалось скопировать отзыв. Вы можете написать разработчику в Telegram.', true);
  }
});
