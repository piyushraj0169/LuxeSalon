import nodemailer from 'nodemailer';

// Mock Email Transport using Ethereal Email for testing without real credentials
export const sendConfirmationEmail = async (userEmail, bookingDetails) => {
  try {
    const testAccount = await nodemailer.createTestAccount();

    const transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: testAccount.user, // generated ethereal user
        pass: testAccount.pass, // generated ethereal password
      },
    });

    const info = await transporter.sendMail({
      from: '"LuxeSalon Admin" <no-reply@luxesalon.com>',
      to: userEmail,
      subject: "Booking Confirmed - LuxeSalon",
      text: `Your booking for ${bookingDetails.serviceName} on ${bookingDetails.date} at ${bookingDetails.timeSlot} has been confirmed.`,
      html: `<b>Hello!</b><p>Your booking for <b>${bookingDetails.serviceName}</b> on <b>${bookingDetails.date}</b> at <b>${bookingDetails.timeSlot}</b> is confirmed.</p>`,
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info)); // Important for viewing the mock email
  } catch (error) {
    console.error("Error sending email:", error);
  }
};
