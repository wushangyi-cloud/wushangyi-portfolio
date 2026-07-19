"use client";

import { useEffect, useMemo, useState } from "react";

type Work = {
  slug: string;
  title: string;
  english: string;
  category: "AIGC" | "LIVE ACTION" | "COMMERCIAL" | "SERIES";
  discipline: string;
  format: string;
  poster: string;
  video?: string;
  note: string;
};

const works: Work[] = [
  {
    slug: "test-commercial",
    title: "测试广告",
    english: "A Study in Reflection",
    category: "COMMERCIAL",
    discipline: "AIGC Commercial",
    format: "16:9 · 00:33",
    poster: "/images/posters/test-commercial.jpg",
    video: "/media/test-commercial.mp4",
    note: "以克制的光影、材质和镜面关系，测试 AIGC 在美妆商业影像中的精度与氛围控制。",
  },
  {
    slug: "shan-ying",
    title: "山鹰",
    english: "The Eagle",
    category: "AIGC",
    discipline: "AIGC Narrative Film",
    format: "16:9 · 03:05",
    poster: "/images/posters/shan-ying.jpg",
    note: "从东方空间、人物调度到长叙事连续性，探索生成式影像在剧情表达中的稳定度。",
  },
  {
    slug: "test-film",
    title: "测试短片",
    english: "Above the Clouds",
    category: "AIGC",
    discipline: "Experimental Film",
    format: "16:9 · 01:20",
    poster: "/images/posters/test-film.jpg",
    note: "以未来交通体为线索的视觉实验，关注概念设计、镜头节奏与世界观的一致性。",
  },
  {
    slug: "evil-woman",
    title: "恶女",
    english: "The Public Eye",
    category: "SERIES",
    discipline: "AI Series",
    format: "16:9 · 01:28",
    poster: "/images/posters/evil-woman.jpg",
    note: "写实人物、群体场面与情绪戏的综合测试，服务于可持续生产的 AIGC 短剧流程。",
  },
  {
    slug: "chosen-one",
    title: "The Chosen One",
    english: "Episode 01",
    category: "SERIES",
    discipline: "Vertical AI Series",
    format: "9:16 · 02:11",
    poster: "/images/posters/chosen-one.jpg",
    note: "面向海外竖屏内容语境的类型化叙事尝试，在有限时长中建立人物与冲突。",
  },
  {
    slug: "stranger",
    title: "陌生人Ⅰ",
    english: "Stranger I",
    category: "LIVE ACTION",
    discipline: "Short Film",
    format: "16:9 · 17:57",
    poster: "/images/posters/stranger.jpg",
    note: "实拍微电影作品。以人物关系和场面调度为核心，呈现传统影视训练带来的叙事底座。",
  },
  {
    slug: "smile-red",
    title: "半个微笑（红）",
    english: "Half a Smile",
    category: "COMMERCIAL",
    discipline: "Social Commercial",
    format: "9:16 · 00:24",
    poster: "/images/posters/smile-red.jpg",
    note: "针对移动端的信息流影像，在短时间内完成情绪、人物与产品记忆点的建立。",
  },
  {
    slug: "gh10",
    title: "GH10 耳机",
    english: "Product in Black",
    category: "LIVE ACTION",
    discipline: "Product Film",
    format: "16:9 · 00:16",
    poster: "/images/posters/gh10.jpg",
    video: "/media/gh10.mp4",
    note: "以结构、轮廓和材质细节为核心的 3C 产品短片，强调商业信息的清晰与节奏。",
  },
  {
    slug: "birdnest",
    title: "一片爱鲜炖燕窝",
    english: "A Piece of Care",
    category: "LIVE ACTION",
    discipline: "Brand Impression Film",
    format: "16:9 · 01:50",
    poster: "/images/posters/birdnest.jpg",
    video: "/media/birdnest.mp4",
    note: "实拍产品印象短片，以明亮、柔和的生活场景传达产品与人物之间的情感连接。",
  },
  {
    slug: "chuunibyou",
    title: "中二病",
    english: "Chuunibyou",
    category: "SERIES",
    discipline: "Animated AI Series",
    format: "16:9 · 01:59",
    poster: "/images/posters/chuunibyou.jpg",
    note: "面向动画化审美的 AIGC 剧集尝试，覆盖多角色、风格稳定与轻喜剧节奏。",
  },
  {
    slug: "kevlar",
    title: "凯芙拉",
    english: "Kevlar",
    category: "COMMERCIAL",
    discipline: "Vertical Product Film",
    format: "9:16 · 00:26",
    poster: "/images/posters/kevlar.jpg",
    note: "面向移动端的产品视觉演绎，以紧凑节奏传达质感和功能想象。",
  },
];

