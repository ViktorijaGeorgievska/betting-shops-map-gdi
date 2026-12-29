const ACCESS_KEY = "ffec9696-5ffc-450e-835c-87d84ad48291";

const form = document.querySelector("#contact-form");
const sendButton = form.querySelector(".btn");
const statusElement = document.querySelector("#form-status");

form.addEventListener("submit", async (event) => {
    event.preventDefault(); // do not reload the page

    // 1. Collect everything that is written in the form and add the key
    const formData = new FormData(form);
    formData.append("access_key", ACCESS_KEY);

    // 2. Block the button, so the message is not sent twice
    sendButton.disabled = true;
    statusElement.textContent = "Sending...";

    // 3. Send it and wait for the answer
    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });
        const result = await response.json();

        if (result.success) {
            statusElement.textContent = "Your message was sent.";
            form.reset();
        } else {
            statusElement.textContent = "The message was not sent. Please try again.";
        }
    } catch (error) {
        statusElement.textContent = "The message was not sent. Check your internet connection.";
    }

    // 4. The button works again
    sendButton.disabled = false;
});