export interface FounderProfile {
  name: string;
  role: string;
  founderMarketFit: string;
}

export interface ProblemMarket {
  problemDescription: string;
  targetMarket: string;
  marketSize: string;
}

export interface Differentiator {
  ipDetails: string;
  businessModel: string;
  uniqueValueProp: string;
}

export interface TeamTraction {
  teamMembers: string;
  kpis: string;
}

export interface FileUploads {
  pitchDeck?: File;
  videoPitch?: File;
  links: string;
}

export interface StartupData {
  companyName: string;
  founderProfile: FounderProfile;
  problemMarket: ProblemMarket;
  differentiator: Differentiator;
  teamTraction: TeamTraction;
  fileUploads: FileUploads;
}

export interface AIFeedback {
    rating: number; // 1-10
    analysis: string;
}

export interface AIAnalysis {
    summary: string;
    founderFit: AIFeedback;
    marketPotential: AIFeedback;
    uniqueDifferentiator: AIFeedback;
    teamAndTraction: AIFeedback;
    dealNote: string;
    simulatedFounderInterview: string;
}

export interface InvestorFeedback {
    rating: number; // 1-10
    comments: string;
}

export interface StartupSubmission {
    id: string;
    submittedAt: Date;
    startupData: StartupData;
    aiAnalysis: AIAnalysis;
    investorFeedback?: InvestorFeedback;
}

export enum FormStep {
  Founder = 1,
  Market,
  Differentiator,
  Team,
  Uploads,
  Submitting,
  Complete
}