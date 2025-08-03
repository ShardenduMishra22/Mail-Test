import { SendEmail } from "./sendEmail.js";

const allEmails = [
  "23bcs083@iiitdwd.ac.in"
];

const sendingEmail = async ( to_email ) => {
  SendEmail({ to_email })
    .then(() => {
      console.log("Email successfully sent!");
    })
    .catch((error) => {
      console.error("Error sending email:", error);
    });
}

for (const email of allEmails) {
  sendingEmail(email);
}