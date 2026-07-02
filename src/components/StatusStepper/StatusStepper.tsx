import type { StatusStep } from '../../types/order';
import { CheckIcon } from '../Icons/Icons';
import styles from './StatusStepper.module.scss';

interface StatusStepperProps {
  steps: StatusStep[];
}

export function StatusStepper({ steps }: StatusStepperProps) {
  return (
    <ul className={styles.stepper}>
      {steps.map((step, index) => (
        <li key={step.status} className={styles.step}>
          <div className={styles.column}>
            <span className={`${styles.marker} ${step.active ? styles.markerActive : ''}`}>
              {step.active && <CheckIcon size={12} />}
            </span>
            {index < steps.length - 1 && (
              <span className={`${styles.line} ${step.active ? styles.lineActive : ''}`} />
            )}
          </div>
          <span className={`${styles.label} ${step.active ? styles.labelActive : ''}`}>
            {step.status}
          </span>
        </li>
      ))}
    </ul>
  );
}
