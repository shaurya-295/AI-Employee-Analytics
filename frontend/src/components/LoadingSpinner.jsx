const LoadingSpinner = ({ size = 'md', text = '' }) => {
  const sizeClasses = {
    sm: 'h-5 w-5 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-3',
    xl: 'h-16 w-16 border-4',
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className={`${sizeClasses[size]} rounded-full animate-spin`}
        style={{
          borderColor: 'rgba(98,112,241,0.2)',
          borderTopColor: '#6270f1',
        }}
      />
      {text && <p className="text-sm text-surface-muted animate-pulse">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;
