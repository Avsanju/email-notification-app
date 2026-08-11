const form = document.getElementById("notificationForm");
const result = document.getElementById("result");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    result.textContent = "Sending notification...";

    try {

        const response = await fetch("/send-notification", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const data = await response.json();

        if (data.success) {

            result.textContent = data.message;

            form.reset();

        } else {

            result.textContent = data.message;

        }

    } catch (error) {

        console.error(error);

        result.textContent =
            "An error occurred while sending the notification.";
    }

});