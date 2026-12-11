import { assetUrl } from "@/lib/asset-url";
import { NEW_BANNERS, type BannerSpec } from "@/components/iapa/banners";
import homeCattle from "@/assets/banners/grazing-cattle.jpg.asset.json";
import pulse2 from "@/assets/pulse-2.pdf.asset.json";
import pulse3 from "@/assets/pulse-3.pdf.asset.json";
import strategicPlan from "@/assets/iapa-strategic-plan-2026-2030.pdf.asset.json";
import first12Plan from "@/assets/iapa-first-12-months-plan.pdf.asset.json";
import orgStructureImg from "@/assets/organizational-structure.png.asset.json";
import opsStructureImg from "@/assets/operational-structure.png.asset.json";
import whoWeAreGroup from "@/assets/banners/who-we-are-group.webp.asset.json";

import wGhana from "@/assets/workshop/ghana.jpg";
import wCameroon from "@/assets/workshop/cameroon.jpg";
import wBurkina from "@/assets/workshop/burkina.jpg";
import wMorocco from "@/assets/workshop/morocco.jpg";
import wMauritania from "@/assets/workshop/mauritania.jpg";
import wJoin from "@/assets/workshop/join.jpg";
import wAboutHandover from "@/assets/workshop/about-handover.jpg";
import wBoardStrategy from "@/assets/workshop/board-strategy.jpg";
import wLeadershipPresentation from "@/assets/workshop/leadership-presentation.jpg";
import wTeamAssociates from "@/assets/workshop/team-associates.jpg";
import wPartners from "@/assets/workshop/partners.jpg";
import wOffices from "@/assets/workshop/offices.jpg";
import wImpactMap from "@/assets/workshop/impact-map.jpg";
import wIapaInNumbers from "@/assets/workshop/iapa-in-numbers.jpg";
import wFarmerVoices from "@/assets/workshop/farmer-voices.jpg";
import wFbs from "@/assets/workshop/fbs.jpg";
import wCbs from "@/assets/workshop/cbs.jpg";
import wPbs from "@/assets/workshop/pbs.jpg";
import wAbs from "@/assets/workshop/abs.jpg";
import wContractFarming from "@/assets/workshop/contract-farming.jpg";
import wFieldPractices from "@/assets/workshop/field-practices.jpg";
import wOnline from "@/assets/workshop/online.jpg";
import wResidential from "@/assets/workshop/residential.jpg";
import wBlended from "@/assets/workshop/blended.jpg";
import wTailoredTraining from "@/assets/workshop/tailored-training.jpg";
import wKnowledgeClassroom from "@/assets/workshop/knowledge-classroom.jpg";
import wNewsletters from "@/assets/workshop/newsletters.jpg";
import wDocumentSigning from "@/assets/workshop/document-signing.jpg";
import wEvents from "@/assets/workshop/events.jpg";
import wSigning from "@/assets/workshop/signing.jpg";
import wCareerGrowth from "@/assets/workshop/career-growth.jpg";
import wScholarshipCertificate from "@/assets/workshop/scholarship-certificate.jpg";
import wKenya from "@/assets/workshop/kenya.jpg";
import wEvaluation from "@/assets/workshop/evaluation.jpg";
import wRobusta from "@/assets/workshop/robusta.jpg";
import wChadSup from "@/assets/workshop/chad-sup.jpg";
import wMali from "@/assets/workshop/mali.jpg";
import wBurkinaSession from "@/assets/workshop/burkina-session.jpg";
import wBurkinaMaize from "@/assets/workshop/burkina-maize.jpg";
import wCiv from "@/assets/workshop/civ.jpg";
import wSpirulina from "@/assets/workshop/spirulina.jpg";
import wPolicyDialogue from "@/assets/workshop/policy-dialogue.jpg";
import wResearchMeeting from "@/assets/workshop/research-meeting.jpg";
import wCaseStudySession from "@/assets/workshop/case-study-session.jpg";
import wMultimediaTraining from "@/assets/workshop/multimedia-training.jpg";
import wWebinarSession from "@/assets/workshop/webinar-session.jpg";
import wPulse2 from "@/assets/workshop/pulse-2.jpg";

