
import React from 'react';
import { EVALUATION_FRAMEWORK } from '../constants';
import type { FrameworkCategory } from '../types';

const FrameworkCard: React.FC<{ category: FrameworkCategory }> = ({ category }) => {
  return (
    <div className={`bg-slate-800 rounded-lg p-4 border-l-4 ${category.color}`}>
      <h3 className="font-bold text-white">{category.title}</h3>
      <p className="text-sm text-brand-muted mb-2">{category.description}</p>
      <div className="flex flex-wrap gap-2 mt-2">
        {category.traits.map(trait => (
          <span key={trait.name} className="bg-slate-700 text-xs text-brand-light px-2 py-1 rounded-full">
            {trait.name}
          </span>
        ))}
      </div>
    </div>
  );
};


export const EvaluationFrameworkDisplay: React.FC = () => {
  return (
    <div className="bg-slate-800 rounded-lg shadow-xl p-6">
      <h2 className="text-xl font-semibold text-brand-secondary mb-4">2. Evaluation Framework</h2>
      <div className="space-y-3">
        {Object.values(EVALUATION_FRAMEWORK).map(category => (
          <FrameworkCard key={category.title} category={category} />
        ))}
      </div>
    </div>
  );
};
