
import type { StartupData, AIAnalysis } from '../types';

const generateRating = (): number => Math.floor(Math.random() * 4) + 6; // Random rating between 6 and 9

const generateAnalysis = (topic: string): string => {
    const intros = [
        `The submission shows a strong understanding of ${topic}.`,
        `There is a clear and compelling vision for ${topic}.`,
        `Further validation is needed regarding ${topic}, but the initial premise is solid.`,
        `The approach to ${topic} is innovative and well-articulated.`
    ];
    const details = [
        "The provided data aligns with current market trends.",
        "The competitive landscape seems to be well understood.",
        "Execution risk appears to be moderate.",
        "The potential for scalability is significant."
    ];
    return `${intros[Math.floor(Math.random() * intros.length)]} ${details[Math.floor(Math.random() * details.length)]}`;
};

export const analyzeStartup = (startupData: StartupData): Promise<AIAnalysis> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const analysis: AIAnalysis = {
        summary: `AI-generated summary for ${startupData.companyName}: This startup presents a promising opportunity in the ${startupData.problemMarket.targetMarket.toLowerCase()} sector. With a strong founder and a clear value proposition, it has the potential for significant growth. Key areas for due diligence include market penetration strategy and long-term scalability.`,
        founderFit: {
          rating: generateRating(),
          analysis: generateAnalysis("the founder's background and market fit")
        },
        marketPotential: {
          rating: generateRating(),
          analysis: generateAnalysis("the target market and its size")
        },
        uniqueDifferentiator: {
          rating: generateRating(),
          analysis: generateAnalysis("the unique value proposition and business model")
        },
        teamAndTraction: {
          rating: generateRating(),
          analysis: generateAnalysis("the team's expertise and current traction")
        },
        dealNote: `AI Deal Note:\n\n**Company:** ${startupData.companyName}\n\n**Core Thesis:** The company is poised to disrupt the ${startupData.problemMarket.targetMarket.toLowerCase()} space with its innovative approach to ${startupData.differentiator.uniqueValueProp.toLowerCase()}.\n\n**Strengths:**\n- Founder exhibits deep domain expertise.\n- Clearly defined problem and a large addressable market.\n- Business model shows potential for high margins.\n\n**Risks/Concerns:**\n- Early-stage traction needs to be accelerated.\n- Competitive pressures may increase.\n- Dependency on key personnel.\n\n**Recommendation:** Proceed with a follow-up meeting. High potential, warrants deeper investigation into KPIs and go-to-market strategy.`,
        simulatedFounderInterview: `Simulated Founder Interview Summary: When questioned about scalability, the founder responded with confidence, outlining a phased approach to expansion. They addressed potential challenges with a clear mitigation plan, demonstrating foresight and a strong grasp of operational complexities. The founder's passion and vision were evident throughout the simulated conversation.`
      };
      resolve(analysis);
    }, 3000); // Simulate 3 seconds of AI processing
  });
};
