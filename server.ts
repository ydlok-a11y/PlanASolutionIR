import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import nodemailer from 'nodemailer';
import path from 'path';

const PORT = Number(process.env.PORT) || 3000;
const RECIPIENT_EMAIL =
  process.env.INQUIRY_RECIPIENT_EMAIL?.trim() || 'online@planasolution.com';
const DEFAULT_SENDER_EMAIL = 'ydlok@planasolution.com';

const EMAIL_REGEX =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (rateLimitMap.size > 1000) {
    for (const [key, entry] of rateLimitMap.entries()) {
      if (entry.resetAt <= now) {
        rateLimitMap.delete(key);
      }
    }
  }

  const existing = rateLimitMap.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  return true;
}

function sanitizeSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\0]+/g, ' ').trim().slice(0, maxLen);
}

function sanitizeMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\0+/g, '').trim().slice(0, maxLen);
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const NEED_LABELS: Record<string, string> = {
  both_bundle: 'All-in-One IT + POS',
  it_only: 'Managed IT Only',
  pos_only: 'POS Systems Only',
  emergency: 'Urgent Tech Support',
};

const BUSINESS_LABELS: Record<string, string> = {
  retail: 'Retail Store / Boutique',
  restaurant: 'Restaurant / Cafe / Bar',
  startup: 'Tech Startup / Digital Office',
  service: 'Medical / Dental / Professional',
};

