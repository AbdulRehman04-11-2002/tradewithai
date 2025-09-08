import { EmailTemplate } from '@/interfaces/emailTemplate';

export const mockEmailTemplates: EmailTemplate[] = [
  {
    id: '1',
    name: 'Bank Bid Receive',
    subject: 'New Bid on Request #[Request Number]',
    content: `<div>
      <h3>Hi [Name]</h3>
      <p>[Bank Name] has placed a new bid on your request (Request # [Request Number]).</p>
      <p>Click on my request to review the details:</p>
      <div style="text-align: center; margin: 20px 0;">
        <a href="#" style="background-color: #293fcc; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">Go to my request</a>
      </div>
      <p>Best Regards,<br/>Tradero.io</p>
    </div>`,
    lastEdited: 'Today',
    isActive: true
  },
  {
    id: '2',
    name: 'Issuing Bank Confirmation',
    subject: 'Bank Confirmation Required',
    content: `<div>
      <h3>Hi [Name]</h3>
      <p>Your issuing bank confirmation is required for request #[Request Number].</p>
      <p>Please review and confirm the details at your earliest convenience.</p>
      <div style="text-align: center; margin: 20px 0;">
        <a href="#" style="background-color: #293fcc; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">Confirm Now</a>
      </div>
      <p>Best Regards,<br/>Tradero.io</p>
    </div>`,
    lastEdited: '16/6/25'
  },
  {
    id: '3',
    name: 'Bank OTP',
    subject: 'Your OTP Code',
    content: `<div>
      <h3>Hi [Name]</h3>
      <p>Your One-Time Password (OTP) is: <strong>[OTP_CODE]</strong></p>
      <p>This code will expire in 10 minutes. Please use it to complete your transaction.</p>
      <p>If you didn't request this code, please ignore this email.</p>
      <p>Best Regards,<br/>Tradero.io</p>
    </div>`,
    lastEdited: '15/6/25'
  },
  {
    id: '4',
    name: 'Bank Bid receive',
    subject: 'New Bid Received',
    content: `<div>
      <h3>Hi [Name]</h3>
      <p>You have received a new bid from [Bank Name] on your request.</p>
      <p>Request ID: [Request Number]</p>
      <p>Bid Amount: [Bid Amount]</p>
      <div style="text-align: center; margin: 20px 0;">
        <a href="#" style="background-color: #293fcc; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">View Bid Details</a>
      </div>
      <p>Best Regards,<br/>Tradero.io</p>
    </div>`,
    lastEdited: '14/6/25'
  },
  {
    id: '5',
    name: 'Current Bank Confirmation',
    subject: 'Bank Confirmation Update',
    content: `<div>
      <h3>Hi [Name]</h3>
      <p>Your bank confirmation status has been updated for request #[Request Number].</p>
      <p>Current Status: [Status]</p>
      <p>Please check your dashboard for more details.</p>
      <div style="text-align: center; margin: 20px 0;">
        <a href="#" style="background-color: #293fcc; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">View Dashboard</a>
      </div>
      <p>Best Regards,<br/>Tradero.io</p>
    </div>`,
    lastEdited: '13/6/25'
  },
  {
    id: '6',
    name: 'Contact person added',
    subject: 'New Contact Person Added',
    content: `<div>
      <h3>Hi [Name]</h3>
      <p>A new contact person has been added to your account:</p>
      <p><strong>Name:</strong> [Contact Name]<br/>
      <strong>Email:</strong> [Contact Email]<br/>
      <strong>Phone:</strong> [Contact Phone]</p>
      <p>They now have access to your account as per the assigned permissions.</p>
      <p>Best Regards,<br/>Tradero.io</p>
    </div>`,
    lastEdited: '12/6/25'
  },
  {
    id: '7',
    name: 'Contact person updated',
    subject: 'Contact Person Information Updated',
    content: `<div>
      <h3>Hi [Name]</h3>
      <p>Contact person information has been updated in your account:</p>
      <p><strong>Updated Contact:</strong> [Contact Name]</p>
      <p>The changes have been applied successfully.</p>
      <div style="text-align: center; margin: 20px 0;">
        <a href="#" style="background-color: #293fcc; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">View Contacts</a>
      </div>
      <p>Best Regards,<br/>Tradero.io</p>
    </div>`,
    lastEdited: '12/6/25'
  }
];
