'use client'
import Link from 'next/link'
import { Mail, Phone, MapPin, Twitter, Linkedin, Github, Youtube } from 'lucide-react'

const LINKS = {
  Products: [
    { label: 'School Management ERP', href: '/products/school-erp' },
    { label: 'Clinic Manager Pro',    href: '/products/clinic-manager' },
    { label: 'Medical Store ERP',     href: '/products/medical-store' },
    { label: 'BharatBooks Accounting',href: '/products/accounting' },
    { label: 'HRMS Pro',              href: '/products/hrms' },
    { label: 'All Products',          href: '/products' },
  ],
  Company: [
    { label: 'About Vexen Labs', href: '/about' },
    { label: 'Blog',             href: '/blog' },
    { label: 'Careers',          href: '/contact' },
    { label: 'Press Kit',        href: '/contact' },
    { label: 'Contact Us',       href: '/contact' },
  ],
  Resources: [
    { label: 'Documentation',      href: '/docs' },
    { label: 'Installation Guide', href: '/docs' },
    { label: 'License Validator',  href: '/validate' },
    { label: 'System Status',      href: '/status' },
    { label: 'Deployment Checklist', href: '/checklist' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Refund Policy',  href: '/refund' },
    { label: 'License Agreement (EULA)', href: '/eula' },
  ],
}

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--border)' }}>
      <div className="container py-20">

        {/* Top row */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-12 mb-16">

          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-violet-600 rounded-xl rotate-6 opacity-60" />
                <div className="relative w-10 h-10 bg-gradient-to-br from-violet-500 to-violet-700 rounded-xl flex items-center justify-center">
                  <span className="font-bold text-white text-sm">VL</span>
                </div>
              </div>
              <span className="font-bold text-white text-xl tracking-tight" style={{ fontFamily: 'var(--font-body)' }}>
                Vexen<span className="text-violet-400">Labs</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-body)' }}>
              Building powerful offline-first desktop software for schools, clinics, and businesses worldwide.
              One-time purchase. Lifetime ownership.
            </p>

            <div className="space-y-2.5 mb-6">
              {[
                { icon: Mail,    text: 'support@vexenlabs.com',  href: 'mailto:support@vexenlabs.com' },
                { icon: Phone,   text: '+1 (555) VEX-LABS',       href: 'tel:+15558395227' },
                { icon: MapPin,  text: 'Worldwide · Remote-first', href: null },
              ].map(({ icon: Icon, text, href }) => (
                <div key={text} className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--violet-l)' }} />
                  {href
                    ? <a href={href} className="text-sm hover:text-white transition-colors" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-body)' }}>{text}</a>
                    : <span className="text-sm" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-body)' }}>{text}</span>}
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-2">
              {[
                { icon: Twitter,  href: 'https://twitter.com' },
                { icon: Linkedin, href: 'https://linkedin.com' },
                { icon: Github,   href: 'https://github.com' },
                { icon: Youtube,  href: 'https://youtube.com' },
              ].map(({ icon: Icon, href }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
                  style={{ border: '1px solid var(--border)', color: 'var(--text-3)' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(124,58,237,0.4)'
                    ;(e.currentTarget as HTMLElement).style.color = '#A78BFA'
                    ;(e.currentTarget as HTMLElement).style.background = 'rgba(124,58,237,0.08)'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--text-3)'
                    ;(e.currentTarget as HTMLElement).style.background = 'transparent'
                  }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
                {group}
              </h4>
              <ul className="space-y-3">
                {items.map(item => (
                  <li key={item.href}>
                    <Link href={item.href}
                      className="text-sm transition-colors hover:text-white"
                      style={{ color: 'var(--text-3)', fontFamily: 'var(--font-body)' }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment trust bar */}
        <div className="flex flex-wrap items-center gap-4 py-6 mb-6" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
          <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>Accepted payments</span>
          <div className="flex flex-wrap gap-2">
            {['Razorpay', 'UPI', 'Visa', 'Mastercard', 'Net Banking', 'PayPal'].map(p => (
              <span key={p} className="badge badge-violet text-[10px]">{p}</span>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-4">
            <span className="text-xs" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-body)' }}>🔒 256-bit SSL</span>
            <span className="text-xs" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-body)' }}>✓ PCI Compliant</span>
            <span className="text-xs" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-body)' }}>🌍 Ships Worldwide</span>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-body)' }}>
            © {new Date().getFullYear()} Vexen Labs. All rights reserved. Registered worldwide.
          </p>
          <p className="text-xs" style={{ color: 'var(--text-3)', fontFamily: 'var(--font-body)' }}>
            Made with ♥ for businesses everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}
