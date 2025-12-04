# EmployShift - Job Portal Platform

A complete, production-ready Next.js 14 job portal with three role-based dashboards (Admin, Company, Job Applier).

## Features

### Job Applier Dashboard
- Browse and search jobs
- Save favorite jobs
- Upload resume
- Track applications (Active/Pending/Rejected)
- Receive notifications
- View analytics

### Company Dashboard
- Post new jobs
- Manage job listings
- View applicants
- Search job appliers
- Company profile management
- Analytics dashboard

### Admin Dashboard
- User management
- Job moderation
- Company approvals
- System reports and analytics
- Support ticket management
- System settings

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState)
- **Charts**: Custom SVG charts
- **Type Safety**: TypeScript

## Installation

1. Download the project ZIP file
2. Extract to your desired location
3. Run `npm install` or `npm install --legacy-peer-deps`
4. Run `npm run dev` to start the development server
5. Open http://localhost:3000 in your browser

## Project Structure

\`\`\`
app/
├── layout.tsx                 # Root layout with navbar
├── page.tsx                   # Landing page
├── select-role/              # Role selection page
├── login/[role]/             # Role-specific login pages
├── register/[role]/          # Role-specific register pages
├── job-applier/              # Job applier dashboard
│   ├── page.tsx
│   ├── browse-jobs/
│   ├── saved-jobs/
│   ├── resume/
│   ├── applied-jobs/
│   ├── notifications/
│   ├── profile/
│   └── analytics/
├── company/                  # Company dashboard
│   ├── page.tsx
│   ├── post-job/
│   ├── manage-jobs/
│   ├── applicants/
│   ├── search-appliers/
│   ├── profile/
│   └── analytics/
└── admin/                    # Admin dashboard
    ├── page.tsx
    ├── manage-users/
    ├── manage-jobs/
    ├── approvals/
    ├── reports/
    ├── support/
    └── settings/

components/
├── navbar.tsx               # Top navigation
├── sidebar.tsx              # Role-based sidebar
├── stat-card.tsx            # Statistics card
├── chart-bar.tsx            # Bar chart component
├── chart-line.tsx           # Line chart component
└── chart-pie.tsx            # Pie chart component

data/
└── dummy-data.ts            # Static dummy data

public/
└── logo.svg                 # EmployShift logo

app/
├── globals.css              # Global styles with design tokens
├── layout.tsx               # Root layout
└── page.tsx                 # Landing page

tailwind.config.ts           # Tailwind configuration
tsconfig.json                # TypeScript configuration
package.json                 # Dependencies
\`\`\`

## Credentials for Testing

You can login with any credentials to access the respective dashboards:
- Go to `/select-role?mode=login`
- Select your role (Admin, Company, or Job Applier)
- Enter any email and password

## Design System

### Colors
- **Primary**: #FF0FB7 → #7A1FFF (Gradient)
- **Accent**: #F252CE
- **Background**: #F7F7F7
- **Text**: #1A1A1A
- **Secondary Text**: #A1A1A1

### Typography
- **Font**: Inter, system-ui
- **Font Sizes**: Tailwind defaults
- **Line Height**: Optimized for readability

## Features Included

✓ Complete landing page with CTA
✓ Three role-based authentication flows
✓ Three fully functional dashboards
✓ Job browsing and filtering
✓ Resume upload mock
✓ Application tracking
✓ Company management
✓ Admin controls
✓ Statistics and analytics with charts
✓ Responsive design
✓ Smooth animations and transitions
✓ No backend/API required
✓ No runtime errors

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, refer to the documentation or contact support.
