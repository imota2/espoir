import { X } from 'lucide-react';
import { useFeedback } from '../state/FeedbackContext';
import { useI18n } from '../i18n';

export default function Toasts() {
  const { toasts, dismiss } = useFeedback();
  const { t } = useI18n();

  return (
    <div className="toast-stack" role="status" aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast${toast.tone === 'error' ? ' toast--error' : ''}`}>
          <span>{toast.message}</span>
          <button type="button" onClick={() => dismiss(toast.id)} aria-label={t.common.close}>
            <X size={14} aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
