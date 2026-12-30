"use client";

import { useMemo, useState } from "react";
import { companyLabel, questions, type DatasetId } from "@/lib/data";

const filters: Array<"All" | DatasetId> = ["All", "6+", "8+"];

export function DataExplorer() {
  const [dataset, setDataset] = useState<"All" | DatasetId>("All");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return questions.filter((row) => {
      if (dataset !== "All" && row.dataset !== dataset) return false;
      if (!needle) return true;
      const haystack = [
        companyLabel(row.company),
        row.role,
        row.round,
        row.topic,
        row.question,
        row.category,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [dataset, query]);

  return (
    <div className="explorer">
      <div className="explorer-toolbar">
        <div className="pill-row" role="group" aria-label="Dataset filter">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={dataset === filter ? "pill is-active" : "pill"}
              onClick={() => setDataset(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <label className="search-field">
          <span className="sr-only">Search questions</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search company, role, round, topic, or question"
          />
        </label>
        <p className="row-count">
          {rows.length} visible {rows.length === 1 ? "row" : "rows"}
        </p>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Dataset</th>
              <th>Company</th>
              <th>Role</th>
              <th>Round</th>
              <th>Topic</th>
              <th>Question</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.dataset}</td>
                <td>{companyLabel(row.company)}</td>
                <td>{row.role}</td>
                <td>{row.round}</td>
                <td>{row.topic}</td>
                <td>{row.question}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
