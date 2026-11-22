import { CAREERS } from '@/constants/careers';
import { CareerId } from '@/types/study';

interface CareerSelectorProps {
  value: CareerId;
  onChange: (career: CareerId) => void;
  className?: string;
}

const CareerSelector = ({ value, onChange, className = '' }: CareerSelectorProps) => (
  <div className={`career-selector ${className}`} role="group" aria-label="Carreira-alvo">
    <span className="career-selector-label">TRILHA</span>
    <div className="career-selector-pills">
      {CAREERS.map((career) => (
        <button
          key={career.id}
          type="button"
          className={`tab-btn ${value === career.id ? 'active' : ''}`}
          aria-pressed={value === career.id}
          title={career.subtitle}
          onClick={() => onChange(career.id)}
        >
          {career.shortLabel}
        </button>
      ))}
    </div>
  </div>
);

export default CareerSelector;
