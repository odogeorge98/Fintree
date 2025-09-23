import React, { useState } from 'react';
import '../styles/Dashboard.css';

// icons/images (make sure these exist in src/resources)
import restartIcon from '../resources/reload.png';
import searchIcon from '../resources/search.png';
import shareIcon from '../resources/share.png';
import settingsIcon from '../resources/chatgpt.png';
import chevronDown from '../resources/chevrondown.png';
import userAvatarImg from '../resources/user.png';
import pieIcon from '../resources/pie.png';
import menuIcon from '../resources/menu.png';

// Menu item icons - add these to your resources folder
import networthIcon from '../resources/on-time.png';
import assetsIcon from '../resources/diamond.png';
import debtsIcon from '../resources/infinity.png';
import recapIcon from '../resources/backward.png';
import fastforwardIcon from '../resources/fast-forward.png';
import beneficiaryIcon from '../resources/umbrella.png';

type StatCardProps = { title?: string; value: React.ReactNode; hint?: string; compact?: boolean };
const StatCard: React.FC<StatCardProps> = ({ title, value, hint, compact }) => (
  <div className={`stat-card ${compact ? 'compact' : ''}`}>
    {title && <div className="stat-title">{title}</div>}
    <div className="card-value">{value}</div>
    {hint && <div className="stat-hint">{hint}</div>}
  </div>
);

const Sidebar: React.FC<{
  isCollapsed: boolean;
  toggleSidebar: () => void;
  mobileOpen: boolean;
  closeMobile: () => void;
}> = ({ isCollapsed, toggleSidebar, mobileOpen, closeMobile }) => {
  const menuItems = [
    { icon: networthIcon, label: "Net worth", sublabel: "Dashboard", key: "networth" },
    { icon: assetsIcon, label: "Assets", key: "assets" },
    { icon: debtsIcon, label: "Debts", key: "debts" },
    { icon: recapIcon, label: "Recap", key: "recap" },
    { icon: fastforwardIcon, label: "Fast Forward", key: "fastforward" },
    { icon: beneficiaryIcon, label: "Beneficiary", key: "beneficiary" },
  ];

  return (
    <>
      <aside
        className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
        role="navigation"
        aria-label="Main menu"
      >
        <div className="sidebar-header">
          <button className="menu-toggle" onClick={toggleSidebar} aria-label="Toggle menu">
            <img src={menuIcon} alt="Menu" />
          </button>
          {!isCollapsed && <div className="brand">FINTREE</div>}
          <button className="mobile-close" onClick={closeMobile} aria-label="Close menu">✕</button>
        </div>

        <nav className="side-nav">
          {menuItems.map((item) => (
            <button
              key={item.key}
              className={`nav-item ${item.key === 'networth' ? 'active' : ''}`}
              title={isCollapsed ? item.label : ''}
            >
              <div className="nav-item-content">
                <img src={item.icon} alt={item.label} className="nav-icon" />
                {!isCollapsed && (
                  <span className="nav-text">
                    {item.label}
                    {item.sublabel && <span className="nav-sub">Dashboard</span>}
                  </span>
                )}
              </div>
            </button>
          ))}
        </nav>

        <div style={{ flexGrow: 1 }} />

        {!isCollapsed && (
          <div className="promo">📣 Fintree Rewards<br/>Earn 100 credits for you & your friend!</div>
        )}
      </aside>

      {mobileOpen && <div className="sidebar-backdrop" onClick={closeMobile} aria-hidden="true" />}
    </>
  );
};

const TopBar: React.FC<{ openMobileMenu: () => void }> = ({ openMobileMenu }) => (
  <header className="topbar">
    <div className="topbar-left">
      <button className="topbar-hamburger" onClick={openMobileMenu} aria-label="Open menu">
        <img src={menuIcon} alt="Open menu" />
      </button>
    </div>

    <div className="topbar-right">
      <button className="icon-img-btn" aria-label="Restart"><img src={restartIcon} alt="Restart" /></button>
      <button className="icon-img-btn" aria-label="Search"><img src={searchIcon} alt="Search" /></button>
      <button className="icon-img-btn" aria-label="Share"><img src={shareIcon} alt="Share" /></button>
      <button className="icon-img-btn" aria-label="Settings"><img src={settingsIcon} alt="Settings" /></button>

      <div className="currency-ctrl">
        <span className="currency-text">NGN</span>
        <img src={chevronDown} alt="Change currency" className="chev" />
      </div>

      <div className="user-ctrl">
        <span className="user-name">George</span>
        <img src={chevronDown} alt="User menu" className="chev" />
        <img src={userAvatarImg} alt="User avatar" className="top-avatar" />
      </div>
    </div>
  </header>
);

