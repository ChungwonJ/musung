export default function MainPage() {
  return (
    <>
      <section className="hero">
        <div className="heroOverlay" />
        <div className="container heroInner">
          <h1 className="heroTitle">
            첨단 과학기자재 <br /> 제작 및 연구개발
          </h1>
          <p className="heroSub">
            정밀한 기술력과 혁신적인 연구로 과학 발전에 기여하는 <br />
            선도적인 과학기자재 전문 연구시설입니다.
          </p>
          <div className="heroCtas">
            <a href="#products" className="btn btnPrimary">제품 보기</a>
            <a href="#contact" className="btn btnGhost">문의하기</a>
          </div>
        </div>
      </section>

      <section id="products" className="section">
        <div className="container">
          <h2 className="sectionTitle">전문 서비스</h2>
          <p className="sectionDesc">
            다양한 분야의 과학기자재 제작부터 연구개발까지 원스톱 서비스를 제공합니다
          </p>

          <div className="grid3">
            <article className="card">
              <h3 className="cardTitle">정밀 측정기기</h3>
              <p className="cardDesc">
                마이크로미터 단위의 정밀도로 각종 측정기기를 설계하고 제작합니다.
              </p>
            </article>

            <article className="card">
              <h3 className="cardTitle">분석 장비</h3>
              <p className="cardDesc">
                화학, 생물학, 물리학 분야의 고도화된 분석 장비를 개발합니다.
              </p>
            </article>

            <article className="card">
              <h3 className="cardTitle">맞춤형 장비</h3>
              <p className="cardDesc">
                연구과제별 요구사항에 맞춘 맞춤형 과학기자재 설계 및 제작을 지원합니다.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="about" className="section sectionAlt">
        <div className="container facility">
          <div className="facilityText">
            <h2 className="sectionTitle">첨단 연구시설</h2>
            <p className="sectionDescLeft">
              최신 기술과 장비를 갖춘 연구시설에서 지속적인 혁신을 추구합니다.
            </p>
            <ul className="featureList">
              <li><strong>재료 연구소</strong> <span>신소재 개발 및 물성 분석</span></li>
              <li><strong>전자공학 연구실</strong> <span>첨단 센서 및 제어시스템 개발</span></li>
              <li><strong>정밀분석센터</strong> <span>나노 단위 분석 가능</span></li>
            </ul>
          </div>
          <div className="facilityImage" />
        </div>
      </section>

      {/* Stats */}
      <section className="statsBand">
        <div className="container stats">
          <div className="stat"><span className="statNum">15+</span><span className="statLabel">연구개발 경력</span></div>
          <div className="stat"><span className="statNum">200+</span><span className="statLabel">완성된 프로젝트</span></div>
          <div className="stat"><span className="statNum">50+</span><span className="statLabel">특허 및 논문</span></div>
          <div className="stat"><span className="statNum">24/7</span><span className="statLabel">기술지원</span></div>
        </div>
      </section>

      <section id="contact" className="cta">
        <div className="container">
          <h2>과학 연구의 새로운 가능성을 열어보세요</h2>
          <p>전문적인 상담과 맞춤형 솔루션으로 연구를 지원합니다</p>
          <a href="mailto:info@sciencelab.co.kr" className="btn btnLight">지금 문의하기</a>
        </div>
      </section>
    </>
  );
}
