import Hero from '../components/Hero';
import Cards from '../components/Cards';

export default function HomePage() {
  const handleExplore = () => {
    const el = document.getElementById('cards');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="home-page">
      <Hero onExplore={handleExplore} />
      <Cards />
    </div>
  );
}
