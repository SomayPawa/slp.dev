import "./LearningRoadmap.css";

import {
  FiCheck,
  FiChevronDown,
  FiClock,
  FiCode,
  FiBookOpen,
  FiMap,
  FiX,
} from "react-icons/fi";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import roadmaps from "../data/roadmaps";
import sdesheet from "../data/sdesheet";

const sheetCount = (name) =>
  sdesheet.find((t) => t.topic === name)?.problems.length ?? 0;

const loadDone = () => {
  try {
    return JSON.parse(localStorage.getItem("completedTopics")) || {};
  } catch {
    return {};
  }
};

function LearningRoadmap() {
  const [isOpen, setIsOpen] = useState(false);
  const [openTopic, setOpenTopic] = useState(null);
  const [done, setDone] = useState(loadDone);

  const toggleDone = (id) => {
    const next = { ...done, [id]: !done[id] };
    setDone(next);
    try {
      localStorage.setItem("completedTopics", JSON.stringify(next));
    } catch {
      /* private mode: progress just won't persist */
    }
  };

  return (
    <>
      <button
        className="learning-roadmap-btn"
        onClick={() => setIsOpen(true)}
        aria-label="Open learning roadmap"
        title="Learning Roadmap"
      >
        <FiMap size={24} />
      </button>

      {isOpen && (
        <div className="roadmap-overlay" onClick={() => setIsOpen(false)}>
          <div
            className="roadmap-modal"
            role="dialog"
            aria-label="Learning Roadmap"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="roadmap-header">
              <div className="roadmap-title">
                <span className="roadmap-title-icon">
                  <FiMap size={26} />
                </span>
                <div>
                  <h2>Learning Roadmap</h2>
                  <p>Follow the steps in order. Tick a step when you finish it.</p>
                </div>
              </div>
              <button
                className="roadmap-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
              >
                <FiX size={22} />
              </button>
            </div>

            <div className="roadmap-content">
              {roadmaps.map((path) => {
                const doneCount = path.topics.filter((t) => done[t.id]).length;
                const pct = Math.round((doneCount / path.topics.length) * 100);

                return (
                  <section key={path.id}>
                    <div className="path-summary">
                      <div>
                        <h3>{path.name}</h3>
                        <p>{path.description}</p>
                        <div className="path-chips">
                          <span>{path.difficulty}</span>
                          <span>
                            <FiClock size={13} /> {path.duration}
                          </span>
                          <span>{path.topics.length} steps</span>
                        </div>
                      </div>
                      <div className="path-progress">
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span>
                          {doneCount}/{path.topics.length} done · {pct}%
                        </span>
                      </div>
                    </div>

                    <ol className="timeline">
                      {path.topics.map((topic, i) => {
                        const isDone = !!done[topic.id];
                        const open = openTopic === topic.id;
                        const count = sheetCount(topic.sheet);

                        return (
                          <li
                            key={topic.id}
                            className={`tl-item ${isDone ? "done" : ""} ${open ? "open" : ""}`}
                          >
                            <span className="tl-node">
                              {isDone ? <FiCheck size={16} /> : i + 1}
                            </span>
                            <div className="tl-card">
                              <button
                                className="tl-head"
                                aria-expanded={open}
                                onClick={() =>
                                  setOpenTopic(open ? null : topic.id)
                                }
                              >
                                <div>
                                  <h4>{topic.title.replace(/^\d+\.\s*/, "")}</h4>
                                  <p>{topic.description}</p>
                                </div>
                                <span
                                  className={`q-badge ${count ? "ready" : ""}`}
                                >
                                  {count ? `${count} questions` : "Questions soon"}
                                </span>
                                <FiChevronDown className="tl-chevron" />
                              </button>

                              {open && (
                                <div className="tl-body">
                                  <h5>
                                    <FiCode size={15} /> What you'll learn
                                  </h5>
                                  <ul>
                                    {topic.content.map((c) => (
                                      <li key={c}>{c}</li>
                                    ))}
                                  </ul>

                                  {topic.study && (
                                    <>
                                      <h5>
                                        <FiBookOpen size={15} /> How to study
                                      </h5>
                                      <p>{topic.study}</p>
                                    </>
                                  )}

                                  <div className="tl-foot">
                                    {count ? (
                                      <Link
                                        to="/sdesheet"
                                        className="tl-btn primary"
                                        onClick={() => setIsOpen(false)}
                                      >
                                        Practice {count} questions
                                      </Link>
                                    ) : (
                                      <span className="tl-soon">
                                        🚧 Questions for this topic are coming
                                        soon
                                      </span>
                                    )}
                                    <button
                                      className="tl-btn"
                                      onClick={() => toggleDone(topic.id)}
                                    >
                                      {isDone ? "Mark as not done" : "Mark as done"}
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default LearningRoadmap;
