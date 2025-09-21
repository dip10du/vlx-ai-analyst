import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FundraisingIcon, 
  ConnectIcon, 
  DataDrivenIcon, 
  RefinePitchIcon,
  SubmitIcon,
  AnalysisIcon,
  ConnectInvestorsIcon
} from './icons';

export const LandingPage: React.FC = () => {
  const benefits = [
    {
      title: "Fund Raising Insights",
      description: "Identify and address potential weaknesses in your pitch to improve your chances of securing funding.",
      icon: <FundraisingIcon className="h-8 w-8 text-blue-400" />,
    },
    {
      title: "Connect with Investors",
      description: "Our platform is also used by family offices, VCs, and accredited investors on Angel AI.",
      icon: <ConnectIcon className="h-8 w-8 text-purple-400" />,
    },
    {
      title: "Data-Driven Insights",
      description: "Get ratings on key areas like market, team, and differentiation to inform your strategy for future funding rounds.",
      icon: <DataDrivenIcon className="h-8 w-8 text-pink-400" />,
    },
    {
      title: "Refine Your Pitch",
      description: "Use AI-generated follow-up questions to anticipate investor feedback and refine your presentation.",
      icon: <RefinePitchIcon className="h-8 w-8 text-green-400" />,
    },
  ];

  const processSteps = [
    {
      name: '1. Submit Your Pitch',
      description: 'Complete our guided submission form and upload your materials. It’s fast, secure, and straightforward.',
      icon: SubmitIcon,
    },
    {
      name: '2. Get AI-Powered Analysis',
      description: 'Our multi-agent system analyzes your submission, providing a comprehensive deal note and key insights.',
      icon: AnalysisIcon,
    },
    {
      name: '3. Connect with Investors',
      description: 'Your analyzed pitch is shared with our network of accredited investors, opening doors to funding opportunities.',
      icon: ConnectInvestorsIcon,
    },
  ];

  return (
    <div className="bg-slate-900 text-slate-200">
      {/* Hero Section */}
      <div className="relative px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-4xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
              <span className="text-gradient">Analyze. Connect. Invest.</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Our AI-powered platform streamlines the venture capital process, from initial pitch to final investment.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link to="/submit" className="rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all transform hover:scale-105">
                Submit Your Pitch
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-indigo-400">How It Works</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A simple, transparent process for founders.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
              {processSteps.map((step) => (
                <div key={step.name} className="relative pl-16">
                  <dt className="text-base font-semibold leading-7 text-white">
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 border border-slate-700">
                      <step.icon className="h-6 w-6 text-indigo-400" aria-hidden="true" />
                    </div>
                    {step.name}
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-slate-400">{step.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div id="features" className="py-24 sm:py-32 bg-slate-800/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
             <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Gain a Competitive Edge</h2>
             <p className="mt-4 text-lg leading-8 text-slate-300">
               Our platform helps you refine your pitch before a single investor meeting. Gain a competitive edge with professional, data-driven insights that help you attract top-tier investment.
             </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4 md:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex flex-col p-8 bg-slate-800/50 rounded-2xl transition-all hover:bg-slate-800/80 hover:scale-105">
                  <dt className="text-lg font-semibold leading-7 text-white">
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900">
                      {benefit.icon}
                    </div>
                    {benefit.title}
                  </dt>
                  <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-slate-400">
                    <p className="flex-auto">{benefit.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>


      {/* Footer */}
      <footer className="bg-slate-900">
        <div className="mx-auto max-w-7xl overflow-hidden px-6 py-12 lg:px-8">
          <p className="text-center text-xs leading-5 text-slate-400">
            &copy; 2024 VLX AI Analyst. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};