(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))t(e);new MutationObserver(e=>{for(const i of e)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&t(d)}).observe(document,{childList:!0,subtree:!0});function a(e){const i={};return e.integrity&&(i.integrity=e.integrity),e.referrerPolicy&&(i.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?i.credentials="include":e.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function t(e){if(e.ep)return;e.ep=!0;const i=a(e);fetch(e.href,i)}})();document.querySelector("#app").innerHTML=`
  <nav>
    <div class="container nav-container">
      <a href="#" class="logo">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1 .4-1 1v10H2"/>
          <circle cx="16.5" cy="17.5" r="2.5"/>
          <circle cx="7.5" cy="17.5" r="2.5"/>
          <path d="M4 14.5v-2c0-.6.4-1 1-1h10"/>
          <path d="M12 11h4"/>
        </svg>
        SmartEV<span>.</span>
      </a>
      <div class="nav-links">
        <a href="#overview">Overview</a>
        <a href="#features">Features</a>
        <a href="#ai-integration">AI Brain</a>
        <a href="#routing">Live Routing</a>
      </div>
    </div>
  </nav>

  <main>
    <div class="bg-grid"></div>

    <!-- Hero Section -->
    <section id="hero" class="hero">
      <div class="hero-graphic"></div>
      <div class="container relative z-10">
        <div class="hero-content animate-fade-up">
          <div class="hero-badge">
            <div class="pulse"></div>
            System Online & Monitoring Active
          </div>
          <h1>
            Smart Fleet, <br/>
            <span class="text-gradient">Maximum Precision.</span>
          </h1>
          <p>
            ระบบจัดการเส้นทางรถไฟฟ้าอัจฉริยะ Ecosystem รถบัสอนาคตที่ผสานพลังงานไฟฟ้า (EV), เซนเซอร์ (IoT), และสมองกล (AI) ไว้ด้วยกัน เพื่อระยะทางเดินรถที่ไกลที่สุด ปลอดภัยสูงสุด และประหยัดพลังงานที่สุด
          </p>
          <div class="hero-actions">
            <a href="#ai-integration" class="btn btn-primary">Discover AI Brain</a>
            <a href="#routing" class="btn btn-secondary">View Live Mapping</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Overview/Features Section -->
    <section id="features" class="container">
      <div class="section-header animate-fade-up delay-100">
        <h2 class="text-accent">The Tri-Core Synergy</h2>
        <p>ขับเคลื่อนด้วย 3 เทคโนโลยีหลักเพื่อให้เป็นระบบรถโดยสารสาธารณะอัจฉริยะที่สมบูรณ์แบบที่สุด</p>
      </div>

      <div class="features-grid">
        <div class="glass-card feature-card animate-fade-up delay-200">
          <div class="feature-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1 .4-1 1v10H2"/>
              <circle cx="16.5" cy="17.5" r="2.5"/>
              <circle cx="7.5" cy="17.5" r="2.5"/>
              <path d="M4 14.5v-2c0-.6.4-1 1-1h10"/>
              <path d="M12 11h4"/>
              <path d="M10 2v3"/>
              <path d="M14 2v3"/>
            </svg>
          </div>
          <h3>Electric Vehicle (EV)</h3>
          <p>ขับเคลื่อนด้วยพลังงานไฟฟ้า 100% ไร้มลพิษ ช่วยรักษาสิ่งแวดล้อม พร้อมระบบแบตเตอรี่ที่มีเสถียรภาพ</p>
        </div>

        <div class="glass-card feature-card animate-fade-up delay-300">
          <div class="feature-icon" style="color: var(--neon-green)">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M12 8v4"/>
              <path d="M12 16h.01"/>
            </svg>
          </div>
          <h3>IoT Sensors</h3>
          <p>เซนเซอร์ตรวจจับจำนวนผู้โดยสารบนรถ (Passenger Count) และตำแหน่ง GPS แบบเรียลไทม์ ส่งข้อมูลเข้าระบบศูนย์กลางอย่างต่อเนื่อง</p>
        </div>

        <div class="glass-card feature-card animate-fade-up delay-400">
          <div class="feature-icon" style="color: var(--ai-purple)">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
              <rect x="9" y="9" width="6" height="6"/>
              <line x1="9" y1="1" x2="9" y2="4"/>
              <line x1="15" y1="1" x2="15" y2="4"/>
              <line x1="9" y1="20" x2="9" y2="23"/>
              <line x1="15" y1="20" x2="15" y2="23"/>
              <line x1="20" y1="9" x2="23" y2="9"/>
              <line x1="20" y1="14" x2="23" y2="14"/>
              <line x1="1" y1="9" x2="4" y2="9"/>
              <line x1="1" y1="14" x2="4" y2="14"/>
            </svg>
          </div>
          <h3>Artificial Intelligence (AI)</h3>
          <p>สมองกลรับหน้าที่ประมวลผลข้อมูลจาก IoT เพื่อวิเคราะห์ ควบคุมเส้นทาง และสร้างสมดุลให้กับเครือข่ายทั้งหมด</p>
        </div>
      </div>
    </section>

    <!-- AI Integration Section -->
    <section id="ai-integration" class="ai-section">
      <div class="ai-glow-bg"></div>
      <div class="container ai-content">
        <div class="ai-text animate-fade-up">
          <h2>AI Brain Integration</h2>
          <p>อัลกอริทึมอัจฉริยะที่เรียนรู้ตลอดเวลาเพื่อวิเคราะห์และตัดสินใจแทนมนุษย์แบบ Real-time</p>
          
          <ul class="ai-features-list">
            <li class="animate-fade-up delay-100">
              <div class="ai-bullet">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
              </div>
              <div>
                <h4>Maximized Range Routing</h4>
                <p>คำนวณเส้นทางที่ใช้พลังงานน้อยที่สุดตามสภาพจราจรและรถติด เพื่อให้รถ EV วิ่งได้ไกลที่สุดต่อการชาร์จ</p>
              </div>
            </li>
            <li class="animate-fade-up delay-200">
              <div class="ai-bullet">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <div>
                <h4>Predictive Safety</h4>
                <p>วิเคราะห์จุดเสี่ยงอุบัติเหตุจากฐานข้อมูล และแจ้งเตือนพนักงานขับรถล่วงหน้า เพิ่มความปลอดภัยสูงสุด</p>
              </div>
            </li>
            <li class="animate-fade-up delay-300">
              <div class="ai-bullet">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              </div>
              <div>
                <h4>Cost Optimization</h4>
                <p>จัดสรรรอบลดหรือเพิ่มรถบัสตามจำนวนคน (IoT Data) อัตโนมัติ เพื่อลดต้นทุนพลังงานที่สูญเปล่า</p>
              </div>
            </li>
          </ul>
        </div>
        
        <div class="ai-graphic animate-fade-up delay-200">
          <div class="code-simulation">
            > initializing neural engine...<br>
            > fetching IoT passenger data [OK]<br>
            > cal. energy constraints [OK]<br>
            > optimizing active route...<br>
            <span style="color: var(--neon-green)">> AI Decision: Reroute to Path B</span>
          </div>
          <div class="ai-node-network">
            <div class="node-central"></div>
            <div class="node-orbit orbit-1">
              <div class="satellite s1"></div>
            </div>
            <div class="node-orbit orbit-2">
              <div class="satellite s2"></div>
              <div class="satellite s3"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Live Routing Section -->
    <section id="routing" class="routing-section container">
      <div class="section-header animate-fade-up">
        <h2>Live Tracking & Telemetry</h2>
        <p>ตรวจสอบตำแหน่งและสถานะของรถบัสแบบเรียลไทม์ พร้อมข้อมูลวิเคราะห์เจาะลึกส่งตรงจากเซนเซอร์บนตัวรถ</p>
      </div>

      <div class="dashboard-mockup animate-fade-up delay-200">
        <div class="dashboard-header">
          <div class="dashboard-dots">
            <div class="dot"></div>
            <div class="dot"></div>
            <div class="dot"></div>
          </div>
          <div class="dashboard-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            Encrypted Telemetry Connection
          </div>
        </div>
        <div class="dashboard-body">
          <div class="map-view">
            <div class="route-line">
              <div class="station-marker station-1"></div>
              <div class="station-marker station-2"></div>
              <div class="station-marker station-3"></div>
              
              <div class="route-progress">
                <div class="bus-marker"></div>
              </div>
            </div>
          </div>
          <div class="data-panel">
            <div class="data-card">
              <div class="data-label">Active Vehicle</div>
              <div class="data-value text-blue">EV-Bus-04B</div>
            </div>
            <div class="data-card">
              <div class="data-label">Passenger Count</div>
              <div class="data-value">42 <span class="data-unit">/ 50</span></div>
            </div>
            <div class="data-card">
              <div class="data-label">Battery Level</div>
              <div class="data-value text-green">87<span class="data-unit">%</span></div>
            </div>
            <div class="data-card">
              <div class="data-label">Current Range Est.</div>
              <div class="data-value">124 <span class="data-unit">km</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

  </main>

  <footer>
    <div class="container">
      <div class="footer-logo">SmartEV<span>.</span></div>
      <p class="footer-text">นวัตกรรมระดับแนวหน้าสำหรับการเชื่อมต่อรถไฟฟ้าพลังงานสะอาด เข้ากับเครือข่ายเซนเซอร์ IoT และการประมวลผลขั้นสูงด้วย AI</p>
      
      <div class="footer-links">
        <a href="#overview">Overview</a>
        <a href="#features">Features</a>
        <a href="#ai-integration">AI Brain</a>
        <a href="#routing">Live Map</a>
      </div>
      
      <div class="copyright">
        &copy; 2026 Smart EV Bus Routing Management. Designed for the Future.
      </div>
    </div>
  </footer>
`;document.addEventListener("DOMContentLoaded",()=>{const r=document.querySelectorAll(".animate-fade-up");r.forEach(a=>{a.style.opacity="0",a.style.animation="none"});const s=new IntersectionObserver(a=>{a.forEach(t=>{t.isIntersecting&&(t.target.style.animation="",t.target.classList.add("animate-fade-up"),s.unobserve(t.target))})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});r.forEach(a=>{s.observe(a)})});
