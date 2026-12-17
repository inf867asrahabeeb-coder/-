const form = document.getElementById("contactForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
        msg.style.color = "red";
        msg.innerText = "يرجى ملء جميع الحقول.";
    } else {
        msg.style.color = "green";
        msg.innerText = "تم إرسال رسالتك بنجاح!";
        form.reset();
    }
});