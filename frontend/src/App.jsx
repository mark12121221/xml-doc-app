import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API = "http://localhost:3000/api";

export default function App() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [importance, setImportance] = useState("");
  const [active, setActive] = useState("");

  const [sort, setSort] = useState("createdAt");
  const [order, setOrder] = useState("desc");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const r = await axios.get(`${API}/documents`, {
        params: { q, category, importance, active, sort, order },
      });
      setRows(r.data);
    } catch (e) {
      setError(e?.message || String(e));
      setRows([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [q, category, importance, active, sort, order]);

  const categories = useMemo(
    () => ["", "publisks", "iekšējs", "ierobežotas pieejamības", "konfidenciāls"],
    []
  );

  const importances = useMemo(
    () => ["", "zems", "vidējs", "augsts", "kritisks"],
    []
  );

  const actives = useMemo(
    () => ["", "jā", "nē"],
    []
  );

  return (
    <div style={{ padding: 20, fontFamily: "system-ui" }}>
      <h2>Documents</h2>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 15 }}>
        <input
          placeholder="Search..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map(c => (
            <option key={c} value={c}>
              {c || "All categories"}
            </option>
          ))}
        </select>

        <select value={importance} onChange={(e) => setImportance(e.target.value)}>
          {importances.map(i => (
            <option key={i} value={i}>
              {i || "All importance"}
            </option>
          ))}
        </select>

        <select value={active} onChange={(e) => setActive(e.target.value)}>
          {actives.map(a => (
            <option key={a} value={a}>
              {a || "All active"}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="createdAt">createdAt</option>
          <option value="title">title</option>
          <option value="readingMinutes">readingMinutes</option>
          <option value="importance">importance</option>
        </select>

        <button onClick={() => setOrder(order === "asc" ? "desc" : "asc")}>
          order: {order}
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <table border="1" cellPadding="6" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Unit</th>
            <th>Date</th>
            <th>Type</th>
            <th>Minutes</th>
            <th>Importance</th>
            <th>Category</th>
            <th>Active</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(doc => (
            <tr key={doc.id}>
              <td>{doc.id}</td>
              <td>{doc.title}</td>
              <td>{doc.responsibleUnit}</td>
              <td>{doc.createdAt}</td>
              <td>{doc.fileType}</td>
              <td>{doc.readingMinutes}</td>
              <td>{doc.importance}</td>
              <td>{doc.category}</td>
              <td>{doc.isActive}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
