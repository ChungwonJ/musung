export default function Header() {
  return (
    <header className="header">
      <div className="container headerInner">
        <div className="logo">logo</div>
        <nav className="nav">
          <a href="#about">회사소개</a>
          <a href="#products">제품</a>
          <a href="#rd">연구개발</a>
          <a href="#contact">문의</a>
        </nav>
      </div>
    </header>
  );
}
