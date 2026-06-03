function Loader({ size = 'md', className = '' }) {
  const sizeClass = {
    sm: 'loading-sm',
    md: 'loading-md',
    lg: 'loading-lg',
  }[size]

  return (
    <span
      className={`loading loading-spinner text-primary ${sizeClass} ${className}`.trim()}
      role="status"
      aria-label="Loading"
    />
  )
}

export default Loader
