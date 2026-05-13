import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className='home-page'>
      <section className='hero'>
        <h1>The Art of Espresso</h1>
        <p>
          바쁜 도심 속, 당신만을 위한 완벽한 휴식처를 제공합니다.
          <br />
          깊은 다크 초콜릿의 풍미와 정통 에스프레소 정수를 만나보세요.
        </p>
        <div className='animat-up'>
          <Link to='/menu' className='btn'>
            Explorer Our Menu
          </Link>
        </div>
      </section>
      <section className='container'></section>
    </div>
  );
};

export default Home;
