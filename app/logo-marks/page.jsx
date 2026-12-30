export const metadata = {
  title: 'LOGOS - Hafsa Arsalan',
  description: 'A curated collection of custom logo marks, badges, icons, and brand marks created by Hafsa Arsalan.',
};

const logos = [
  { src: '/images/logos/jammed.png', alt: 'Jammed', background: '#fff' },
  { src: '/images/logos/bad-bun.png', alt: 'Bad Bun', background: '#fff' },
  { src: '/images/logos/lama-mama.png', alt: 'Lama Mama' },
  { src: '/images/logos/sidz.png', alt: 'Sidz Woven Stories' },
  { src: '/images/logos/greeny.jpeg', alt: 'Greeny Corporation' },
  { src: '/images/logos/yumms.png', alt: 'Yumm’s Cookies' },
  { src: '/images/logos/gooso.png', alt: 'The Gooso Club' },
  { src: '/images/logos/relief.png', alt: 'Relief Moving Company' },
  { src: '/images/logos/time-to-create.png', alt: 'Time to Create' },
  { src: '/images/logos/smiling-box.png', alt: 'Smiling delivery box with an arrow' },
  { src: '/images/logos/cheetah-stamp.png', alt: 'Cheetah stamp with a flower' },
  { src: '/images/logos/floral-cat.png', alt: 'Sitting cat with floral details' },
  { src: '/images/logos/cat-stamp.png', alt: 'Geometric cat stamp' },
  { src: '/images/logos/paired-cats.png', alt: 'Two cats with floral silhouettes' },
  { src: '/images/logos/ornate-cheetah.png', alt: 'Cheetah stamp with a floral border' },
  { src: '/images/logos/sushi.png', alt: 'Sushi and crossed chopsticks' },
  { src: '/images/logos/g2.png', alt: 'G2 Planet Friendly Construction' },
  { src: '/images/logos/cats-and-flower.png', alt: 'Two cats framing a flower' },
  { src: '/images/logos/hk.png', alt: 'HK monogram' },
  { src: '/images/logos/hafsa-khan.png', alt: 'Hafsa Khan Brand Designer' },
];

export default function LogoMarksPage() {
  return (
    <div className="page-container-responsive" style={{ maxWidth: '1400px' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(44px, 7vw, 92px)',
          fontWeight: 900,
          letterSpacing: '-0.02em',
          marginBottom: '16px',
        }}>
          LOGO MARKS
        </h1>
        <p style={{
          fontSize: '18px',
          color: '#888888',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          fontFamily: 'var(--font-mono)',
        }}>
          A Collection of Custom Brand Marks &amp; Symbols
        </p>
      </div>

      <div className="logos-grid">
        {logos.map(({ src, alt, background }) => (
          <div key={src} className="logo-item" style={{ background }}>
            <img
              src={src}
              alt={alt}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
