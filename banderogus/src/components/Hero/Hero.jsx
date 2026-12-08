import './Hero.css';
import Button from '../Button/Button';
import gooseImg from '../../assets/gooseImg.png';
function Hero() {
  return (
       <div className="hero">
        <div className="hero__card">
          <p className="hero__greeting">Доброго вечора, ми з України</p>
          <h1 className="hero__title">Бандерогусь</h1>
          <p className="hero__text">
            Спеціальний бойовий гусак із біолабораторії України. Пишаюся своїми
            подвигами, борону Батьківщину та підтримую позитивний дух народу.
            Слава Україні!
          </p>
           <Button href="#signup">Запустити гуся</Button>
        </div>

        <img className="hero__img" src={gooseImg} alt="Бандерогусь" />
      </div>
  );
}

export default Hero;