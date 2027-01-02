import faq from '@/mock/faq.json';
import practiceAreas from '@/mock/practice-areas.json';
import site from '@/mock/site.json';
import steps from '@/mock/steps.json';
import { FaqItem, PracticeArea, Site, Step } from '@/types/content';

export const getSite = (): Site => site;

export const getSteps = (): Step[] => steps;

export const getPracticeAreas = (): PracticeArea[] => practiceAreas;

export const getFaq = (): FaqItem[] => faq;
