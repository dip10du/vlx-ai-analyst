# VLX AI Analyst Platform

VLX AI Analyst is a sophisticated, AI-powered platform designed to streamline and automate the startup curation process for venture capital. It provides a seamless experience with two distinct interfaces: a modern submission portal for founders and a comprehensive review dashboard for investors.

This project is currently a full-stack, frontend-driven simulation. It demonstrates the complete end-to-end user flow, from a founder submitting their pitch to an investor reviewing the AI-generated analysis, using local state management and a simulated AI service.

## Key Features

### For Founders
- **Modern Landing Page:** A visually appealing and responsive landing page that clearly communicates the platform's value proposition.
- **Multi-Step Submission Form:** An intuitive, guided form that captures essential startup data across key evaluation segments (Founder, Market, Differentiator, Team, and Traction).
- **File & Link Uploads:** Functionality for founders to upload supporting materials, including pitch decks, video pitches, and supplementary links.
- **Progress Indicator:** A clear progress bar that shows founders how far along they are in the submission process.

### For Investors
- **Simulated Secure Login:** A dedicated login page to access the investor-only portal.
- **Investor Dashboard:** A centralized dashboard listing all submitted startup applications, with key metrics like an overall AI score.
- **Detailed Analysis View:** A comprehensive view for each startup, featuring:
    - All data submitted by the founder.
    - An AI-generated summary and deal note.
    - In-depth ratings and analysis across four key segments.
    - A simulated founder interview summary.

### AI & Backend (Simulated)
- **Simulated AI Multi-Agent System:** A backend service (`aiAnalystService.ts`) that mimics the process of a real AI analyzing startup data, generating ratings, a deal note, and qualitative feedback.
- **State Management:** The application currently uses React's local state to manage submissions, providing a complete, self-contained demonstration of the platform's functionality without requiring a database.

## Technology Stack

- **Frontend:**
    - **Framework:** React
    - **Routing:** React Router
    - **Styling:** Tailwind CSS for a modern, responsive, utility-first design.
- **Language:** TypeScript
- **Backend:**
    - **Simulation:** A TypeScript module that simulates API calls and AI processing delays.

## Project Structure

The project is organized into a clean and maintainable structure:

```
/
├── public/
│   └── index.html      # Main HTML entry point
├── src/
│   ├── components/     # Reusable React components
│   │   ├── StartupSubmissionForm.tsx
│   │   ├── InvestorPortal.tsx
│   │   ├── LandingPage.tsx
│   │   ├── LoginPage.tsx
│   │   └── icons.tsx
│   ├── services/
│   │   └── aiAnalystService.ts # Simulated AI backend
│   ├── types.ts        # TypeScript type definitions
│   ├── App.tsx         # Main application component with routing
│   └── index.tsx       # React root entry point
└── README.md           # This file
```

## Getting Started

To run this project locally, you will need Node.js and npm installed.

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**
    (Assuming a standard Node.js project setup)
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm start
    ```
    The application will be available at `http://localhost:3000` (or another port depending on your setup).

## User Flows

### Founder Journey
1.  The founder lands on the main marketing page.
2.  They click "Submit Pitch," which navigates them to the multi-step submission form.
3.  They fill out all required sections: Founder Profile, Market Size, Differentiator, Team/Traction, and Supporting Materials.
4.  Upon completing the final step, they click "Submit for AI Analysis."
5.  A loading screen appears, simulating the AI processing.
6.  After a few seconds, a success message is displayed, and they are automatically redirected to the investor portal to see their submission listed (for demonstration purposes).

### Investor Journey
1.  The investor navigates to the platform and clicks "Investor Login."
2.  They are presented with a simulated login page. They can click "Sign in" without entering credentials.
3.  Upon successful "login," they are redirected to the Investor Dashboard.
4.  The dashboard displays a list of all founder submissions.
5.  The investor can click on any submission to view the detailed analysis page, which includes the AI's ratings, deal note, and all the original data provided by the founder.
