import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          <h1 className="header-title">
            <span className="header-icon">🖼️</span>
            图片格式转换工具
          </h1>
          <p className="header-subtitle">
            轻量级、易用的在线图片格式转换，支持多种主流格式
          </p>
        </div>
      </div>
    </header>
  )
}

export default Header
