// src/components/common/Card.jsx
export default function Card({ children, style = {}, className = '', ...props }) {
  return (
    <div
      className={`fade-up ${className}`}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}
