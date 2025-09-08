# Email Template Manager

A comprehensive email template management system that allows users to create, edit, and preview email templates with a visual editor.

## Features

### ✨ Core Functionality
- **Template List Management**: View all email templates in a sidebar with last edited dates
- **Visual Editor**: Rich text editor with formatting toolbar (bold, italic, underline, alignment)
- **Real-time Preview**: Live preview of how emails will look to recipients
- **Template Variables**: Support for dynamic variables like [Name], [Bank Name], [Request Number]
- **Create/Edit Templates**: Modal-based template creation and editing

### 🎨 UI/UX Features
- **Three-Panel Layout**: Template list | Editor | Preview
- **Responsive Design**: Adapts to different screen sizes
- **Professional Styling**: Matches Figma designs with consistent branding
- **Interactive Elements**: Hover states, selected states, smooth transitions

### 🛠️ Technical Features
- **TypeScript Support**: Fully typed components and interfaces
- **Component Architecture**: Modular, reusable components
- **State Management**: React hooks for local state management
- **Content Editable**: Rich text editing with HTML output
- **Mock Data**: Sample templates for testing and development

## Components

### EmailTemplateList
- Displays all available templates
- Shows template names and last edited dates
- Handles template selection
- Create new template button

### EmailTemplateEditor
- Rich text editor with formatting toolbar
- Subject line editing
- Variable insertion buttons
- Real-time content updates
- Preview mode toggle

### EmailTemplatePreview
- Live preview of email templates
- Variable substitution with sample data
- Professional email layout
- Company branding (Tredora.io)

### CreateTemplateModal
- Modal for creating new templates
- Form validation
- Template name and subject required fields
- Optional initial content

## Usage

```tsx
import EmailTemplatesPage from '@/app/(Root)/dashboard/email-templates/page';

// The page component handles all functionality internally
<EmailTemplatesPage />
```

## Data Structure

```typescript
interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  content: string;
  lastEdited: string;
  isActive?: boolean;
}
```

## Available Variables

The system supports the following template variables:
- `[Name]` - Recipient's name
- `[Bank Name]` - Bank institution name
- `[Request Number]` - Request/transaction ID
- `[Bid Amount]` - Bid amount (for financial templates)
- `[OTP_CODE]` - One-time password codes
- `[Contact Name]` - Contact person name
- `[Contact Email]` - Contact email address
- `[Contact Phone]` - Contact phone number

## Sample Templates

The system comes with 7 pre-built templates:
1. Bank Bid Receive
2. Issuing Bank Confirmation
3. Bank OTP
4. Current Bank Confirmation
5. Contact Person Added
6. Contact Person Updated
7. Bank Bid Receive (alternate)

## Styling

The components use Tailwind CSS with custom color variables matching the Tredora brand:
- Primary: `#293fcc`
- Secondary: `#185abc`
- Background: `#f6f6f9`
- Text: `#32324d`
- Muted: `#666687`

## File Structure

```
components/email-templates/
├── EmailTemplateList.tsx      # Template sidebar
├── EmailTemplateEditor.tsx    # Rich text editor
├── EmailTemplatePreview.tsx   # Email preview
├── CreateTemplateModal.tsx    # Create/edit modal
└── README.md                  # This file

app/(Root)/dashboard/email-templates/
└── page.tsx                   # Main page component

interfaces/
└── emailTemplate.ts           # TypeScript interfaces

data/
└── emailTemplates.ts          # Mock data
```

## Navigation

The email templates page is accessible via:
- URL: `/dashboard/email-templates`
- Sidebar: "Email Templates" menu item
- Icon: Mail icon (LuMail)

## Future Enhancements

- **Drag & Drop**: Visual email builder with drag-and-drop components
- **Template Categories**: Organize templates by type/purpose
- **Version History**: Track template changes over time
- **Template Sharing**: Share templates between users
- **Advanced Variables**: Conditional content and loops
- **HTML Export**: Export templates as standalone HTML files
- **Email Testing**: Send test emails to verify formatting
- **Template Analytics**: Track template usage and performance
