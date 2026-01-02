export type SmsMessage = {
  to: string;
  text: string;
};

export const smsApi = {
  send(message: SmsMessage) {
    console.group("📱 SMS MOCK");
    console.log("To:", message.to);
    console.log("Text:", message.text);
    console.groupEnd();
  },
};
