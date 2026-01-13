import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

interface EmailOptions {
  to: string[];
  subject: string;
  html: string;
}

class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    const isProduction = process.env.NODE_ENV === 'production';

    // Use Mailtrap for testing, Office 365 for production
    this.transporter = nodemailer.createTransport({
      host: isProduction ? 'smtp.office365.com' : process.env.SMTP_HOST,
      port: isProduction ? 587 : Number(process.env.SMTP_PORT || 2525),
      secure: false,
      auth: {
        user: isProduction ? 'Bwachira@disigroup.com' : process.env.SMTP_USER,
        pass: isProduction ? process.env.SMTP_PASSWORD : process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    this.verifyConnection();
  }

  /** Verify SMTP connection */
  private async verifyConnection(): Promise<void> {
    try {
      await this.transporter.verify();
      console.log('✅ SMTP server connection verified successfully');
    } catch (error) {
      console.error('❌ SMTP connection failed:', error);
      throw new Error('Failed to connect to email server. Please check your SMTP configuration.');
    }
  }

  /** Send issue notification email to admins */
  async sendIssueNotification(
    adminEmails: string[],
    issueTitle: string,
    issueDescription: string,
    issueCategory: string,
    createdBy: string
  ): Promise<boolean> {
    try {
      const emailOptions: EmailOptions = {
        to: adminEmails,
        subject: `🚨 New Issue Raised: ${issueTitle}`,
        html: `
          <html>
          <body style="font-family: Arial, sans-serif; background: #f4f4f4; color: #333;">
            <div style="max-width:600px;margin:auto;background:white;border-radius:8px;overflow:hidden;">
              <div style="background:#d32f2f;color:white;padding:20px;text-align:center;">
                <h2>🚨 New Issue Raised - DisiSolves</h2>
              </div>
              <div style="padding:20px;">
                <p><strong>Dear Administrator,</strong></p>
                <p>A new issue has been raised and requires your attention.</p>
                <p><strong>Title:</strong> ${issueTitle}</p>
                <p><strong>Category:</strong> ${this.getCategoryDisplayName(issueCategory)}</p>
                <p><strong>Raised by:</strong> ${createdBy}</p>
                <p><strong>Description:</strong><br>${issueDescription.replace(/\n/g, '<br>')}</p>
                <a href="${this.getSystemUrl()}" 
                   style="display:inline-block;margin-top:20px;background:#d32f2f;color:white;padding:10px 20px;text-decoration:none;border-radius:5px;">
                   Review in DisiSolves
                </a>
              </div>
            </div>
          </body>
          </html>
        `,
      };

      await this.sendBulkEmails(adminEmails, emailOptions);
      console.log(`✅ Issue notification sent to ${adminEmails.length} admins`);
      return true;
    } catch (error) {
      console.error('❌ Failed to send issue notification:', error);
      return false;
    }
  }

  /** Send answer approval notification */
  async sendAnswerApprovalNotification(
    adminEmails: string[],
    questionTitle: string,
    answerAuthor: string,
    answerPreview: string
  ): Promise<boolean> {
    try {
      const emailOptions: EmailOptions = {
        to: adminEmails,
        subject: `⏳ Answer Pending Approval: ${questionTitle}`,
        html: `
          <html>
          <body style="font-family: Arial, sans-serif; background: #f4f4f4;">
            <div style="max-width:600px;margin:auto;background:white;border-radius:8px;overflow:hidden;">
              <div style="background:#ff9800;color:white;padding:20px;text-align:center;">
                <h2>⏳ Answer Pending Approval - DisiSolves</h2>
              </div>
              <div style="padding:20px;">
                <p><strong>Dear Administrator,</strong></p>
                <p>An answer was submitted and needs approval before publication.</p>
                <p><strong>Question:</strong> ${questionTitle}</p>
                <p><strong>Submitted by:</strong> ${answerAuthor}</p>
                <p><strong>Preview:</strong><br>
                  <i>${answerPreview.substring(0, 300)}${answerPreview.length > 300 ? '...' : ''}</i>
                </p>
                <a href="${this.getSystemUrl()}" 
                   style="display:inline-block;margin-top:20px;background:#ff9800;color:white;padding:10px 20px;text-decoration:none;border-radius:5px;">
                   Review Answer
                </a>
              </div>
            </div>
          </body>
          </html>
        `,
      };

      await this.sendBulkEmails(adminEmails, emailOptions);
      console.log(`✅ Answer approval email sent to ${adminEmails.length} admins`);
      return true;
    } catch (error) {
      console.error('❌ Failed to send answer approval email:', error);
      return false;
    }
  }

  /** Send bulk emails */
  private async sendBulkEmails(emails: string[], options: EmailOptions): Promise<void> {
    const emailPromises = emails.map(email =>
      this.transporter.sendMail({
        from: '"DisiSolves System" <bwachira@disigroup.com>',
        to: email,
        subject: options.subject,
        html: options.html,
        headers: {
          'X-Priority': '1',
          'X-MSMail-Priority': 'High',
          Importance: 'high',
        },
      })
    );

    await Promise.all(emailPromises);
  }

  /** Map category names to friendly display names */
  private getCategoryDisplayName(category: string): string {
    const categoryMap: Record<string, string> = {
      ibml: 'IBML Scanners',
      softtrac: 'SoftTrac',
      omniscan: 'OmniScan',
      hardware: 'Hardware',
      software: 'Software',
      network: 'Network',
    };
    return categoryMap[category] || category;
  }

  /** Get system base URL */
  private getSystemUrl(): string {
    return process.env.PRODUCTION_URL || 'http://localhost:5000';
  }

  /** Test SMTP configuration */
  async testEmailConfiguration(): Promise<boolean> {
    try {
      const testResult = await this.transporter.sendMail({
        from: '"DisiSolves Test" <bwachira@disigroup.com>',
        to: 'bwachira@disigroup.com',
        subject: '✅ DisiSolves Email Configuration Test',
        html: `
          <h2>✅ Email Configuration Successful</h2>
          <p>This email confirms that your SMTP configuration works.</p>
          <p><strong>Timestamp:</strong> ${new Date().toLocaleString()}</p>
        `,
      });

      console.log('✅ Test email sent successfully');
      return true;
    } catch (error) {
      console.error('❌ Test email failed:', error);
      return false;
    }
  }
}

export const emailService = new EmailService();