const categories = ["ALL", "AIGC", "SERIES", "COMMERCIAL", "LIVE ACTION"] as const;

const featuredWorks = [
  works[0],
  works[4],
  works[2],
  works[3],
  works[5],
  works[7],
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("ALL");
  const [activeWork, setActiveWork] = useState<Work | null>(null);

  const visibleWorks = useMemo(
    () =>
      activeCategory === "ALL"
        ? works
        : works.filter((work) => work.category === activeCategory),
    [activeCategory],
  );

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
      <a className="skip-link" href="#selected-works">
        跳到作品
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回首页">
          <span>WSY</span>
          <small>DIRECTOR / 2014—NOW</small>
        </a>
        <nav aria-label="主导航">
          <a href="#selected-works">作品</a>
          <a href="#profile">关于</a>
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
          <span>AVAILABLE FOR COLLABORATION</span>
        </div>
        <div className="hero-copy">
          <p className="kicker">MOVING IMAGE / GENERATIVE STORYTELLING</p>
          <h1 id="hero-title">
            吴尚峄<span>WU SHANGYI</span>
          </h1>
          <p className="hero-statement">
            用技术扩展影像的边界，<br />
            但始终以叙事为核心。
          </p>
          <button className="reel-button" onClick={() => setActiveWork(works[0])}>
            <span>播放片段</span>
            <i aria-hidden="true">↗</i>
          </button>
        </div>
        <div className="hero-foot">
          <span>SCROLL TO EXPLORE</span>
          <span className="hero-line" />
          <span>FILMMAKING × AIGC</span>
        </div>
      </section>

      <section className="profile section-shell" id="profile">
        <div className="section-index">
          <span>01</span>
          <p>PROFILE</p>
        </div>
        <div className="profile-lead">
          <p>
            在影像制作行业穿行十年，
            <em>从现场、后期到导演与团队管理，</em>
            现在把完整的传统制作经验带入 AIGC。
          </p>
        </div>
        <div className="profile-grid">
          <figure className="portrait-wrap">
            <img src="/images/profile.jpg" alt="吴尚峄肖像" />
            <figcaption>
              <span>DIRECTOR / PARTNER</span>
              <span>BASED IN SHENZHEN</span>
            </figcaption>
          </figure>
          <div className="profile-detail">
            <p>
              擅长从创意策划、拍摄执行到剪辑、调色与交付的全流程把控。自 2023 年起系统研究并应用生成式技术，
              将 Stable Diffusion、ComfyUI、LoRA、AI 视频与自然语言模型纳入真实生产流程。
            </p>
            <p>
              关注的不只是“生成一张好看的画面”，而是如何让技术稳定地服务人物、叙事、商业目标与团队协作。
            </p>
            <div className="skill-chips" aria-label="核心能力">
              <span>创意策划</span>
              <span>导演执行</span>
              <span>AIGC 工作流</span>
              <span>后期统筹</span>
              <span>团队建设</span>
            </div>
          </div>
        </div>
        <div className="stats" aria-label="职业数据">
          <div><strong>10+</strong><span>YEARS IN MOVING IMAGE</span></div>
          <div><strong>20+</strong><span>CORE TEAM LED</span></div>
          <div><strong>24</strong><span>WORKS IN THIS SELECTION</span></div>
          <div><strong>01</strong><span>FULL-PIPELINE VISION</span></div>
        </div>
      </section>

      <section className="selected section-shell" id="selected-works">
        <div className="section-index light-index">
          <span>02</span>
          <p>SELECTED WORKS</p>
        </div>
        <div className="section-heading light-heading">
          <h2>少而准确，<br />让作品先说话。</h2>
          <p>六个项目，覆盖叙事、商业、实验与实拍经验。点击画面查看项目片段或说明。</p>
        </div>
        <div className="featured-grid">
          {featuredWorks.map((work, index) => (
            <button
              className={`feature-card feature-${index + 1}`}
              key={work.slug}
              onClick={() => setActiveWork(work)}
              aria-label={`查看项目：${work.title}`}
            >
              <img src={work.poster} alt="" loading={index > 1 ? "lazy" : "eager"} />
              <span className="feature-shade" />
              <span className="feature-number">0{index + 1}</span>
              <span className="feature-meta">
                <small>{work.discipline}</small>
                <strong>{work.title}</strong>
                <i>{work.english}</i>
              </span>
              <span className="feature-open">{work.video ? "PLAY" : "VIEW"} ↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="range section-shell" id="range">
        <div className="section-index">
          <span>03</span>
          <p>RANGE</p>
        </div>
        <div className="section-heading">
          <h2>不是堆满作品，<br />而是证明跨度。</h2>
          <p>从 AI 剧集、实验影像到实拍商业片与产品视频，完整索引保持轻量、快速、可筛选。</p>
        </div>
        <div className="filters" role="group" aria-label="作品分类筛选">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="work-list" aria-live="polite">
          {visibleWorks.map((work, index) => (
            <button className="work-row" key={work.slug} onClick={() => setActiveWork(work)}>
              <span className="row-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="row-thumb"><img src={work.poster} alt="" loading="lazy" /></span>
              <span className="row-title"><strong>{work.title}</strong><small>{work.english}</small></span>
              <span className="row-category">{work.discipline}</span>
              <span className="row-format">{work.format}</span>
              <span className="row-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="capabilities section-shell">
        <div className="section-index">
          <span>04</span>
          <p>CAPABILITIES</p>
        </div>
        <div className="capability-grid">
          <article>
            <span>01 / DIRECTING</span>
            <h3>从概念到现场</h3>
            <p>创意策划、视觉提案、分镜预演、拍摄执导、客户沟通与执行管理。</p>
          </article>
          <article>
            <span>02 / AIGC SYSTEMS</span>
            <h3>从工具到流程</h3>
            <p>Stable Diffusion、ComfyUI、LoRA、AI 图像 / 视频 / 音频与 LLM 工作流搭建。</p>
          </article>
          <article>
            <span>03 / POST & DELIVERY</span>
            <h3>从素材到成片</h3>
            <p>剪辑、一级二级调色、动态包装、交付把控、流程标准化与团队培训。</p>
          </article>
        </div>
      </section>

      <section className="experience section-shell" id="experience">
        <div className="section-index light-index">
          <span>05</span>
          <p>EXPERIENCE</p>
        </div>
        <div className="experience-intro">
          <h2>传统影视是底座，<br />生成式技术是新的镜头。</h2>
          <p>十年的经历不是一条笔直的线，而是从现场、后期、导演到技术研发不断向前的轨迹。</p>
        </div>
        <div className="timeline">
          <article><time>2014</time><div><h3>进入影视制作行业</h3><p>从基础制作环节开始积累现场与后期经验。</p></div></article>
          <article><time>2017—2018</time><div><h3>持续从事传媒制作</h3><p>回到传媒领域并建立稳定的职业方向。</p></div></article>
          <article><time>2018</time><div><h3>搜狐视频 · 导播</h3><p>大型线上直播、多机位实时剪辑与非直播影像支持。</p></div></article>
          <article><time>2018—2020</time><div><h3>深圳市本摄传媒 · 后期导演</h3><p>负责剪辑、包装、调色与前期方案协同。</p></div></article>
          <article><time>2020—NOW</time><div><h3>深圳市杉米影视 · 导演 / 合伙人</h3><p>主导创意视频项目、核心团队建设与客户合作。</p></div></article>
          <article><time>2023—NOW</time><div><h3>AIGC 研发与商业实践</h3><p>从视觉预演走向 AI 剧集、TVC 与标准化生产流程。</p></div></article>
        </div>
        <div className="recognition">
          <span>RECOGNITION</span>
          <p>2019 米兰国际电影节 · 最佳剪辑提名</p>
          <p>ACAA 认证高级影视编辑师</p>
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-topline"><span>06 / CONTACT</span><span>SHENZHEN · CHINA</span></div>
        <p className="contact-kicker">OPEN TO FILM, COMMERCIAL & AIGC COLLABORATION</p>
        <h2>一起做些<br /><em>值得被看见</em>的影像。</h2>
        <div className="contact-actions">
          <a href="mailto:705856491@qq.com">705856491@qq.com <span>↗</span></a>
          <a href="/files/resume-2026.pdf" target="_blank" rel="noreferrer">查看 2026 简历 <span>↗</span></a>
        </div>
        <div className="footer-bottom">
          <span>WU SHANGYI / AIGC DIRECTOR</span>
          <span>© 2026</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>

      {activeWork && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-backdrop" onClick={() => setActiveWork(null)} aria-label="关闭项目" />
          <div className="modal-panel">
            <button className="modal-close" onClick={() => setActiveWork(null)} aria-label="关闭">CLOSE ×</button>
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
              {!activeWork.video && <small>DEMO 阶段先展示项目视觉，完整版将在正式站点接入。</small>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
