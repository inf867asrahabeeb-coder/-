document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    const msg = document.getElementById('msg');

    if (name === '' || email === ''||  subject === '' || message === '') {
        msg.style.color = 'red';
        msg.innerText = 'يرجى ملء جميع الحقول!';
    } else {
        msg.style.color = 'green';
        msg.innerText = 'تم إرسال رسالتك بنجاح!';
    }
});