"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { categoryLabels, featuredWorks, works, type Work, type WorkCategory } from "./works-data";

type Filter = "ALL" | WorkCategory;

const filters: Filter[] = [
  "ALL",
  "AIGC_NARRATIVE",
  "AIGC_EXPERIMENT",
  "LIVE_NARRATIVE",
  "LIVE_COMMERCIAL",
  "PRODUCT",
];

const filterLabel = (filter: Filter) => filter === "ALL" ? "全部作品" : categoryLabels[filter];

export function WorkShowcase({ variant }: { variant: "featured" | "archive" }) {
  const [activeFilter, setActiveFilter] = useState<Filter>("ALL");
  const [activeWork, setActiveWork] = useState<Work | null>(null);
  const archiveRef = useRef<HTMLDivElement>(null);

  const visibleWorks = useMemo(() => {
    if (variant === "featured") return featuredWorks;
    if (activeFilter === "ALL") return works;
    return works.filter((work) => work.category === activeFilter);
  }, [activeFilter, variant]);

  const activeIndex = activeWork ? visibleWorks.findIndex((work) => work.slug === activeWork.slug) : -1;
  const showPrevious = () => {
    if (activeIndex < 0) return;
    setActiveWork(visibleWorks[(activeIndex - 1 + visibleWorks.length) % visibleWorks.length]);
  };
  const showNext = () => {
    if (activeIndex < 0) return;
    setActiveWork(visibleWorks[(activeIndex + 1) % visibleWorks.length]);
  };

  const scrollArchive = (direction: -1 | 1) => {
    const container = archiveRef.current;
    if (!container) return;
    container.scrollBy({ left: container.clientWidth * 0.78 * direction, behavior: "smooth" });
  };

  useEffect(() => {
    archiveRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }, [activeFilter]);

  useEffect(() => {
    if (!activeWork) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveWork(null);
      const currentIndex = visibleWorks.findIndex((work) => work.slug === activeWork.slug);
      if (currentIndex < 0) return;
      if (event.key === "ArrowLeft") {
        setActiveWork(visibleWorks[(currentIndex - 1 + visibleWorks.length) % visibleWorks.length]);
      }
      if (event.key === "ArrowRight") {
        setActiveWork(visibleWorks[(currentIndex + 1) % visibleWorks.length]);
      }
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeWork, visibleWorks]);

  return (
    <>
      {variant === "archive" && (
        <div className="cabinet-controls">
          <div className="archive-filters" role="group" aria-label="作品分类筛选">
            {filters.map((filter) => {
              const count = filter === "ALL" ? works.length : works.filter((work) => work.category === filter).length;
              return (
                <button
                  type="button"
                  key={filter}
                  className={activeFilter === filter ? "active" : ""}
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  <span>{filterLabel(filter)}</span>
                  <small>{String(count).padStart(2, "0")}</small>
                </button>
              );
            })}
          </div>
          <div className="cabinet-nav">
            <span>横向浏览 / SWIPE</span>
            <div>
              <button type="button" onClick={() => scrollArchive(-1)} aria-label="向前浏览作品">←</button>
              <button type="button" onClick={() => scrollArchive(1)} aria-label="向后浏览作品">→</button>
            </div>
          </div>
        </div>
      )}

      <div ref={variant === "archive" ? archiveRef : undefined} className={variant === "featured" ? "featured-grid" : "archive-grid"} aria-live="polite">
        {visibleWorks.map((work, index) => (
          <button
            type="button"
            className={`project-card ${work.portrait ? "portrait" : "landscape"} ${variant === "featured" ? `feature-${work.featured}` : ""}`}
            key={work.slug}
            id={variant === "archive" ? work.slug : undefined}
            onClick={() => setActiveWork(work)}
            aria-label={`播放作品 ${work.title}`}
          >
            <span className="project-image">
              {/* Posters are pre-compressed static frames; direct URLs avoid runtime image transforms. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={work.poster} alt="" loading={variant === "featured" && index < 2 ? "eager" : "lazy"} decoding="async" />
              <span className="project-shade" />
              <span className="project-play" aria-hidden="true">PLAY</span>
              <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
            </span>
            <span className="project-caption">
              <span>
                <small>{work.discipline}</small>
                <strong>{work.title}</strong>
              </span>
              <i>{work.english}<br />{work.format}</i>
            </span>
          </button>
        ))}
      </div>

      {activeWork && (
        <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
          <button type="button" className="project-modal-backdrop" onClick={() => setActiveWork(null)} aria-label="关闭项目" />
          <div className="project-modal-panel">
            <div className="project-modal-bar">
              <span>{String(activeIndex + 1).padStart(2, "0")} / {String(visibleWorks.length).padStart(2, "0")}</span>
              <button type="button" onClick={() => setActiveWork(null)} aria-label="关闭">关闭 ×</button>
            </div>
            <div className={`project-modal-media ${activeWork.portrait ? "portrait" : ""}`}>
              <video key={activeWork.slug} controls autoPlay playsInline poster={activeWork.poster} preload="metadata">
                <source src={activeWork.video} type="video/mp4" />
              </video>
            </div>
            <div className="project-modal-copy">
              <div>
                <span>{categoryLabels[activeWork.category]} / {activeWork.format}</span>
                <h2 id="project-modal-title">{activeWork.title}</h2>
                <p className="project-modal-english">{activeWork.english}</p>
              </div>
              <p>{activeWork.note}</p>
            </div>
            <div className="project-modal-nav">
              <button type="button" onClick={showPrevious}>← 上一部</button>
              <button type="button" onClick={showNext}>下一部 →</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
