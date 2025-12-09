interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
  retryText: string;
}

export default function ErrorMessage({ message, onRetry, retryText }: ErrorMessageProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
      <p className="text-red-800 mb-4">{message}</p>
      <button
        onClick={onRetry}
        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
      >
        {retryText}
      </button>
    </div>
  );
}

