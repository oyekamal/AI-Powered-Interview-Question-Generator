
import type { EvaluationFramework } from './types';

export const EVALUATION_FRAMEWORK: EvaluationFramework = {
  CRITICAL: {
    title: 'Critical (Non-Negotiable)',
    description: 'Core traits that every developer must have.',
    color: 'border-red-500',
    traits: [
      { name: 'Integrity & Honesty', description: 'Is truthful and transparent.' },
      { name: 'Problem-Solving', description: 'Can break down complex problems.' },
      { name: 'Ownership & Accountability', description: 'Takes responsibility for their work.' },
      { name: 'Communication', description: 'Clearly articulates ideas and listens well.' },
      { name: 'Can-Do Attitude', description: 'Is positive and proactive.' }
    ],
  },
  IMPORTANT: {
    title: 'Important (High Priority)',
    description: 'Strong preferences that indicate strong team and growth potential.',
    color: 'border-blue-500',
    traits: [
        { name: 'Critical Thinking', description: 'Analyzes information objectively.' },
        { name: 'Collaboration & Teamwork', description: 'Works effectively with others.' },
        { name: 'Adaptability & Learning Agility', description: 'Quickly learns new skills.' },
    ],
  },
  DESIRABLE: {
    title: 'Desirable (Nice to Have)',
    description: 'Positive traits that make a candidate stand out.',
    color: 'border-green-500',
    traits: [
        { name: 'Creativity & Innovation', description: 'Thinks outside the box.' },
        { name: 'Product Thinking', description: 'Understands business and user needs.' },
        { name: 'Code Quality Mindset', description: 'Values clean, maintainable code.' },
    ],
  },
  RED_FLAGS: {
    title: 'Red Flags (Automatic Disqualifiers)',
    description: 'Warning signs that indicate a poor fit.',
    color: 'border-yellow-500',
    traits: [
        { name: 'Blame-Shifting', description: 'Avoids responsibility for mistakes.' },
        { name: 'Dishonesty', description: 'Makes false or misleading claims.' },
        { name: 'Overconfidence without Depth', description: 'Exaggerates skills without substance.' },
    ],
  }
};
