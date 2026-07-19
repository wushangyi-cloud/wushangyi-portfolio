"use client";

import { useEffect, useMemo, useState } from "react";

type Category = "ALL" | "AI NARRATIVE" | "AI COMMERCIAL" | "LIVE ACTION";

type Work = {
  slug: string;
  title: string;
  english: string;
  category: Exclude<Category, "ALL">;
  discipline: string;
  format: string;
  poster: string;
  video?: string;
  note: string;
};

const works: Work[] = [
  {
    slug: "shan-ying",
    title: "山鹰",
    english: "The Eagle",
    category: "AI NARRATIVE",
    discipline: "AIGC 叙事短片",
    format: "16:9 · 03:05",
    poster: "/images/posters/shan-ying.jpg",
    note: "AIGC 叙事短片，尝试较长时长中的人物关系、场景连续性与动作衔接。",
  },
  {
    slug: "evil-woman",
    title: "恶女",
    english: "The Public Eye",
    category: "AI NARRATIVE",
    discipline: "AIGC 短剧",
    format: "16:9 · 01:28",
    poster: "/images/posters/evil-woman.jpg",
    note: "写实向 AIGC 短剧片段，包含人物表演、群体场面与连续镜头测试。",
  },
  {
    slug: "chosen-one",
    title: "The Chosen One",
    english: "Episode 01",
    category: "AI NARRATIVE",
    discipline: "海外竖屏 AIGC 剧集",
    format: "9:16 · 02:11",
    poster: "/images/posters/chosen-one.jpg",
    note: "面向海外竖屏内容的类型短剧，围绕人物、冲突与世界观进行视觉开发。",
  },
  {
    slug: "chuunibyou",
    title: "中二病",
    english: "Chuunibyou",
    category: "AI NARRATIVE",
    discipline: "动画向 AIGC 剧集",
    format: "16:9 · 01:59",
    poster: "/images/posters/chuunibyou.jpg",
    note: "动画向 AIGC 剧集测试，涉及多角色、风格统一与轻喜剧节奏。",
  },
  {
    slug: "test-commercial",
    title: "测试广告",
    english: "A Study in Reflection",
    category: "AI COMMERCIAL",
    discipline: "AIGC 美妆广告",
    format: "16:9 · 00:33",
    poster: "/images/posters/test-commercial.jpg",
    video: "/media/test-commercial.mp4",
    note: "AIGC 美妆测试广告，围绕镜面空间、材质与人物动作完成影像实验。",
  },
  {
    slug: "test-film",
    title: "测试短片",
    english: "Above the Clouds",
    category: "AI COMMERCIAL",
    discipline: "AIGC 概念短片",
    format: "16:9 · 01:20",
    poster: "/images/posters/test-film.jpg",
    note: "以未来交通体为主题的概念短片，主要测试造型、空间与镜头连续性。",
  },
  {
    slug: "smile-red",
    title: "半个微笑（红）",
    english: "Half a Smile",
    category: "AI COMMERCIAL",
    discipline: "AIGC 信息流广告",
    format: "9:16 · 00:24",
    poster: "/images/posters/smile-red.jpg",
    note: "移动端信息流短片，以人物、情绪与产品信息为主要内容。",
  },
  {
    slug: "kevlar",
    title: "凯芙拉",
    english: "Kevlar",
    category: "AI COMMERCIAL",
    discipline: "AIGC 产品短片",
    format: "9:16 · 00:26",
    poster: "/images/posters/kevlar.jpg",
    note: "移动端产品视觉短片，围绕材质、结构与功能感受展开。",
  },
  {
    slug: "stranger",
    title: "陌生人Ⅰ",
    english: "Stranger I",
    category: "LIVE ACTION",
    discipline: "实拍微电影",
    format: "16:9 · 17:57",
    poster: "/images/posters/stranger.jpg",
    note: "实拍微电影项目，包含人物关系、场面调度与自然环境中的影像表达。",
  },
  {
    slug: "gh10",
    title: "GH10 耳机",
    english: "Product in Black",
    category: "LIVE ACTION",
    discipline: "实拍 3C 产品片",
    format: "16:9 · 00:16",
    poster: "/images/posters/gh10.jpg",
    video: "/media/gh10.mp4",
    note: "3C 产品短片，以结构、轮廓与材质细节为主要拍摄内容。",
  },
  {
    slug: "birdnest",
    title: "一片爱鲜炖燕窝",
    english: "A Piece of Care",
    category: "LIVE ACTION",
    discipline: "实拍产品印象片",
    format: "16:9 · 01:50",
    poster: "/images/posters/birdnest.jpg",
    video: "/media/birdnest.mp4",
    note: "产品印象短片，以明亮的生活场景呈现人物与产品。",
  },
];

