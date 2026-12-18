import React from 'react';
import { Building2, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react';
import '@/styles/auth-forms.css';

export type AuthFieldIcon = 'mail' | 'lock' | 'user' | 'building';

const LEADING_ICONS: Record<AuthFieldIcon, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  mail: Mail,
  lock: LockKeyhole,
  user: UserRound,
  building: Building2,
};

export interface AuthFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  id: string;
  label: string;
  leadingIcon: AuthFieldIcon;
  error?: string;
  hint?: string;
  /** True only after blur or submit validation passes — never set prematurely per keystroke. */
  valid?: boolean;
  /** Incremented/toggled on failed submit to run one restrained horizontal nudge. */
  shake?: boolean;
  /** Renders accessible 44x44px password reveal button when true. */
  isPassword?: boolean;
  showPassword?: boolean;
  onTogglePassword?: () => void;
}

export const AuthField: React.FC<AuthFieldProps> = ({
  id,
  label,
  leadingIcon,
  error,
  hint,
  valid = false,
  shake = false,
  isPassword = false,
  showPassword = false,
  onTogglePassword,
  type = 'text',
  className,
  ...inputProps
}) => {
  const LeadingIcon = LEADING_ICONS[leadingIcon];
  const hasFeedback = Boolean(error || hint);
  const describedBy = error
    ? `${id}-error`
    : hint
      ? `${id}-hint`
      : undefined;

  const showValidMark = !error && valid;
  const showErrorMark = Boolean(error);

  return (
    <div
      className={`si-auth-field ${className ?? ''}`}
      data-valid={showValidMark ? 'true' : undefined}
      data-shake={shake ? 'true' : undefined}
    >
      <label htmlFor={id} className="si-auth-label">
        {label}
      </label>

      <div className="si-auth-control">
        <LeadingIcon
          className="si-auth-leading-icon h-[18px] w-[18px]"
          strokeWidth={1.9}
          aria-hidden="true"
        />

        <input
          id={id}
          name={inputProps.name ?? id}
          type={isPassword ? (showPassword ? 'text' : 'password') : type}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className="si-auth-input"
          {...inputProps}
        />

        <div
          className={`si-auth-trailing ${isPassword ? '' : 'si-auth-trailing--plain'}`}
        >
          {showErrorMark ? (
            <img
              src="/assets/auth/field-error-mark.svg"
              alt=""
              aria-hidden="true"
              width={24}
              height={24}
              className="si-auth-state-icon"
            />
          ) : showValidMark ? (
            <img
              src="/assets/auth/field-valid-check.svg"
              alt=""
              aria-hidden="true"
              width={24}
              height={24}
              className="si-auth-state-icon"
            />
          ) : (
            <img
              src="/assets/auth/infinity-focus-mark.svg"
              alt=""
              aria-hidden="true"
              width={32}
              height={18}
              className="si-auth-focus-mark"
            />
          )}

          {isPassword && onTogglePassword && (
            <button
              type="button"
              onClick={onTogglePassword}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className="si-auth-eye-btn cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-[19px] w-[19px]" aria-hidden="true" />
              ) : (
                <Eye className="h-[19px] w-[19px]" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      {hasFeedback && (
        <div className="si-auth-feedback">
          {error ? (
            <p id={`${id}-error`} role="alert" className="si-auth-error">
              {error}
            </p>
          ) : (
            <p id={`${id}-hint`} className="si-auth-hint">
              {hint}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
