import SectionBackground from './components/SectionBackground/SectionBackground';
import Hero from './components/Hero/Hero';

function App() {
  return (
    <div>
      <SectionBackground variant="top">
       <Hero />
      </SectionBackground>

      {/* Блок із фактами */}
{/* {`${process.env.PUBLIC_URL}/gooseImg.png`} */}
    </div>
  );
}

export default App;