const categories: Array<{ id: Category; label: string; description: string }> = [
  { id: "ALL", label: "全部", description: "当前收录 11 个项目，按制作方式与内容类型整理。" },
  { id: "AI NARRATIVE", label: "AIGC 叙事与剧集", description: "短片、竖屏剧集与动画向内容。" },
  { id: "AI COMMERCIAL", label: "AIGC 商业与实验", description: "广告、产品、信息流与概念影像。" },
  { id: "LIVE ACTION", label: "实拍项目", description: "微电影、产品片与商业影像。" },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("ALL");
  const [activeWork, setActiveWork] = useState<Work | null>(null);

  const visibleWorks = useMemo(
    () => activeCategory === "ALL" ? works : works.filter((work) => work.category === activeCategory),
    [activeCategory],
  );

  const currentCategory = categories.find((category) => category.id === activeCategory) ?? categories[0];

  useEffect(() => {
    if (!activeWork) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveWork(null);
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeWork]);

  return (
    <main>
      <a className="skip-link" href="#works">跳到作品</a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回首页">
          <span>WSY</span>
          <small>DIRECTOR / 2014—NOW</small>
        </a>
        <nav aria-label="主导航">
          <a href="#works">作品</a>
          <a href="#profile">介绍</a>
          <a href="#capabilities">工作范围</a>
          <a href="#experience">经历</a>
          <a href="#contact">联系</a>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <video
          className="hero-media"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/posters/test-commercial.jpg"
        >
          <source src="/media/test-commercial.mp4" type="video/mp4" />
        </video>
        <div className="hero-wash" />
        <div className="hero-topline">
          <span>AIGC DIRECTOR · SHENZHEN</span>
          <span>FILM / COMMERCIAL / GENERATIVE MEDIA</span>
        </div>
        <div className="hero-copy">
          <p className="kicker">DIRECTOR · FILMMAKER · AIGC</p>
          <h1 id="hero-title">吴尚峄<span>WU SHANGYI</span></h1>
          <p className="hero-role">导演 / 摄影 / 剪辑 / 调色 / AIGC</p>
          <p className="hero-intro">2014 年进入影像行业，现居深圳。参与商业影像、叙事内容与生成式影像制作。</p>
          <a className="hero-action" href="#works">查看作品 <span>↓</span></a>
        </div>
        <div className="hero-foot">
          <span>PORTFOLIO / 2026</span>
          <span className="hero-line" />
          <span>SELECTED WORKS</span>
        </div>
      </section>

      <section className="profile section-shell" id="profile">
        <div className="section-index"><span>01</span><p>PROFILE / 个人介绍</p></div>
        <div className="profile-layout">
          <div className="profile-copy">
            <h2>影像制作全流程</h2>
            <p>2014 年进入影像制作行业，2017 年以来持续从事传媒工作。经历过导播、后期导演、导演与合伙人等岗位，工作内容从执行逐步延伸到商务沟通、项目管理与团队协作。</p>
            <p>参与范围包括前期沟通、方案与分镜，地面及航拍摄制，现场调度，剪辑、调色与版本交付。自 2023 年起，将图像与视频生成、ComfyUI、LoRA 等工具纳入日常制作。</p>
            <p>项目类型涉及企业宣传、品牌广告、3C 电商、短剧、微电影与 AIGC 内容。</p>
          </div>
          <div className="process-visual" aria-label="从需求到交付的制作流程">
            <span className="process-ring" />
            <p className="process-center">FULL<br />PROCESS</p>
            <span className="process-node node-1">BRIEF / 沟通</span>
            <span className="process-node node-2">DIRECT / 导演</span>
            <span className="process-node node-3">CAMERA / 摄影</span>
            <span className="process-node node-4">POST / 后期</span>
            <span className="process-node node-5">DELIVERY / 交付</span>
          </div>
        </div>
        <div className="stats" aria-label="职业概况">
          <div><strong>10+</strong><span>年影像工作经历</span></div>
          <div><strong>20+</strong><span>人核心团队管理</span></div>
          <div><strong>6+</strong><span>类项目制作经验</span></div>
          <div><strong>全程</strong><span>从需求沟通到成片交付</span></div>
        </div>
      </section>

      <section className="works section-shell" id="works">
        <div className="section-index light-index"><span>02</span><p>WORKS / 作品</p></div>
        <div className="works-heading">
          <h2>作品分类</h2>
          <p>{currentCategory.description}</p>
        </div>
        <div className="filters" role="group" aria-label="作品分类筛选">
          {categories.map((category) => (
            <button
              key={category.id}
              className={activeCategory === category.id ? "active" : ""}
              onClick={() => setActiveCategory(category.id)}
              aria-pressed={activeCategory === category.id}
            >
              {category.label}
            </button>
          ))}
        </div>
        <div className="work-grid" aria-live="polite">
          {visibleWorks.map((work, index) => (
            <button
              className="work-card"
              data-slug={work.slug}
              key={work.slug}
              onClick={() => setActiveWork(work)}
              aria-label={`查看项目：${work.title}`}
            >
              <span className="work-image">
                <img src={work.poster} alt="" loading={index > 5 ? "lazy" : "eager"} />
                <span className="work-open">{work.video ? "播放" : "查看"} ↗</span>
              </span>
              <span className="work-meta">
                <small>{work.discipline}</small>
                <strong>{work.title}</strong>
                <i>{work.english} · {work.format}</i>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="capabilities section-shell" id="capabilities">
        <div className="section-index"><span>03</span><p>SCOPE / 工作范围</p></div>
        <div className="scope-heading">
          <h2>参与项目的各个环节</h2>
          <p>根据项目规模承担不同角色，工作通常从需求沟通开始，到成片交付结束。</p>
        </div>
        <div className="scope-grid">
          <article><span>01</span><h3>商务与项目</h3><p>客户沟通、需求梳理、方案与报价、进度协调、版本确认与交付。</p></article>
          <article><span>02</span><h3>导演与现场</h3><p>创意策划、脚本与分镜、现场调度、拍摄执行及跨工种协作。</p></article>
          <article><span>03</span><h3>摄影</h3><p>地面拍摄、无人机航拍、基础灯光与器材配置。</p></article>
          <article><span>04</span><h3>后期制作</h3><p>剪辑、一级与二级调色、基础包装、声音整理及多版本输出。</p></article>
          <article><span>05</span><h3>AIGC 制作</h3><p>图像与视频生成、视觉预演、ComfyUI / LoRA 工作流及成片应用。</p></article>
          <article><span>06</span><h3>团队管理</h3><p>核心团队搭建、人员安排、流程制定、培训与项目复盘。</p></article>
        </div>
      </section>

      <section className="experience section-shell" id="experience">
        <div className="section-index light-index"><span>04</span><p>EXPERIENCE / 工作经历</p></div>
        <div className="experience-intro">
          <h2>工作经历</h2>
          <p>2014 年入行，2017 年起持续从事传媒制作；2023 年开始系统应用生成式影像工具。</p>
        </div>
        <div className="timeline">
          <article><time>2020—至今</time><div><h3>深圳市杉米影视传媒有限公司</h3><p>导演 / 合伙人。负责创意视频项目、商务协作、制作执行与核心团队管理。</p></div></article>
          <article><time>2018.12—2020.01</time><div><h3>深圳市本摄传媒</h3><p>后期导演。负责剪辑、包装、调色及前期方案协同。</p></div></article>
          <article><time>2018.04—2018.12</time><div><h3>搜狐视频 · 北京</h3><p>导播。参与线上直播、多机位实时剪辑与非直播影像支持。</p></div></article>
          <article><time>2017—2018</time><div><h3>传媒制作</h3><p>持续从事现场与后期相关工作，确立长期职业方向。</p></div></article>
          <article><time>2014</time><div><h3>进入影像制作行业</h3><p>从基础制作环节开始积累现场与后期经验。</p></div></article>
        </div>
        <div className="recognition">
          <span>QUALIFICATION / RECOGNITION</span>
          <p>ACAA 认证高级影视编辑师</p>
          <p>2019 米兰国际电影节 · 最佳剪辑提名</p>
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-topline"><span>05 / CONTACT</span><span>SHENZHEN · CHINA</span></div>
        <div className="contact-copy">
          <h2>联系</h2>
          <p>项目合作、职位沟通或需要进一步了解作品，可通过邮件联系。</p>
        </div>
        <div className="contact-actions">
          <a href="mailto:705856491@qq.com">705856491@qq.com <span>↗</span></a>
          <a href="/files/resume-2026.pdf" target="_blank" rel="noreferrer">查看 2026 简历 <span>↗</span></a>
        </div>
        <div className="footer-bottom">
          <span>WU SHANGYI / AIGC DIRECTOR</span>
          <span>© 2026</span>
          <a href="#top">返回顶部 ↑</a>
        </div>
      </footer>

      {activeWork && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-backdrop" onClick={() => setActiveWork(null)} aria-label="关闭项目" />
          <div className="modal-panel">
            <button className="modal-close" onClick={() => setActiveWork(null)} aria-label="关闭">关闭 ×</button>
            <div className="modal-media">
              {activeWork.video ? (
                <video controls autoPlay playsInline poster={activeWork.poster} preload="metadata">
                  <source src={activeWork.video} type="video/mp4" />
                </video>
              ) : (
                <img src={activeWork.poster} alt={`${activeWork.title} 项目画面`} />
              )}
            </div>
            <div className="modal-copy">
              <span>{activeWork.discipline} · {activeWork.format}</span>
              <h2 id="modal-title">{activeWork.title}</h2>
              <p className="modal-english">{activeWork.english}</p>
              <p>{activeWork.note}</p>
              {!activeWork.video && <small>当前展示项目画面，完整片段将在正式版补充。</small>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
