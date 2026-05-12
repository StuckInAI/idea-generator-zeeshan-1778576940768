import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      gap: '1.5rem',
      textAlign: 'center',
      padding: '2rem',
    }}>
      <h1 style={{ fontSize: '5rem', fontWeight: 800, color: 'var(--color-gray-200)', lineHeight: 1 }}>404</h1>
      <h2 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 700 }}>Page Not Found</h2>
      <p style={{ color: 'var(--color-gray-500)', maxWidth: '400px' }}>
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link to="/">
        <Button>Go Home</Button>
      </Link>
    </div>
  );
}
