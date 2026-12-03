import "./SDESheet.css";

import {
  FiCheck,
  FiChevronDown,
  FiCode,
  FiExternalLink,
  FiSearch,
  FiArrowUp,
  FiX,
} from "react-icons/fi";
import React, { useEffect, useMemo, useRef, useState } from "react";

import { useSearchParams } from "react-router-dom";
import sdesheet from "../data/sdesheet";

const LEVELS = ["Easy", "Medium", "Hard"];
const COMPANY_PREVIEW = 8;
const COMPANY_OPTIONS = 12;
const SOLVED_KEY = "sdesheet-solved";

const loadSolved = () => {
  try {
    return new Set(JSON.parse(localStorage.getItem(SOLVED_KEY)) || []);
  } catch {
    return new Set();
  }
};

const countBy = (problems) =>
  LEVELS.reduce(
    (acc, l) => ({ ...acc, [l]: problems.filter((p) => p.difficulty === l).length }),
    {},
  );

// Proportional Easy/Medium/Hard bar
function MixBar({ counts, total }) {
  return (
    <div
      className="mix-bar"
      role="img"
      aria-label={LEVELS.map((l) => `${counts[l]} ${l}`).join(", ")}
    >
      {LEVELS.map(
        (l) =>
          counts[l] > 0 && (
            <span
              key={l}
              className={`mix-seg lvl-${l.toLowerCase()}`}
              style={{ flexGrow: counts[l] / total }}
            />
          ),
      )}
    </div>
  );
}

