export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerGrid">
        <div>
          <div className="footerLogo">logo</div>
          <p className="footerSmall">
            첨단 과학기자재 제작과 연구개발을 통해 과학기술 발전에 기여하는 전문 기업입니다.
          </p>
        </div>
        <div>
          <h4>서비스</h4>
          <ul className="linkList">
            <li><a href="#products">정밀 측정기기</a></li>
            <li><a href="#products">분석 장비</a></li>
            <li><a href="#products">맞춤형 장비</a></li>
            <li><a href="#rd">연구개발</a></li>
          </ul>
        </div>
        <div>
          <h4>회사정보</h4>
          <ul className="linkList">
            <li><a href="#about">회사소개</a></li>
            <li><a href="#about">연구시설</a></li>
            <li><a href="#products">채용정보</a></li>
            <li><a href="#about">파트너</a></li>
          </ul>
        </div>
        <div>
          <h4>연락처</h4>
          <ul className="linkList">
            <li>☎ 연락처</li>
            <li>✉ 이메일</li>
            <li>📍 주소</li>
          </ul>
        </div>
      </div>
      <div className="copy">© 2025 무성. All rights reserved.</div>
    </footer>
  );
}
