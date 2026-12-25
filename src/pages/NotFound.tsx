import { Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import business from '../data/business';

export default function NotFound() {
  usePageTitle(
    'Sidan hittades inte | WSH Bygg',
    'Sidan du sökte kunde tyvärr inte hittas. Gå tillbaka till startsidan eller utforska WSH Byggs byggtjänster i Alfta och Hälsingland.',
    { noIndex: true }
  );

  return (
    <main
      style={{
        minHeight: '75vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-dark)',
        color: '#ffffff',
        fontFamily: 'var(--font-family)',
        padding: '140px 24px 80px',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '560px' }}>
        <p
          style={{
            color: 'var(--color-primary)',
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            fontSize: '0.85rem',
            margin: '0 0 12px 0',
          }}
        >
          404 – Sidan hittades inte
        </p>
        <h1
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3rem)',
            fontWeight: 800,
            margin: '0 0 16px 0',
            lineHeight: 1.15,
          }}
        >
          Vi hittade tyvärr inte sidan
        </h1>
        <p
          style={{
            color: 'rgba(255,255,255,0.78)',
            fontSize: '1.02rem',
            lineHeight: 1.65,
            margin: '0 0 32px 0',
          }}
        >
          Länken kan ha ändrats eller tagits bort. Gå tillbaka till startsidan eller se alla våra byggtjänster i Alfta, Edsbyn och Bollnäs.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--color-primary)',
              color: '#ffffff',
              fontWeight: 700,
              padding: '13px 26px',
              borderRadius: 'var(--border-radius-pill)',
              textDecoration: 'none',
            }}
          >
            <ArrowLeft size={16} /> Till startsidan
          </Link>
          <Link
            to="/tjanster"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255,255,255,0.1)',
              color: '#ffffff',
              fontWeight: 600,
              padding: '13px 26px',
              borderRadius: 'var(--border-radius-pill)',
              textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            Se våra tjänster
          </Link>
          <a
            href={`tel:${business.phoneTel}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'rgba(255,255,255,0.9)',
              fontWeight: 600,
              padding: '13px 18px',
              textDecoration: 'none',
            }}
          >
            <Phone size={15} color="var(--color-primary)" /> {business.phone}
          </a>
        </div>
      </div>
    </main>
  );
}
