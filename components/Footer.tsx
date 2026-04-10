// ── THEME: edit color tokens in globals.css ──
// Footer.tsx — Minimal footer with copyright and top link.
// Safe to edit: name and year here.

export default function Footer() {
  return (
    <footer
      className="py-8 px-4 border-t text-center"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface)',
      }}
    >
      <p className="text-xs font-sans" style={{ color: 'var(--text-secondary)' }}>
        {/* ── TODO: replace ── Update name as needed */}
        © {new Date().getFullYear()} Lorraine B. Quezada.
        {' '}Built with Next.js &amp; Tailwind CSS.
        {' '}
        <a
          href="#hero"
          className="underline underline-offset-2 transition-opacity hover:opacity-100"
          style={{ color: 'var(--accent)', opacity: 0.7 }}
        >
          Back to top ↑
        </a>
      </p>
    </footer>
  )
}
