import Link from "next/link";
import { WorkShowcase } from "./work-showcase";

function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/#top" aria-label="返回首页">
        <span>WSY</span>
        <small>DIRECTOR / SHENZHEN</small>
      </Link>
      <nav aria-label="主导航">
        <Link href="/#selected">精选</Link>
        <Link href="/#works">作品夹</Link>
        <Link href="/#about">关于</Link>
        <Link href="/#contact">联系</Link>
      </nav>
    </header>
  );
}

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#selected">跳到作品</a>
      <SiteHeader />

      <section className="hero" id="top" aria-labelledby="hero-title">
        <video className="hero-media" autoPlay muted loop playsInline preload="metadata" poster="/images/works/aigc-experimental-ad.jpg">
          <source src="/media/works/aigc-experimental-ad.mp4" type="video/mp4" />
        </video>
        <div className="hero-wash" />
        <div className="hero-topline">
          <span>DIRECTOR · FILMMAKER · AIGC</span>
          <span>2014—NOW</span>
        </div>
        <div className="hero-copy">
          <p className="hero-eyebrow">WU SHANGYI / PORTFOLIO 2026</p>
          <h1 id="hero-title">吴尚峄</h1>
          <p className="hero-name-en">WU SHANGYI</p>
          <div className="hero-facts">
            <span>导演 / 摄影 / 剪辑 / 调色 / AIGC</span>
            <span>深圳 / 项目合作与职位沟通</span>
          </div>
        </div>
        <div className="hero-film-label" aria-hidden="true">
          <span>BACKGROUND FILM</span>
          <strong>AIGC 实验广告 · 00:34</strong>
        </div>
        <a className="hero-scroll" href="#selected" aria-label="向下查看精选作品">
          <span>SELECTED WORKS</span><i>↓</i>
        </a>
      </section>

      <section className="selected section-shell" id="selected">
        <div className="section-marker dark-marker"><span>01</span><p>SELECTED WORKS / 精选作品</p></div>
        <div className="selected-heading">
          <h2>近期与代表作品</h2>
          <p>AIGC 叙事 / 生成式商业影像 / 实拍剧情 / 企业与产品</p>
        </div>
        <WorkShowcase variant="featured" />
      </section>

      <section className="work-cabinet section-shell" id="works" aria-labelledby="cabinet-title">
        <div className="section-marker"><span>02</span><p>WORK CABINET / 作品夹</p></div>
        <div className="cabinet-heading">
          <div>
            <p>24 PROJECTS / 5 CATEGORIES</p>
            <h2 id="cabinet-title">部分作品展示</h2>
          </div>
          <p>按制作方式与内容类型整理<br />点击画面即可播放</p>
        </div>
        <WorkShowcase variant="archive" />
      </section>

      <section className="manifesto section-shell" aria-labelledby="manifesto-title">
        <div className="section-marker"><span>03</span><p>NOTE / 创作札记</p></div>
        <div className="manifesto-orbit" aria-hidden="true"><span /></div>
        <div className="manifesto-copy">
          <p className="manifesto-kicker">留白并不是抽走线索</p>
          <h2 id="manifesto-title">把答案留在画面里</h2>
          <div className="manifesto-text">
            <p>比起先说明一个观点，我更习惯从人物、动作、空间和声音出发，让情绪留在构图与节奏里，也给观众保留自己抵达的余地。</p>
            <p>AIGC 是制作方法的扩展，不是叙事本身。无论技术如何变化，工作最终仍回到人物、情绪与观看感受。</p>
          </div>
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="section-marker"><span>04</span><p>ABOUT / 关于</p></div>
        <div className="about-layout">
          <div className="about-title">
            <p>FULL-PROCESS FILMMAKING</p>
            <h2>从需求沟通<br />到成片交付</h2>
          </div>
          <div className="about-copy">
            <p>2014 年进入影像行业，2017 年起持续从事传媒制作。经历导播、后期导演、导演与合伙人等岗位，工作内容覆盖商务沟通、项目管理、团队协作与制作执行。</p>
            <p>参与前期方案与分镜、地面及无人机拍摄、现场调度、剪辑、一级与二级调色、包装与版本交付。2023 年起将图像生成、视频生成、ComfyUI 与 LoRA 纳入日常工作。</p>
          </div>
        </div>

        <div className="process-line" aria-label="完整制作流程">
          <div><span>01</span><strong>商务与项目</strong><small>沟通 / 需求 / 报价 / 进度</small></div>
          <div><span>02</span><strong>创意与导演</strong><small>方案 / 脚本 / 分镜 / 调度</small></div>
          <div><span>03</span><strong>摄影</strong><small>地拍 / 航拍 / 灯光 / 器材</small></div>
          <div><span>04</span><strong>后期</strong><small>剪辑 / 调色 / 包装 / 声音</small></div>
          <div><span>05</span><strong>AIGC</strong><small>预演 / 生成 / 工作流 / 成片</small></div>
          <div><span>06</span><strong>团队管理</strong><small>人员 / 流程 / 培训 / 复盘</small></div>
        </div>

        <div className="career-grid">
          <div className="career-index">
            <span>2014—2026</span>
            <strong>10+ 年影像工作经历</strong>
            <p>实拍制作与生成式影像并行</p>
          </div>
          <div className="career-list">
            <article><time>2020—至今</time><div><h3>深圳市杉米影视传媒有限公司</h3><p>导演 / 合伙人</p></div></article>
            <article><time>2018.12—2020.01</time><div><h3>深圳市本摄传媒</h3><p>后期导演</p></div></article>
            <article><time>2018.04—2018.12</time><div><h3>搜狐视频 · 北京</h3><p>导播</p></div></article>
          </div>
        </div>

        <div className="recognition-line">
          <span>ACAA 认证高级影视编辑师</span>
          <span>2019 米兰国际电影节 · 最佳剪辑提名</span>
          <span>20+ 人核心制作团队管理</span>
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-topline"><span>05 / CONTACT</span><span>SHENZHEN · CHINA</span></div>
        <div className="contact-main">
          <div className="contact-title">
            <p>项目合作 / 职位沟通</p>
            <h2>保持联系</h2>
          </div>
          <div className="contact-detail">
            <span className="contact-sigil" aria-hidden="true"><i /></span>
            <p>PROJECT ENQUIRIES</p>
            <a href="mailto:705856491@qq.com">705856491@qq.com <span>↗</span></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>WU SHANGYI / DIRECTOR</span>
          <span>© 2026</span>
          <a href="#top">返回顶部 ↑</a>
        </div>
      </footer>
    </main>
  );
}
