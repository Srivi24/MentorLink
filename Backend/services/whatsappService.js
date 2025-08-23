// File path: services/whatsappService.js

const venom = require('venom-bot');

let client;

// Initialize the client with a single configuration object
venom
  .create({
    session: 'whatsapp-session', // The session name
    headless: 'new',
    folderNameToken: 'tokens',   // Folder name for tokens from your sessionOptions
    mkdirFolderToken: './',      // Path from your sessionOptions
    catchQR: (base64Qrimg, asciiQR) => {
      console.log('QR Code received, scan it using WhatsApp');
      console.log(asciiQR); // Optional to print the QR in the terminal
    },
  })
  .then((venomClient) => {
    client = venomClient;
    console.log('Venom client is ready!');
  })
  .catch((error) => {
    console.error('Error initializing Venom client:', error);
  });

exports.sendWhatsAppMessage = async (to, message) => {
  try {
    // Check if the client is ready before sending
    if (!client) {
      console.error('Client not initialized yet.');
      throw new Error('WhatsApp client is not ready.');
    }
    const chatId = `${to}@c.us`; // WhatsApp ID
    await client.sendText(chatId, message);
    console.log('Message sent:', chatId, message);
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    throw error;
  }
};