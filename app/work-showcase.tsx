"use client";

import { useEffect, useMemo, useState } from "react";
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
const archivePageSize = 6;

export function WorkShowcase({ variant }: { variant: "featured" | "archive" }) {
  const [activeFilter, setActiveFilter] = useState<Filter>("ALL");
  const [activeWork, setActiveWork] = useState<Work | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const visibleWorks = useMemo(() => {
    if (variant === "featured") return featuredWorks;
    if (activeFilter === "ALL") return works;
    return works.filter((work) => work.category === activeFilter);
  }, [activeFilter, variant]);

  const activeIndex = activeWork ? visibleWorks.findIndex((work) => work.slug === activeWork.slug) : -1;
  const pageCount = variant === "archive" ? Math.max(1, Math.ceil(visibleWorks.length / archivePageSize)) : 1;
  const pageStart = currentPage * archivePageSize;
  const pageEnd = Math.min(pageStart + archivePageSize, visibleWorks.length);

  const chooseFilter = (filter: Filter) => {
    setActiveFilter(filter);
    setCurrentPage(0);
  };

  const choosePage = (page: number) => {
    setCurrentPage(Math.min(Math.max(page, 0), pageCount - 1));
  };

  const showPrevious = () => {
    if (activeIndex < 0) return;
    setActiveWork(visibleWorks[(activeIndex - 1 + visibleWorks.length) % visibleWorks.length]);
  };
  const showNext = () => {
    if (activeIndex < 0) return;
    setActiveWork(visibleWorks[(activeIndex + 1) % visibleWorks.length]);
  };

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
                  onClick={() => chooseFilter(filter)}
                >
                  <span>{filterLabel(filter)}</span>
                  <small>{String(count).padStart(2, "0")}</small>
                </button>
              );
            })}
          </div>
          <div className="cabinet-nav">
            <span>点击翻页 · {String(pageStart + 1).padStart(2, "0")}—{String(pageEnd).padStart(2, "0")} / {String(visibleWorks.length).padStart(2, "0")}</span>
            <div className="cabinet-page-controls">
              <button type="button" onClick={() => choosePage(currentPage - 1)} disabled={currentPage === 0} aria-label="上一页作品">←</button>
              <div className="cabinet-pages" aria-label="作品页码">
                {Array.from({ length: pageCount }, (_, page) => (
                  <button
                    type="button"
                    key={page}
                    className={currentPage === page ? "active" : ""}
                    aria-current={currentPage === page ? "page" : undefined}
                    aria-label={`转到作品第 ${page + 1} 页`}
                    onClick={() => choosePage(page)}
                  >
                    {String(page + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => choosePage(currentPage + 1)} disabled={currentPage === pageCount - 1} aria-label="下一页作品">→</button>
            </div>
          </div>
        </div>
      )}

      <div className={variant === "featured" ? "featured-grid" : "archive-grid"} aria-live="polite" aria-label={variant === "archive" ? `作品第 ${currentPage + 1} 页，共 ${pageCount} 页` : undefined}>
        {visibleWorks.map((work, index) => (
          <button
            type="button"
            className={`project-card ${work.portrait ? "portrait" : "landscape"} ${variant === "featured" ? `feature-${work.featured}` : ""}`}
            key={work.slug}
            id={variant === "archive" ? work.slug : undefined}
            hidden={variant === "archive" && (index < pageStart || index >= pageEnd)}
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
