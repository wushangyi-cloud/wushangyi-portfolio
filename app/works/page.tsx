import Link from "next/link";
import { WorkShowcase } from "../work-showcase";

export default function WorksPage() {
  return (
    <main className="works-page">
      <header className="site-header archive-header">
        <Link className="brand" href="/" aria-label="返回首页">
          <span>WSY</span>
          <small>DIRECTOR / SHENZHEN</small>
        </Link>
        <nav aria-label="作品页导航">
          <Link href="/">首页</Link>
          <Link href="/works" aria-current="page">全部作品</Link>
          <Link href="/#about">关于</Link>
          <Link href="/#contact">联系</Link>
        </nav>
      </header>

      <section className="archive-hero">
        <div className="archive-hero-orbit" aria-hidden="true"><span /></div>
        <div className="archive-hero-top"><span>WORK INDEX / 2026</span><span>24 PROJECTS</span></div>
        <div className="archive-hero-title">
          <p>FILMOGRAPHY / 片单</p>
          <h1>全部作品</h1>
          <div>
            <span>AIGC 叙事与实验</span>
            <span>实拍剧情与商业影像</span>
            <span>2014—2026</span>
          </div>
        </div>
        <p className="archive-hero-note">按类型筛选 / 点击画面播放 / 长片项目为代表性节选</p>
      </section>

      <section className="archive-content">
        <WorkShowcase variant="archive" />
      </section>

      <footer className="archive-footer">
        <p>WORK ENDS / CONVERSATION BEGINS</p>
        <a href="mailto:705856491@qq.com">705856491@qq.com ↗</a>
        <div><Link href="/">← 返回首页</Link><span>© 2026 WU SHANGYI</span></div>
      </footer>
    </main>
  );
}
