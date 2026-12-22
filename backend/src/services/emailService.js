import { config } from '../config/env.js';

export async function sendPickupOtpEmail({ toEmail, studentName, orderReference, otp, amount }) {
  if (!config.resendApiKey) {
    return {
      sent: false,
      reason: 'RESEND_API_KEY is not configured on backend.',
    };
  }

  if (!toEmail) {
    return {
      sent: false,
      reason: 'Recipient email address is missing.',
    };
  }

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;background:#FFF8F0;border-radius:16px;border:1px solid #FED7AA;">
      <h2 style="color:#FF6B2B;margin:0 0 8px;">Cravely · Payment Confirmed!</h2>
      <p style="color:#1E1B18;font-size:14px;line-height:1.5;">
        Hi ${studentName || 'there'}, your payment of <strong>₹${amount}</strong> for order <strong>${orderReference}</strong> is confirmed.
      </p>
      <div style="background:#FFFFFF;border:2px dashed #FF6B2B;border-radius:14px;padding:18px;text-align:center;margin:20px 0;">
        <p style="margin:0 0 6px;font-size:12px;color:#6B625C;text-transform:uppercase;letter-spacing:1px;font-weight:bold;">
          Your 6-Digit Pickup OTP
        </p>
        <p style="margin:0;font-size:32px;font-weight:800;letter-spacing:8px;color:#1E1B18;">
          ${otp}
        </p>
      </div>
      <p style="color:#6B625C;font-size:12px;line-height:1.5;margin:0;">
        Enter this 6-digit OTP on Cravely to confirm your food pickup. Valid for 10 minutes.
      </p>
    </div>
  `;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: config.emailFrom,
        to: [toEmail],
        subject: `Your Cravely Pickup OTP for ${orderReference}`,
        html,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      return {
        sent: false,
        reason: data?.message || `Resend API error (${res.status})`,
      };
    }

    return { sent: true, id: data.id };
  } catch (err) {
    return { sent: false, reason: err.message };
  }
}
