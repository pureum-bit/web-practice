const Menu = () => {
  // 메뉴 정보를 보여주는 컴포넌트 함수 시작
  // 각 메뉴 아이템의 정보를 담고 있는 데이터 배열 (로컬 이미지 경로로 업데이트)
  const menuItems = [
    // 메뉴 데이터 배열 시작
    {
      // 첫 번째 메뉴: 모던 에스프레소
      id: 1, // 고유 식별자
      name: 'Modern Espresso', // 메뉴 이름
      description:
        '견과류의 고소함과 다크 초콜릿의 묵직한 바디감이 느껴지는 본연의 맛', // 메뉴 설명
      price: '5,500원', // 판매 가격
      img: '/images/espresso.png', // 생성하여 저장한 로컬 이미지 경로 사용
    },
    {
      // 두 번째 메뉴: 벨벳 라떼
      id: 2, // 고유 식별자
      name: 'Velvet Latte', // 메뉴 이름
      description:
        '실크처럼 부드러운 우유 거품과 진한 원두의 풍미가 조화로운 시그니처 라떼', // 메뉴 설명
      price: '6,000원', // 판매 가격
      img: '/images/latte.png', // 생성하여 저장한 로컬 이미지 경로 사용
    },
    {
      // 세 번째 메뉴: 코퍼 브루
      id: 3, // 고유 식별자
      name: 'Copper Brew', // 메뉴 이름
      description:
        '12시간 동안 한 방울씩 정성을 다해 추출한 깔끔하고 깊은 맛의 콜드브루', // 메뉴 설명
      price: '6,500원', // 판매 가격
      img: '/images/cold_brew.png', // 생성하여 저장한 로컬 이미지 경로 사용
    },
    {
      // 네 번째 메뉴: 에메랄드 말차
      id: 4, // 고유 식별자
      name: 'Emerald Matcha', // 메뉴 이름
      description:
        '최상급 유기농 말차를 사용하여 깊고 진한 풍미가 일품인 프리미엄 음료', // 메뉴 설명
      price: '6,500원', // 판매 가격
      img: '/images/matcha.png', // 생성하여 저장한 로컬 이미지 경로 사용
    },
    {
      // 다섯 번째 메뉴: 버터 크로와상
      id: 5, // 고유 식별자
      name: 'Butter Croissant', // 메뉴 이름
      description:
        '매일 아침 프랑스산 고메 버터로 구워낸 결이 살아있는 바삭한 크로와상', // 메뉴 설명
      price: '4,800원', // 판매 가격
      img: '/images/croissant.png', // 생성하여 저장한 로컬 이미지 경로 사용
    },
    {
      // 여섯 번째 메뉴: 시그니처 가또
      id: 6, // 고유 식별자
      name: 'Signature Gateau', // 메뉴 이름
      description:
        '벨기에산 초콜릿을 아낌없이 넣어 입안 가득 퍼지는 달콤한 행복', // 메뉴 설명
      price: '7,500원', // 판매 가격
      img: '/images/cake.png', // 생성하여 저장한 로컬 이미지 경로 사용
    },
  ]; // 데이터 배열 정의 완료

  return (
    <div>
      <h1>당신의 선택은?</h1>
      <p>당신을 위해 엄선된 메뉴입니다.</p>
      <div className='menu-grid'>
        {' '}
        {/* CSS에서 정의한 그리드 레이아웃 클래스 */}
        {menuItems.map(
          (
            item, // 데이터 배열을 순회하며 카드 생성
          ) => (
            <div key={item.id} className='menu-card'>
              {' '}
              {/* 각 메뉴 카드 컴포넌트 */}
              {/* 메뉴 이미지 영역 */}
              <img src={item.img} alt={item.name} /> {/* 카드 상단 이미지 */}
              {/* 메뉴 정보 영역 */}
              <h3>{item.name}</h3> {/* 메뉴 명칭 (세리프체) */}
              <p
                style={{
                  fontSize: '0.95rem',
                  color: 'var(--text-muted)',
                  marginBottom: '1.5rem',
                  lineHeight: '1.5',
                }}
              >
                {' '}
                {/* 메뉴 상세 설명 */}
                {item.description} {/* 데이터 기반 설명 출력 */}
              </p>
              {/* 가격 정보 영역 */}
              <div className='price'>{item.price}</div>{' '}
              {/* 가격 출력 (코퍼 색상 강조) */}
            </div>
          ),
        )}
      </div>
    </div>
  );
};

export default Menu;
