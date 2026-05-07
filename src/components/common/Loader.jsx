// src/components/common/Loader.jsx
export function CardSkeleton({ height = 140 }) {
  return (
    <div
      className="skeleton"
      style={{ height, borderRadius: 'var(--radius-lg)' }}
    />
  )
}

export function MetricSkeleton() {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
      display: 'flex', flexDirection: 'column', gap: 12,
    }}>
      <div className="skeleton" style={{ height: 16, width: '50%' }} />
      <div className="skeleton" style={{ height: 36, width: '70%' }} />
      <div className="skeleton" style={{ height: 14, width: '40%' }} />
    </div>
  )
}

export function Spinner() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '48px',
    }}>
      <div style={{
        width: 36, height: 36,
        border: '3px solid var(--border)',
        borderTopColor: 'var(--accent)',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div style={{
      background: 'var(--negative-bg)',
      border: '1px solid var(--negative)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
      textAlign: 'center',
    }}>
      <p style={{ color: 'var(--negative)', marginBottom: 12, fontWeight: 500 }}>
        ⚠ {message || 'Something went wrong'}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            background: 'var(--negative)',
            color: '#fff',
            padding: '8px 20px',
            borderRadius: 'var(--radius-sm)',
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          Retry
        </button>
      )}
    </div>
  )
}
