export type EmailMessage = {
  to: string;
  subject: string;
  html: string;
};

export const emailApi = {
  send(message: EmailMessage) {
    console.group("📧 EMAIL MOCK");
    console.log("To:", message.to);
    console.log("Subject:", message.subject);
    console.log("Body:", message.html);
    console.groupEnd();
  },
};
