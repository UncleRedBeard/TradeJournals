const inquiry = document.getElementById('inquiry');

document.getElementById('open-inquiry').addEventListener('click', () => inquiry.showModal());
inquiry.querySelector('.close-dialog').addEventListener('click', () => inquiry.close());
inquiry.querySelector('.cancel').addEventListener('click', () => inquiry.close());