export const IMG = {
  hero: wGhana,
  cameroon: wCameroon,
  mauritania: wMauritania,
  morocco: wMorocco,
  burkina: wBurkina,
  ghana: wGhana,
  kenya: wKenya,
  signing: wSigning,
  evaluation: wEvaluation,
  robusta: wRobusta,
  chadSup: wChadSup,
  mali: wMali,
  burkinaSession: wBurkinaSession,
  burkinaMaize: wBurkinaMaize,
  civ: wCiv,
  spirulina: wSpirulina,
  seedling: wImpactMap,
  aboutHandover: wAboutHandover,
  aquacultureProcessing: wAbs,
  blendedWorkshop: wBlended,
  boardStrategy: wBoardStrategy,
  careerGrowth: wCareerGrowth,
  caseStudySession: wCaseStudySession,
  contractFarming: wContractFarming,
  cooperativeCertificates: wCbs,
  documentSigning: wDocumentSigning,
  webinarSession: wWebinarSession,
  farmerVoices: wFarmerVoices,
  farmerBusinessSchool: wFbs,
  fieldPractices: wFieldPractices,
  knowledgeClassroom: wKnowledgeClassroom,
  leadershipPresentation: wLeadershipPresentation,
  multimediaTraining: wMultimediaTraining,
  onlineLearning: wOnline,
  policyDialogue: wPolicyDialogue,
  regionalNetwork: wOffices,
  researchMeeting: wResearchMeeting,
  residentialClassroom: wResidential,
  resultsCertificates: wIapaInNumbers,
  scholarshipCertificate: wScholarshipCertificate,
  tailoredTraining: wTailoredTraining,
  teamAssociates: wTeamAssociates,
  newsletters: wNewsletters,
} as const;

export type ImgKey = keyof typeof IMG;

// Every workshop photograph is pre-framed with face-safe headroom and horizontal balance.
export const PHOTO_POSITION = Object.fromEntries(
  Object.keys(IMG).map((key) => [key, "50% 0%"]),
) as Record<ImgKey, string>;

export const PULSE: Record<string, string> = { "2": assetUrl(pulse2.url), "3": assetUrl(pulse3.url) };
export const PULSE_COVER: Record<string, string> = { "2": wPulse2 };
export const STRUCTURE_CHARTS = {
  organizational: assetUrl(orgStructureImg.url),
  operational: assetUrl(opsStructureImg.url),
};

/** Downloadable key documents, in the same order as PAGES[lang].media.docs. */
export const DOC_FILES: { url: string; name: string }[] = [
  { url: assetUrl(strategicPlan.url), name: "IAPA-Strategic-Plan-2026-2030.pdf" },
  { url: assetUrl(first12Plan.url), name: "IAPA-First-12-Months-Operationalisation-Plan.pdf" },
];

// Keep workshop banner replacements in the media registry instead of editing the generated inventory.
const WORKSHOP_BANNERS: Record<string, string> = {
  about: wAboutHandover,
  abs: wAbs,
  blended: wBlended,
  burkina: wBurkina,
  cameroon: wCameroon,
  "case-studies": wCaseStudySession,
  cbs: wCbs,
  cf: wContractFarming,
  events: wEvents,
  fbs: wFbs,
  gap: wFieldPractices,
  ghana: wGhana,
  "iapa-in-numbers": wIapaInNumbers,
  "iapa-team": wTeamAssociates,
  "impact-map": wImpactMap,
  join: wJoin,
  "key-documents": wDocumentSigning,
  leadership: wResearchMeeting,
  "managing-board": wBoardStrategy,
  mauritania: wMauritania,
  morocco: wMorocco,
  multimedia: wMultimediaTraining,
  newsletters: wNewsletters,
  offices: wOffices,
  online: wOnline,
  partners: wPartners,
  pbs: wPbs,
  podcasts: wFarmerVoices,
  "policy-briefs": wPolicyDialogue,
  "press-releases": wSigning,
  publications: wKnowledgeClassroom,
  "research-papers": wResearchMeeting,
  residential: wResidential,
  scholarships: wScholarshipCertificate,
  stories: wKenya,
  "tailor-made": wTailoredTraining,
  testimonials: wFarmerVoices,
  vacancies: wCareerGrowth,
  webinars: wWebinarSession,
};

/** Reviewed workshop banner photographs with face-safe headroom below the header and no mirroring. */
export const BANNER: Record<string, BannerSpec> = Object.fromEntries(
  Object.keys(NEW_BANNERS).map((key) => [
    key,
    key === "home"
      ? { src: assetUrl(homeCattle.url), pos: "50% 55%" }
      : { src: WORKSHOP_BANNERS[key] ?? wGhana, pos: "50% 0%" },
  ]),
);
// Reviewed banner for the Who we are page, supplied by IAPA.
BANNER["who-we-are"] = { src: assetUrl(whoWeAreGroup.url), pos: "50% 50%" };

export const bannerSpec = (key: string): BannerSpec =>
  BANNER[key] ?? { src: IMG[key as ImgKey] ?? IMG.hero, pos: PHOTO_POSITION[key as ImgKey] ?? "50% 0%" };
export type BannerKey = "home" | "cameroon" | "morocco" | "mauritania" | "ghana" | "burkina" | "join";
export type HeroKey = BannerKey | ImgKey;