function SDESheet() {
  const [expandedProblem, setExpandedProblem] = useState(null);
  const [showAllCompanies, setShowAllCompanies] = useState(false);
  // Filters live in the URL (?q=&level=&company=) so views can be shared
  const [params, setParams] = useSearchParams();
  const searchTerm = params.get("q") || "";
  const selectedDifficulty = params.get("level") || "All";
  const selectedCompany = params.get("company") || "All";
  const setParam = (key) => (value) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        value && value !== "All" ? next.set(key, value) : next.delete(key);
        return next;
      },
      { replace: true },
    );
  const setSearchTerm = setParam("q");
  const setSelectedDifficulty = setParam("level");
  const setSelectedCompany = setParam("company");
  // First topic starts open so the page isn't a column of closed rows
  const [expandedTopics, setExpandedTopics] = useState(() => ({
    [sdesheet[0]?.topic]: true,
  }));
  const searchRef = useRef(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "SELECT") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  const [showAllOptions, setShowAllOptions] = useState(false);
  const [solved, setSolved] = useState(loadSolved);

  const toggleSolved = (id) =>
    setSolved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      try {
        localStorage.setItem(SOLVED_KEY, JSON.stringify([...next]));
      } catch {
        // ponytail: progress just won't persist if storage is blocked
      }
      return next;
    });

  const allCompanies = useMemo(() => {
    const companies = new Set();
    sdesheet.forEach((g) =>
      g.problems.forEach((p) => p.companies?.forEach((c) => companies.add(c))),
    );
    return Array.from(companies).sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: "base" }),
    );
  }, []);

  // Dropdown shows the most common companies first; "Show all" reveals the rest
  const companyOptions = useMemo(() => {
    if (showAllOptions) return allCompanies;
    const freq = {};
    sdesheet.forEach((g) =>
      g.problems.forEach((p) =>
        p.companies?.forEach((c) => (freq[c] = (freq[c] || 0) + 1)),
      ),
    );
    const top = [...allCompanies]
      .sort((a, b) => freq[b] - freq[a])
      .slice(0, COMPANY_OPTIONS);
    if (selectedCompany !== "All" && !top.includes(selectedCompany))
      top.push(selectedCompany);
    return top.sort((a, b) => a.localeCompare(b));
  }, [allCompanies, showAllOptions, selectedCompany]);

  const filteredGroups = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return sdesheet
      .map((group) => ({
        ...group,
        problems: group.problems.filter((p) => {
          const matchesSearch =
            p.title.toLowerCase().includes(q) ||
            p.number.toString().includes(searchTerm) ||
            p.companies?.some((c) => c.toLowerCase().includes(q));
          const matchesDifficulty =
            selectedDifficulty === "All" || p.difficulty === selectedDifficulty;
          const matchesCompany =
            selectedCompany === "All" || p.companies?.includes(selectedCompany);
          return matchesSearch && matchesDifficulty && matchesCompany;
        }),
      }))
      .filter((g) => g.problems.length > 0);
  }, [searchTerm, selectedDifficulty, selectedCompany]);

  const visible = filteredGroups.flatMap((g) => g.problems);
  const totals = countBy(visible);
  const solvedCount = visible.filter((p) => solved.has(p.id)).length;
  const isFiltered =
    searchTerm || selectedDifficulty !== "All" || selectedCompany !== "All";

  const allOpen =
    filteredGroups.length > 0 &&
    filteredGroups.every((g) => expandedTopics[g.topic]);

  const toggleExpand = (id) => {
    setShowAllCompanies(false);
    setExpandedProblem(expandedProblem === id ? null : id);
  };

  const toggleTopic = (name) =>
    setExpandedTopics((prev) => ({ ...prev, [name]: !prev[name] }));

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedDifficulty("All");
    setSelectedCompany("All");
  };

  return (
    <div className="container sde-sheet-page">
      {/* Header */}
      <header className="sde-header">
        <div className="sde-header-text">
          <h1 className="sde-title">SDE Sheet</h1>
          <p className="sde-subtitle">
            Interview problems grouped by pattern, each with my approach,
            complexity and a written solution.
          </p>
        </div>

        <div className="sde-summary">
          <div className="sde-summary-count">
            <span className="sde-summary-number">{visible.length}</span>
            <span className="sde-summary-label">
              {isFiltered ? "matching problems" : "problems"} in{" "}
              {filteredGroups.length}{" "}
              {filteredGroups.length === 1 ? "topic" : "topics"}
            </span>
          </div>
          <div className="sde-solved">
            {solvedCount} of {visible.length} solved
            {solved.size > 0 && (
              <button
                type="button"
                className="sde-reset"
                onClick={() => {
                  if (window.confirm("Clear all solved marks?")) {
                    setSolved(new Set());
                    try {
                      localStorage.removeItem(SOLVED_KEY);
                    } catch {
                      // storage blocked; nothing to clear
                    }
                  }
                }}
              >
                Reset
              </button>
            )}
          </div>
          {visible.length > 0 && <MixBar counts={totals} total={visible.length} />}
          <ul className="sde-legend">
            {LEVELS.map((l) => (
              <li key={l}>
                <span className={`dot lvl-${l.toLowerCase()}`} />
                {totals[l]} {l}
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            ref={searchRef}
            type="text"
            className="search-input"
            placeholder="Search by title, number or company  (press / )"
            aria-label="Search problems"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <fieldset className="level-tabs">
          <legend className="sr-only">Difficulty</legend>
          {["All", ...LEVELS].map((l) => (
            <button
              key={l}
              type="button"
              className={`level-tab ${selectedDifficulty === l ? "active" : ""}`}
              aria-pressed={selectedDifficulty === l}
              onClick={() => setSelectedDifficulty(l)}
            >
              {l}
            </button>
          ))}
        </fieldset>

        <select
          className="filter-select"
          aria-label="Company"
          value={selectedCompany}
          onChange={(e) => {
            if (e.target.value === "__more") setShowAllOptions(true);
            else setSelectedCompany(e.target.value);
          }}
        >
          <option value="All">All companies</option>
          {companyOptions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
          {!showAllOptions && (
            <option value="__more">
              Show all {allCompanies.length} companies…
            </option>
          )}
        </select>

        <button
          type="button"
          className="btn btn-secondary expand-all"
          onClick={() =>
            setExpandedTopics(
              allOpen
                ? {}
                : Object.fromEntries(filteredGroups.map((g) => [g.topic, true])),
            )
          }
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      {/* Topics */}
      <div className="sde-content">
        {filteredGroups.length === 0 && (
          <div className="sde-empty">
            <p>No problems match these filters.</p>
            <button type="button" className="btn btn-secondary" onClick={clearFilters}>
              <FiX /> Clear filters
            </button>
          </div>
        )}

        {filteredGroups.map((group) => {
          const counts = countBy(group.problems);
          const open = !!expandedTopics[group.topic];
          return (
            <section key={group.topic} className="topic-section">
              <button
                type="button"
                className={`topic-header ${open ? "expanded" : ""}`}
                aria-expanded={open}
                onClick={() => toggleTopic(group.topic)}
              >
                <span className="topic-label">
                  <span className="topic-title">{group.topic}</span>
                  {group.summary && (
                    <span className="topic-summary">{group.summary}</span>
                  )}
                </span>
                <MixBar counts={counts} total={group.problems.length} />
                <span className="problem-count">
                  {group.problems.filter((p) => solved.has(p.id)).length}/
                  {group.problems.length} solved
                </span>
                <FiChevronDown className="topic-chevron" />
              </button>

              {open && (
                <ul className="problems-list">
                  {group.problems.map((p) => {
                    const isOpen = expandedProblem === p.id;
                    const companies = p.companies || [];
                    const shown = showAllCompanies
                      ? companies
                      : companies.slice(0, COMPANY_PREVIEW);
                    return (
                      <li
                        key={p.id}
                        className={`problem-card lvl-${p.difficulty.toLowerCase()} ${isOpen ? "expanded" : ""} ${solved.has(p.id) ? "solved" : ""}`}
                      >
                        <button
                          type="button"
                          className="solved-check"
                          role="checkbox"
                          aria-checked={solved.has(p.id)}
                          aria-label={`Mark ${p.title} as solved`}
                          onClick={() => toggleSolved(p.id)}
                        >
                          <FiCheck />
                        </button>
                        <button
                          type="button"
                          className="problem-header"
                          aria-expanded={isOpen}
                          onClick={() => toggleExpand(p.id)}
                        >
                          <span className="problem-number">{p.number}</span>
                          <span className="problem-title">{p.title}</span>
                          <span className="difficulty-badge">{p.difficulty}</span>
                          <FiChevronDown className="expand-icon" />
                        </button>

                        {isOpen && (
                          <div className="problem-details">
                            <div className="detail-main">
                              <section className="detail-section">
                                <h4 className="detail-title">Approach</h4>
                                <p className="detail-text">{p.approach}</p>
                              </section>
                              {p.notes && (
                                <section className="detail-section">
                                  <h4 className="detail-title">Key points</h4>
                                  <p className="detail-text notes-text">{p.notes}</p>
                                </section>
                              )}
                            </div>

                            <aside className="detail-side">
                              <dl className="complexity-box">
                                <div>
                                  <dt>Time</dt>
                                  <dd>{p.timeComplexity}</dd>
                                </div>
                                <div>
                                  <dt>Space</dt>
                                  <dd>{p.spaceComplexity}</dd>
                                </div>
                              </dl>

                              <div className="action-buttons">
                                <a
                                  href={p.leetcodeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn btn-primary"
                                >
                                  <FiExternalLink /> Practice
                                </a>
                                <a
                                  href={p.solutionUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn btn-secondary"
                                >
                                  <FiCode /> My solution
                                </a>
                              </div>
                            </aside>

                            {companies.length > 0 && (
                              <section className="detail-section detail-companies">
                                <h4 className="detail-title">
                                  Asked at {companies.length}{" "}
                                  {companies.length === 1 ? "company" : "companies"}
                                </h4>
                                <div className="companies-container">
                                  {shown.map((c) => (
                                    <button
                                      key={c}
                                      type="button"
                                      className="company-badge"
                                      onClick={() => setSelectedCompany(c)}
                                      title={`Show only ${c} problems`}
                                    >
                                      {c}
                                    </button>
                                  ))}
                                  {companies.length > COMPANY_PREVIEW && (
                                    <button
                                      type="button"
                                      className="company-more"
                                      onClick={() => setShowAllCompanies((v) => !v)}
                                    >
                                      {showAllCompanies
                                        ? "Show fewer"
                                        : `+${companies.length - COMPANY_PREVIEW} more`}
                                    </button>
                                  )}
                                </div>
                              </section>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
      </div>
      {showTop && (
        <button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <FiArrowUp />
        </button>
      )}
    </div>
  );
}

export default SDESheet;
