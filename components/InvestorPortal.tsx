
import React, { useState } from 'react';
import type { StartupSubmission, AIFeedback, StartupData } from '../types';
import { StarIcon, ArrowLeftIcon } from './icons';

interface InvestorPortalProps {
  submissions: StartupSubmission[];
}

export const InvestorPortal: React.FC<InvestorPortalProps> = ({ submissions }) => {
  const [selectedSubmissionId, setSelectedSubmissionId] = useState<string | null>(null);

  const selectedSubmission = submissions.find(s => s.id === selectedSubmissionId);

  if (selectedSubmission) {
    return <StartupDetailView submission={selectedSubmission} onBack={() => setSelectedSubmissionId(null)} />;
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">Investor Dashboard</h1>
        <p className="mt-1 text-lg text-slate-300">Review and rate incoming startup applications.</p>
      </div>
      {submissions.length === 0 ? (
        <div className="text-center py-16 bg-slate-800 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-slate-100">No submissions yet.</h2>
          <p className="text-slate-400 mt-2">As startups submit their applications, they will appear here for your review.</p>
        </div>
      ) : (
        <div className="bg-slate-800 shadow-md rounded-lg overflow-hidden">
          <ul role="list" className="divide-y divide-slate-700">
            {submissions.map(submission => (
              <li key={submission.id} onClick={() => setSelectedSubmissionId(submission.id)} className="hover:bg-slate-700/50 cursor-pointer">
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <p className="text-md font-semibold text-indigo-400 truncate">{submission.startupData.companyName}</p>
                    <div className="ml-2 flex-shrink-0 flex">
                      <RatingBadge rating={calculateAverageRating(submission.aiAnalysis)} />
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-slate-400">
                        {submission.startupData.problemMarket.targetMarket}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-slate-400 sm:mt-0">
                       <p>Submitted: {submission.submittedAt.toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const StartupDetailView: React.FC<{ submission: StartupSubmission; onBack: () => void }> = ({ submission, onBack }) => {
    const { startupData, aiAnalysis } = submission;

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-slate-200">
            <button onClick={onBack} className="mb-6 inline-flex items-center gap-x-2 rounded-md bg-slate-700 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-slate-600 hover:bg-slate-600">
                <ArrowLeftIcon className="h-5 w-5" /> Back to Dashboard
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: AI Analysis */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-slate-800 p-6 rounded-lg shadow">
                        <h2 className="text-2xl font-bold text-white">{startupData.companyName}</h2>
                        <p className="mt-1 text-slate-300">{aiAnalysis.summary}</p>
                    </div>

                    <div className="bg-slate-800 p-6 rounded-lg shadow">
                         <h3 className="text-xl font-semibold mb-4 text-white">AI Segment Analysis</h3>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <AnalysisCard title="Founder Fit" feedback={aiAnalysis.founderFit} />
                             <AnalysisCard title="Market Potential" feedback={aiAnalysis.marketPotential} />
                             <AnalysisCard title="Unique Differentiator" feedback={aiAnalysis.uniqueDifferentiator} />
                             <AnalysisCard title="Team & Traction" feedback={aiAnalysis.teamAndTraction} />
                         </div>
                    </div>

                     <div className="bg-slate-800 p-6 rounded-lg shadow">
                         <h3 className="text-xl font-semibold mb-2 text-white">AI Generated Deal Note</h3>
                         <p className="text-slate-300 whitespace-pre-wrap font-mono text-sm">{aiAnalysis.dealNote}</p>
                    </div>
                    
                    <div className="bg-slate-800 p-6 rounded-lg shadow">
                         <h3 className="text-xl font-semibold mb-2 text-white">Simulated Founder Conversation</h3>
                         <p className="text-slate-300 italic">{aiAnalysis.simulatedFounderInterview}</p>
                    </div>
                </div>

                {/* Right Column: Investor Actions & Submitted Data */}
                <div className="space-y-8">
                    <div className="bg-slate-800 p-6 rounded-lg shadow">
                         <h3 className="text-xl font-semibold mb-4 text-white">Investor Rating</h3>
                         <p className="text-sm text-slate-400">Feature to add your rating and comments coming soon.</p>
                         <textarea className="mt-2 block w-full rounded-md border-0 py-1.5 bg-slate-700 text-white shadow-sm ring-1 ring-inset ring-slate-600 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6" rows={4} placeholder="Your private notes..."></textarea>
                         <button className="mt-4 w-full rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">Save Note</button>
                    </div>
                     <div className="bg-slate-800 p-6 rounded-lg shadow">
                         <h3 className="text-xl font-semibold mb-4 text-white">Submitted Data</h3>
                         <dl className="divide-y divide-slate-700">
                            {Object.entries(startupData)
                                .filter(([key]) => !['fileUploads', 'companyName'].includes(key))
                                .map(([key, value]) => (
                                    <div key={key} className="py-3">
                                        <dt className="text-sm font-medium text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</dt>
                                        <dd className="text-sm text-slate-200 mt-1">
                                           <ul className="space-y-1 pl-4 border-l border-slate-600">
                                                {Object.entries(value as object).map(([subKey, subValue]) => (
                                                    <li key={subKey}>
                                                        <strong className="font-normal text-slate-300 capitalize">{subKey.replace(/([A-Z])/g, ' $1')}:</strong> <span className="text-slate-200">{String(subValue) || 'N/A'}</span>
                                                    </li>
                                                ))}
                                           </ul>
                                        </dd>
                                    </div>
                                ))
                            }
                            <div key="fileUploads" className="py-3">
                                <dt className="text-sm font-medium text-slate-400">Attachments & Links</dt>
                                <dd className="text-sm text-slate-200 mt-1">
                                    <ul className="space-y-2 pl-4 border-l border-slate-600">
                                        {startupData.fileUploads.pitchDeck && <li><strong>Pitch Deck:</strong> {startupData.fileUploads.pitchDeck.name}</li>}
                                        {startupData.fileUploads.videoPitch && <li><strong>Video Pitch:</strong> {startupData.fileUploads.videoPitch.name}</li>}
                                        {startupData.fileUploads.links && 
                                            <li>
                                                <strong>Supporting Links:</strong>
                                                <div className="whitespace-pre-wrap mt-1 p-2 bg-slate-700/50 rounded text-slate-300">
                                                    {startupData.fileUploads.links.split('\n').map((link, i) => (
                                                        link.trim() && <a key={i} href={link} target="_blank" rel="noopener noreferrer" className="block text-indigo-400 hover:underline">{link}</a>
                                                    ))}
                                                </div>
                                            </li>
                                        }
                                    </ul>
                                </dd>
                            </div>
                         </dl>
                    </div>
                </div>
            </div>
        </div>
    );
};

const calculateAverageRating = (analysis: StartupSubmission['aiAnalysis']): number => {
    const ratings = [
        analysis.founderFit.rating,
        analysis.marketPotential.rating,
        analysis.uniqueDifferentiator.rating,
        analysis.teamAndTraction.rating
    ];
    const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
    return Math.round(avg * 10) / 10;
};

const RatingBadge: React.FC<{ rating: number }> = ({ rating }) => {
    const colorClass = rating >= 8 ? 'bg-green-500/20 text-green-300' : rating >= 6 ? 'bg-yellow-500/20 text-yellow-300' : 'bg-red-500/20 text-red-300';
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
            <StarIcon className="w-4 h-4 mr-1"/>
            {rating.toFixed(1)} AI Score
        </span>
    );
};

const AnalysisCard: React.FC<{ title: string; feedback: AIFeedback }> = ({ title, feedback }) => (
    <div className="p-4 border border-slate-700 rounded-lg bg-slate-800/50">
        <div className="flex justify-between items-start">
            <h4 className="font-semibold text-slate-100">{title}</h4>
            <div className="flex items-center gap-1 text-lg font-bold text-indigo-400">
                <StarIcon className="w-5 h-5 text-indigo-500" />
                <span>{feedback.rating}/10</span>
            </div>
        </div>
        <p className="mt-2 text-sm text-slate-300">{feedback.analysis}</p>
    </div>
);