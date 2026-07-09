const nodemailer = require('nodemailer');
const env = require('../config/env');
const logger = require('../logger');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.port === 465,
      auth: { user: env.smtp.user, pass: env.smtp.pass },
    });
  }

  async send({ to, subject, html, text }) {
    if (env.isTest) return; // skip in test env
    try {
      await this.transporter.sendMail({
        from: env.smtp.from,
        to,
        subject,
        html,
        text,
      });
      logger.info('Email sent', { to, subject });
    } catch (err) {
      logger.error('Email send failed', { error: err.message, to, subject });
    }
  }

  async sendPasswordReset(email, token) {
    const link = `${env.APP_URL || 'http://localhost:3000'}/reset-password?token=${token}`;
    await this.send({
      to: email,
      subject: 'Reset Your Password — OneFund',
      html: `<p>Click <a href="${link}">here</a> to reset your password. This link expires in 1 hour.</p>`,
      text: `Reset your password: ${link}`,
    });
  }
}

module.exports = new EmailService();
