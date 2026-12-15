export default function ProgressBar({ value, max }) {
  return (
    <div className="bar" aria-hidden="true">
      <span style={{ width: Math.min(100, (value / max) * 100) + '%' }} />
    </div>
  )
}
