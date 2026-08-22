import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const { issue, email, timestamp } = await request.json();

    // Validate the data
    if (!issue) {
      return NextResponse.json({ error: 'Issue description is required' }, { status: 400 });
    }
    const mailUser = process.env.ISSUE_MAIL_USER;
    const mailPassword = process.env.ISSUE_MAIL_PASSWORD;
    const mailRecipient = process.env.ISSUE_MAIL_RECIPIENT;

    if (!mailUser || !mailPassword || !mailRecipient) {
      return NextResponse.json({ error: 'Issue reporting is not configured' }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: mailUser,
        pass: mailPassword
      }
    });

    // Setup email data
    const mailOptions = {
      from: mailUser,
      to: mailRecipient,
      subject: 'New Issue Reported from Portfolio Website',
      text: `Issue: ${issue}\n\nReported by: ${email || 'Anonymous'}\nTimestamp: ${timestamp}`,
      html: `
        <h2>New Issue Reported</h2>
        <p><strong>Issue:</strong> ${issue}</p>
        <p><strong>Reported by:</strong> ${email || 'Anonymous'}</p>
        <p><strong>Timestamp:</strong> ${timestamp}</p>
      `
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving issue:', error);
    return NextResponse.json({ error: 'Failed to save issue' }, { status: 500 });
  }
}