const TIMEFRAME_LABELS: Record<string, string> = {
  immediate: 'Immediate (Next 7 days)',
  '1_month': 'Within 30 Days',
  planning: 'Planning / Research',
};

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/inquiries/notify', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        delivered: false,
        configured: true,
        error: 'Too many inquiry requests. Please try again shortly or call 647 229 1326.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};

    const inquiryId = sanitizeSingleLine(body.inquiryId, 64) || `PL-${Date.now()}`;
    const fullName = sanitizeSingleLine(body.fullName, 120);
    const email = sanitizeSingleLine(body.email, 160);
    const phone = sanitizeSingleLine(body.phone, 50);
    const companyName = sanitizeSingleLine(body.companyName, 150);
    const businessTypeRaw = sanitizeSingleLine(body.businessType, 60) || 'retail';
    const primaryNeedRaw = sanitizeSingleLine(body.primaryNeed, 60) || 'both_bundle';
    const timeframeRaw = sanitizeSingleLine(body.timeframe, 40) || 'immediate';
    const notes = sanitizeMultiline(body.notes, 2000);

    const parsedPosCount = Number.isFinite(Number(body.posCount))
      ? Math.max(0, Math.min(500, Math.trunc(Number(body.posCount))))
      : 0;

    if (!fullName || !companyName || !phone || !email) {
      res.status(400).json({
        delivered: false,
        error: 'Missing required fields (fullName, companyName, phone, email).',
      });
      return;
    }

    if (/[\r\n]/.test(email) || !EMAIL_REGEX.test(email)) {
      res.status(400).json({
        delivered: false,
        error: 'Invalid email address format.',
      });
      return;
    }

    const businessType = BUSINESS_LABELS[businessTypeRaw] || businessTypeRaw;
    const primaryNeed = NEED_LABELS[primaryNeedRaw] || primaryNeedRaw;
    const timeframe = TIMEFRAME_LABELS[timeframeRaw] || timeframeRaw;

    const subject = sanitizeSingleLine(
      `[Plan A Solution Inquiry ${inquiryId}] ${companyName} - ${primaryNeed}`,
      200
    );

    const textBody = [
      `New Service Inquiry Received — Plan A Solution`,
      `Reference Code: ${inquiryId}`,
      `----------------------------------------`,
      `Contact Name: ${fullName}`,
      `Company / Store: ${companyName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Solution Needed: ${primaryNeed}`,
      `Industry: ${businessType}`,
      `Estimated POS Stations: ${parsedPosCount}`,
      `Timeframe: ${timeframe}`,
      `Notes:`,
      notes || '(None provided)',
    ].join('\n');

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto; border: 1px solid #cbd5e1; border-radius: 10px; overflow: hidden;">
        <div style="background: #1e3a8a; color: #ffffff; padding: 16px 20px;">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #93c5fd;">Plan A Solution · Service Inquiry</div>
          <h2 style="margin: 4px 0 0; font-size: 18px;">Reference: ${escapeHtml(inquiryId)}</h2>
        </div>
        <div style="padding: 20px; background: #ffffff;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 6px 0; color: #475569; width: 170px;"><strong>Contact Name</strong></td><td style="padding: 6px 0;">${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding: 6px 0; color: #475569;"><strong>Company / Store</strong></td><td style="padding: 6px 0;">${escapeHtml(companyName)}</td></tr>
            <tr><td style="padding: 6px 0; color: #475569;"><strong>Email</strong></td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding: 6px 0; color: #475569;"><strong>Phone</strong></td><td style="padding: 6px 0;">${escapeHtml(phone)}</td></tr>
            <tr><td style="padding: 6px 0; color: #475569;"><strong>Solution Needed</strong></td><td style="padding: 6px 0;">${escapeHtml(primaryNeed)}</td></tr>
            <tr><td style="padding: 6px 0; color: #475569;"><strong>Industry</strong></td><td style="padding: 6px 0;">${escapeHtml(businessType)}</td></tr>
            <tr><td style="padding: 6px 0; color: #475569;"><strong>POS Stations</strong></td><td style="padding: 6px 0;">${parsedPosCount}</td></tr>
            <tr><td style="padding: 6px 0; color: #475569;"><strong>Timeframe</strong></td><td style="padding: 6px 0;">${escapeHtml(timeframe)}</td></tr>
          </table>
          <div style="margin-top: 16px; padding: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
            <div style="font-size: 12px; font-weight: bold; color: #475569; margin-bottom: 6px;">Project Details / Notes</div>
            <div style="font-size: 14px; white-space: pre-wrap;">${escapeHtml(notes || '(None provided)')}</div>
          </div>
        </div>
      </div>
    `;

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT || '465');
    const smtpUser = process.env.SMTP_USER?.trim() || DEFAULT_SENDER_EMAIL;
    const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, '') || '';
    const smtpFrom = process.env.SMTP_FROM?.trim();

    if (resendApiKey) {
      try {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: smtpFrom || `Plan A Solution <${DEFAULT_SENDER_EMAIL}>`,
            to: [RECIPIENT_EMAIL],
            reply_to: email,
            subject,
            text: textBody,
            html: htmlBody,
          }),
        });

        if (!resendRes.ok) {
          const detail = await resendRes.text();
          console.error('Resend API delivery error:', resendRes.status, detail.slice(0, 300));
          res.status(502).json({
            delivered: false,
            configured: true,
            recipient: RECIPIENT_EMAIL,
            error: 'Email service rejected the delivery request.',
          });
          return;
        }

        res.json({
          delivered: true,
          configured: true,
          sender: smtpFrom || DEFAULT_SENDER_EMAIL,
          recipient: RECIPIENT_EMAIL,
        });
        return;
      } catch (err) {
        console.error('Resend transport failure:', err);
        res.status(502).json({
          delivered: false,
          configured: true,
          recipient: RECIPIENT_EMAIL,
          error: 'Failed to reach email delivery service.',
        });
        return;
      }
    }

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: Number.isFinite(smtpPort) ? smtpPort : 465,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: smtpFrom || `"Plan A Solution Inquiries" <${smtpUser}>`,
          to: RECIPIENT_EMAIL,
          replyTo: email,
          subject,
          text: textBody,
          html: htmlBody,
        });

        res.json({
          delivered: true,
          configured: true,
          sender: smtpUser,
          recipient: RECIPIENT_EMAIL,
        });
        return;
      } catch (err) {
        console.error('SMTP delivery error:', err);
        res.status(502).json({
          delivered: false,
          configured: true,
          recipient: RECIPIENT_EMAIL,
          error: 'SMTP server failed to send the email notification.',
        });
        return;
      }
    }

    console.warn(
      `Inquiry ${inquiryId} stored in Firestore, but email delivery from ${smtpUser} to ${RECIPIENT_EMAIL} is waiting for SMTP_PASS or RESEND_API_KEY configuration.`
    );
    res.status(503).json({
      delivered: false,
      configured: false,
      sender: smtpUser,
      recipient: RECIPIENT_EMAIL,
      error: 'Email transport credentials (SMTP_PASS or RESEND_API_KEY) are not configured on the server yet.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
