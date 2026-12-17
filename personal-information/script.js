// INTRODUCE ME


function introduceMe() {

    const visitorName =
        document.getElementById("visitorName").value.trim();

    const greetingResult =
        document.getElementById("greetingResult");

    let message;

    if (visitorName === "") {

        message =
            "Please enter your name first! 😊";

    } else {

        message = `Hello, ${visitorName}! 👋 Nice to meet you! I'm Khalil Bernz P. Llanos. Welcome to my portfolio.`;

    }

    greetingResult.classList.remove("show");
    typeMessage(greetingResult, message, 25).then(() => {
        greetingResult.classList.add("show");
    });
}

async function typeMessage(el, text, delay = 30) {
    el.textContent = "";
    for (let i = 0; i < text.length; i++) {
        el.textContent += text.charAt(i);
        await new Promise(r => setTimeout(r, delay));
    }
}

// CONTACT FORM

function submitForm() {

    const name =
        document.getElementById("fullName").value;

    const message =
        document.getElementById("message").value;

    if (name === "" || message === "") {

        alert("Please complete the required fields.");

        return false;

    } else {

        const submitBtn = document.querySelector('.submit-btn');
        submitBtn.textContent = 'Message Sent ✓';
        submitBtn.classList.add('btn-success');
        setTimeout(() => {
            submitBtn.textContent = 'Send Message';
            submitBtn.classList.remove('btn-success');
        }, 2500);

        return false;
    }
}