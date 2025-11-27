// config/notifications.js
export const notificationConfig = {
  // Configuración de Gmail
  gmail: {
    service: "gmail",
    user: process.env.GMAIL_USER || "matajosemanuel46@gmail.com", // Ejemplo: tu-email@gmail.com
    pass: process.env.GMAIL_APP_PASSWORD || "hernandez02", // Contraseña de aplicación de Gmail
  },
  
  // Configuración de Twilio para WhatsApp
  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID || "",
    authToken: process.env.TWILIO_AUTH_TOKEN || "",
    whatsappFrom: process.env.TWILIO_WHATSAPP_FROM || "", // Ejemplo: whatsapp:+14155238886
  },
  
  // Configuración de notificaciones
  stockThreshold: process.env.STOCK_THRESHOLD || 5, // Stock mínimo para alertar
  adminEmail: process.env.ADMIN_EMAIL || "", // Email del administrador
  adminWhatsApp: process.env.ADMIN_WHATSAPP || "", // WhatsApp del administrador (formato: +521234567890)
};
