import React, { useState, useCallback, ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { StartupData, StartupSubmission } from '../types';
import { FormStep } from '../types';
import { analyzeStartup } from '../services/aiAnalystService';
import { ArrowLeftIcon, ArrowRightIcon, LoadingSpinner } from './icons';

interface StartupSubmissionFormProps {
  onSubmit: (submission: StartupSubmission) => void;
}

const initialFormData: StartupData = {
  companyName: '',
  founderProfile: { name: '', role: '', founderMarketFit: '' },
  problemMarket: { problemDescription: '', targetMarket: '', marketSize: '' },
  differentiator: { ipDetails: '', businessModel: '', uniqueValueProp: '' },
  teamTraction: { teamMembers: '', kpis: '' },
  fileUploads: { pitchDeck: undefined, videoPitch: undefined, links: '' },
};

export const StartupSubmissionForm: React.FC<StartupSubmissionFormProps> = ({ onSubmit }) => {
  const [step, setStep] = useState<FormStep>(FormStep.Founder);
  const [formData, setFormData] = useState<StartupData>(initialFormData);
  const navigate = useNavigate();

  const handleBack = () => setStep(prev => prev - 1);

  const handleInputChange = useCallback(<T extends Exclude<keyof StartupData, 'companyName' | 'fileUploads'>, P extends keyof StartupData[T]>(
    section: T,
    field: P
  ) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as object),
        [field]: value
      }
    }));
  }, []);

  const handleLinksChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
      const value = e.target.value;
      setFormData(prev => ({
          ...prev,
          fileUploads: { ...prev.fileUploads, links: value }
      }));
  };

  const handleFileChange = (field: 'pitchDeck' | 'videoPitch') => (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData(prev => ({ ...prev, fileUploads: { ...prev.fileUploads, [field]: file }}));
    }
  };
  
  const handleSimpleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
      setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (step < FormStep.Uploads) {
      setStep(prev => prev + 1);
    } else if (step === FormStep.Uploads) {
      setStep(FormStep.Submitting);
      const aiAnalysis = await analyzeStartup(formData);
      const newSubmission: StartupSubmission = {
        id: `sub_${Date.now()}`,
        submittedAt: new Date(),
        startupData: formData,
        aiAnalysis,
      };
      onSubmit(newSubmission);
      setStep(FormStep.Complete);
      setTimeout(() => {
          navigate('/investor');
      }, 3000);
    }
  };

  const renderContent = () => {
    switch (step) {
      case FormStep.Founder:
        return <FormSection title="1. Founder Profile">
            <Input name="companyName" label="Company Name" value={formData.companyName} onChange={handleSimpleInputChange} />
            <Input name="name" label="Founder's Name" value={formData.founderProfile.name} onChange={handleInputChange('founderProfile', 'name')} />
            <Input name="role" label="Role" value={formData.founderProfile.role} onChange={handleInputChange('founderProfile', 'role')} />
            <Textarea name="founderMarketFit" label="Founder-Market Fit" value={formData.founderProfile.founderMarketFit} onChange={handleInputChange('founderProfile', 'founderMarketFit')} placeholder="Explain why you are the right person to solve this problem..." />
        </FormSection>;
      case FormStep.Market:
         return <FormSection title="2. Problem & Market Size">
            <Textarea name="problemDescription" label="Problem Description" value={formData.problemMarket.problemDescription} onChange={handleInputChange('problemMarket', 'problemDescription')} placeholder="Describe the problem you are solving..." />
            <Input name="targetMarket" label="Target Market" value={formData.problemMarket.targetMarket} onChange={handleInputChange('problemMarket', 'targetMarket')} />
            <Input name="marketSize" label="Market Size (TAM, SAM, SOM)" value={formData.problemMarket.marketSize} onChange={handleInputChange('problemMarket', 'marketSize')} />
        </FormSection>;
      case FormStep.Differentiator:
        return <FormSection title="3. Unique Differentiator">
            <Input name="ipDetails" label="IP / Secret Sauce" value={formData.differentiator.ipDetails} onChange={handleInputChange('differentiator', 'ipDetails')} />
            <Textarea name="businessModel" label="Business Model" value={formData.differentiator.businessModel} onChange={handleInputChange('differentiator', 'businessModel')} placeholder="How do you make money?" />
            <Textarea name="uniqueValueProp" label="Unique Value Proposition" value={formData.differentiator.uniqueValueProp} onChange={handleInputChange('differentiator', 'uniqueValueProp')} placeholder="What makes you different from competitors?" />
        </FormSection>;
      case FormStep.Team:
        return <FormSection title="4. Team & Traction">
            <Textarea name="teamMembers" label="Key Team Members & Backgrounds" value={formData.teamTraction.teamMembers} onChange={handleInputChange('teamTraction', 'teamMembers')} />
            <Textarea name="kpis" label="Key Performance Indicators (KPIs)" value={formData.teamTraction.kpis} onChange={handleInputChange('teamTraction', 'kpis')} placeholder="e.g., Revenue, MRR, ARR, CAC, LTV, Churn..." />
        </FormSection>;
      case FormStep.Uploads:
        return <FormSection title="5. Supporting Materials">
           <FileInput
                id="pitchDeck"
                label="Pitch Deck (PPTX, DOCX, TXT, PDF)"
                onChange={handleFileChange('pitchDeck')}
                fileName={formData.fileUploads.pitchDeck?.name}
                acceptedFileTypes=".pptx,.docx,.txt,.pdf"
            />
            <FileInput
                id="videoPitch"
                label="Video Pitch"
                onChange={handleFileChange('videoPitch')}
                fileName={formData.fileUploads.videoPitch?.name}
                acceptedFileTypes="audio/*,video/*"
            />
            <Textarea 
                name="links" 
                label="Or provide links instead:" 
                value={formData.fileUploads.links} 
                onChange={handleLinksChange} 
                placeholder="Paste multiple links here, separated by a new line (e.g., Pitch Deck URL, Video Pitch URL, Website URL)" 
            />
        </FormSection>;
      case FormStep.Submitting:
        return <div className="text-center py-16">
            <div className="flex justify-center items-center">
                <LoadingSpinner />
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-slate-100">Analyzing Submission...</h2>
            <p className="mt-2 text-slate-300">Our AI agents are evaluating your data. This may take a moment.</p>
        </div>;
      case FormStep.Complete:
        return <div className="text-center py-16">
             <h2 className="text-3xl font-bold text-green-500">Submission Complete!</h2>
            <p className="mt-2 text-slate-300">Thank you. Your application has been received and analyzed. Redirecting you to the investor portal...</p>
        </div>;
      default:
        return null;
    }
  };

  const ProgressIndicator = () => {
    const totalSteps = 5;
    const currentStepNumber = step;
    const progressPercentage = Math.round((currentStepNumber / totalSteps) * 100);

    return (
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          <span className="text-base font-medium text-slate-300">Step {currentStepNumber} of {totalSteps}</span>
          <span className="text-base font-medium text-slate-300">{progressPercentage}% Complete</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div className="bg-indigo-500 h-2.5 rounded-full" style={{ width: `${progressPercentage}%`, transition: 'width 0.3s ease-in-out' }}></div>
        </div>
      </div>
    );
  };

  const renderFormWrapper = (content: React.ReactNode) => (
    <div className="max-w-2xl mx-auto bg-slate-800 p-8 rounded-lg shadow-2xl text-slate-200">
        {step >= FormStep.Founder && step <= FormStep.Uploads && <ProgressIndicator />}
        <form onSubmit={handleFormSubmit}>
            {content}
            {step >= FormStep.Founder && step <= FormStep.Uploads && (
                 <div className={`mt-8 flex ${step === FormStep.Founder ? 'justify-end' : 'justify-between'}`}>
                    {step > FormStep.Founder &&
                        <button type="button" onClick={handleBack} className="inline-flex items-center gap-x-2 rounded-md bg-transparent px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-slate-600 hover:bg-slate-700">
                            <ArrowLeftIcon className="h-5 w-5" /> Back
                        </button>
                    }
                    <button type="submit" className="inline-flex items-center gap-x-2 rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">
                      {step < FormStep.Uploads ? (
                          <>Next <ArrowRightIcon className="h-5 w-5" /></>
                      ) : (
                          'Submit for AI Analysis'
                      )}
                    </button>
                </div>
            )}
        </form>
      </div>
  )

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {renderFormWrapper(renderContent())}
    </div>
  );
};


const FormSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="space-y-6">
        <h2 className="text-2xl font-semibold leading-7 text-white">{title}</h2>
        {children}
    </div>
);

const Input: React.FC<{label: string, name: string, value: string, onChange: (e: any) => void, placeholder?: string}> = ({label, name, value, onChange, placeholder}) => (
    <div className="sm:col-span-full">
        <label htmlFor={name} className="block text-sm font-medium leading-6 text-slate-300">{label}</label>
        <div className="mt-2">
            <input type="text" name={name} id={name} value={value} onChange={onChange} placeholder={placeholder} className="block w-full rounded-md border-0 py-1.5 bg-slate-900/50 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"/>
        </div>
    </div>
);

const Textarea: React.FC<{label: string, name: string, value: string, onChange: (e: any) => void, placeholder?: string}> = ({label, name, value, onChange, placeholder}) => (
    <div className="col-span-full">
        <label htmlFor={name} className="block text-sm font-medium leading-6 text-slate-300">{label}</label>
        <div className="mt-2">
            <textarea id={name} name={name} rows={3} value={value} onChange={onChange} placeholder={placeholder} className="block w-full rounded-md border-0 py-1.5 bg-slate-900/50 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"></textarea>
        </div>
    </div>
);

const FileInput: React.FC<{
    id: string;
    label: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    fileName?: string;
    acceptedFileTypes: string;
}> = ({ id, label, onChange, fileName, acceptedFileTypes }) => {
    return (
        <div className="col-span-full">
            <label htmlFor={id} className="block text-sm font-medium leading-6 text-slate-300">{label}</label>
            <div className="mt-2 p-4 flex flex-col justify-center items-start rounded-lg border border-slate-700 bg-slate-900/50">
                <div className="flex items-center">
                    <label htmlFor={id} className="cursor-pointer rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">
                        <span>Choose File</span>
                        <input id={id} name={id} type="file" className="sr-only" onChange={onChange} accept={acceptedFileTypes} />
                    </label>
                    <span className="ml-4 text-sm text-slate-400">{fileName || "No file chosen"}</span>
                </div>
                 {fileName && (
                    <div className="mt-3 text-sm text-slate-300 w-full">
                        <span className="font-medium">Selected:</span>
                        <p className="inline-block ml-2 p-2 bg-slate-700/50 rounded-md truncate max-w-full">{fileName}</p>
                    </div>
                )}
            </div>
        </div>
    );
};