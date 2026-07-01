/**
 * Alert Component
 * Reusable inline alert for displaying form-level and backend errors.
 * Uses role="alert" for accessibility.
 */

interface AlertProps {
  type: 'error' | 'success';
  message: string;
}

const Alert = ({ type, message }: AlertProps) => {
  const styles = {
    error: 'bg-red-50 border border-red-200 text-red-700',
    success: 'bg-green-50 border border-green-200 text-green-700',
  };

  return (
    <div role="alert" className={`${styles[type]} px-4 py-3 rounded-lg text-sm`}>
      {message}
    </div>
  );
};

export default Alert;