const ChartSVG: React.FC = () => (
  <svg className="wave-chart" viewBox="0 0 1200 220" preserveAspectRatio="none" role="img" aria-label="Net worth chart">
    <defs>
      <linearGradient id="g1" x1="0" x2="1">
        <stop offset="0%" stopColor="#cfe9f5" stopOpacity="0.9"/>
        <stop offset="100%" stopColor="#f7f0ff" stopOpacity="0.5"/>
      </linearGradient>
      <linearGradient id="g2" x1="0" x2="1">
        <stop offset="0%" stopColor="#e6f7ea" stopOpacity="0.9"/>
        <stop offset="100%" stopColor="#fff9ec" stopOpacity="0.5"/>
      </linearGradient>
    </defs>

    <path d="M0 120 C150 10 300 230 450 120 C600 10 750 230 900 120 C1050 10 1200 130 1200 130 L1200 220 L0 220 Z" fill="url(#g1)" />
    <path d="M0 130 C150 60 300 210 450 140 C600 70 750 210 900 140 C1050 70 1200 170 1200 170 L1200 220 L0 220 Z" fill="url(#g2)" opacity="0.9" />
  </svg>
);

const DashboardPage: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarCollapsed((s) => !s);
  const openMobileMenu = () => setMobileSidebarOpen(true);
  const closeMobileMenu = () => setMobileSidebarOpen(false);

  const palette = ['#6CACE4','#F28B82','#B39DDB','#FFD54F','#4DB6AC','#81C784','#90CAF9','#FFCC80'];

  const buildConic = (slices: number[], colors: string[]) => {
    let acc = 0;
    const parts: string[] = [];
    for (let i = 0; i < slices.length; i++) {
      const start = acc;
      acc += slices[i];
      const color = colors[i % colors.length];
      parts.push(`${color} ${start}% ${acc}%`);
    }
    return `conic-gradient(${parts.join(', ')})`;
  };

  // Example distributions (sum ~100)
  const pieA = [24, 18, 15, 12, 10, 8, 7, 6];
  const pieB = [20, 18, 16, 12, 10, 9, 8, 7];

  return (
    <div className={`dashboard-root ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        toggleSidebar={toggleSidebar}
        mobileOpen={mobileSidebarOpen}
        closeMobile={closeMobileMenu}
      />

      <div className="main-wrap">
        <TopBar openMobileMenu={openMobileMenu} />

        <main className="main-content">
          <div className="content-inner">
            {/* HERO BOX */}
            <section className="hero-outer">
              <div className="hero-box">
                <div className="hero-content-wrapper">
                  <div className="hero-left-col">
                    <h1 className="greeting">Hi, <span className="name">George</span></h1>
                    <p className="lead">Here's where you come to see the overview of your portfolio.</p>

                    <p className="muted">These numbers and charts will come alive when there's enough data. Please add your assets to get started.</p>
                    <p className="muted">You will be notified when the dashboard is ready.</p>

                    <div className="btn-container">
                      <button className="btn-primary">
                        <span className="btn-text">Add Assets</span>
                        <span className="btn-icon">+</span>
                      </button>
                    </div>
                  </div>

                  <div className="hero-right-col">
                    <div className="hero-icon-wrapper">
                      <img src={pieIcon} alt="Summary pie" className="hero-pie" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* STATS GRID */}
            <section className="stats-grid">
              <div className="big-left">
                <div className="card large-card">
                  <div className="card-content-centered">
                    <div className="card-main-stats">
                      <div className="stat-block">
                        <div className="card-title">Net Worth</div>
                        <div className="card-value">₦1.5 Million</div>
                      </div>
                      <div className="stat-block">
                        <div className="card-title">Investible Assets ⓘ</div>
                        <div className="card-value">₦1.2 Million</div>
                      </div>
                    </div>

                    <div className="additional-stats stats-row">
                      <div className="stat mini">NET WORTH<br/><span className="pct">+80%</span></div>
                      <div className="stat mini">INVESTIBLE<br/><span className="pct">+150%</span></div>
                      <div className="stat mini">NET WORTH<br/><span className="pct">+80%</span></div>
                      <div className="stat mini">INVESTIBLE<br/><span className="pct">+150%</span></div>
                      <div className="stat mini">INVESTIBLE<br/><span className="pct">+150%</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="big-right">
                <div className="card small-card assets-card">
                  <div className="card-content-centered">
                    <div className="card-title">Assets</div>
                    <div className="card-value">₦2.5 Million</div>
                    <div className="additional-stats assets-stats">
                      <div className="stat mini">1 DAY<br/><span className="pct">+N38,244(5%)</span></div>
                      <div className="stat mini">1 MONTH<br/><span className="pct">+N300,244(5%)</span></div>
                    </div>
                  </div>
                </div>

                <div className="card small-card debts-card">
                  <div className="card-content-centered">
                    <div className="card-title">Debts</div>
                    <div className="card-value">₦500,000</div>
                    <div className="additional-stats assets-stats">
                      <div className="stat mini">1 DAY<br/><span className="pct">-N0</span></div>
                      <div className="stat mini">1 MONTH<br/><span className="pct">+N24,000(100%)</span></div>
                    </div>
                  </div>
                </div>

                <div className="card small-card compact cash-card">
                  <div className="card-content-centered">
                    <div className="card-title">Cash on hand ⓘ</div>
                    <div className="card-value">₦100,000</div>
                  </div>
                </div>

                <div className="card small-card compact infunded-card">
                  <div className="card-content-centered">
                    <div className="card-title">Infunded ⓘ</div>
                    <div className="card-value">₦120,000</div>
                  </div>
                </div>
              </div>
            </section>

            {/* CHART */}
            <section className="chart-card">
              <div className="card full">
                <div className="card-title">NET WORTH</div>
                <div className="chart-visuals">
                  <div className="chart-left">
                    <ChartSVG />
                  </div>
                </div>
              </div>
            </section>

            {/* ALLOCATIONS (pies) */}
            <section className="allocations-row" aria-label="Allocations">
              <div className="card full">
                <div className="card-title">ALLOCATIONS</div>

                <div className="allocations-inner" role="list">
                  <div className="alloc-block" role="listitem">
                    <div className="pie-container">
                      <div
                        className="pie"
                        style={{ background: buildConic(pieA, palette) }}
                        aria-label="Allocations pie 1"
                        role="img"
                      >
                        <div className="pie-center">
                          <div className="pie-value">Assets</div>
                          <div className="pie-sub">₦2.5M</div>
                        </div>
                      </div>

                      <div className="pie-legend modern">
                        {pieA.map((_, i) => (
                          <div key={i} className="legend-item modern">
                            <span className="legend-dot" style={{ background: palette[i % palette.length] }} />
                            <span className="legend-text">Category {i + 1}</span>
                            <span className="legend-percent">{pieA[i]}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="alloc-block" role="listitem">
                    <div className="pie-container">
                      <div
                        className="pie"
                        style={{ background: buildConic(pieB, [...palette].reverse()) }}
                        aria-label="Allocations pie 2"
                        role="img"
                      >
                        <div className="pie-center">
                          <div className="pie-value">Allocation</div>
                          <div className="pie-sub">Breakdown</div>
                        </div>
                      </div>

                      <div className="pie-legend modern">
                        {pieB.map((_, i) => (
                          <div key={i} className="legend-item modern">
                            <span className="legend-dot" style={{ background: palette[(i + 2) % palette.length] }} />
                            <span className="legend-text">Category {i + 1}</span>
                            <span className="legend-percent">{pieB[i]}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;