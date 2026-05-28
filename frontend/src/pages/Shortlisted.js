import React, { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Shortlisted() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchShortlisted();
  }, []);

  const fetchShortlisted = async () => {
    setLoading(true);
    try {
      const res = await API.get("/shortlisted");
      setData(res.data || []);
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const removeShortlist = async (id) => {
    if (!window.confirm("Are you sure you want to remove this candidate?")) return;
    try {
      await API.delete(`/delete-shortlisted/${id}`);
      setData(data.filter((item) => item._id !== id));
    } catch (err) {
      alert("Failed to remove candidate.");
    }
  };

  return (
    <div style={styles.page}>
      <Sidebar />
      <div style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>⭐ Shortlisted Candidates</h1>
            <p style={styles.subtitle}>Verified talent ready for the interview process.</p>
          </div>
          <button onClick={fetchShortlisted} style={styles.refreshBtn}>🔄 Refresh</button>
        </div>
        
        {loading ? <div style={styles.loader}>Loading...</div> : data.length === 0 ? (
          <div style={styles.empty}>No candidates shortlisted yet.</div>
        ) : (
          <div style={styles.cardContainer}>
            {data.map((item, index) => (
              <div key={item._id} style={styles.card}>
                {/* Numbering Badge added here */}
                <div style={styles.rankBadge}>{index + 1}</div>

                <div style={styles.info}>
                  {item.name && item.name.toLowerCase() !== "unknown" && (
                    <h3 style={styles.candidateName}>{item.name}</h3>
                  )}
                  
                  <div style={styles.emailWrapper}>
                    <span style={styles.emailLabel}>Email: </span>
                    <a href={`mailto:${item.email}`} style={styles.emailLink}>
                      {item.email}
                    </a>
                  </div>
                  
                  <div style={styles.meta}>
                    <span style={styles.badge}>Exp: {item.experience}</span>
                    <span style={styles.scoreBadge}>Score: {item.score}%</span>
                  </div>
                </div>
                <button onClick={() => removeShortlist(item._id)} style={styles.delBtn}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { display: "flex", minHeight: "100vh", background: "#f8fafc", fontFamily: "'Inter', sans-serif" },
  main: { flex: 1, padding: "40px", maxWidth: "1000px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" },
  title: { fontSize: "28px", color: "#0f172a", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "5px" },
  
  cardContainer: { display: "flex", flexDirection: "column", gap: "15px" },
  card: { padding: "20px", background: "#fff", borderRadius: "12px", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: "20px", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" },
  
  /* Numbering Style */
  rankBadge: { fontSize: "20px", fontWeight: "800", color: "#94a3b8", minWidth: "40px", textAlign: "center" },
  
  info: { flex: 1, display: "flex", flexDirection: "column", gap: "4px" },
  candidateName: { fontSize: "18px", margin: 0, color: "#1e293b" },
  emailWrapper: { marginTop: "4px" },
  emailLabel: { fontSize: "14px", color: "#64748b", fontWeight: "600" },
  emailLink: { fontSize: "14px", color: "#0ea5e9", textDecoration: "none" },
  meta: { display: "flex", gap: "10px", marginTop: "8px" },
  badge: { fontSize: "11px", background: "#f1f5f9", padding: "4px 8px", borderRadius: "4px", color: "#475569" },
  scoreBadge: { fontSize: "11px", background: "#dbeafe", padding: "4px 8px", borderRadius: "4px", color: "#1e40af", fontWeight: "600" },
  
  delBtn: { padding: "8px 16px", background: "#fff", border: "1px solid #fda4af", color: "#e11d48", borderRadius: "8px", cursor: "pointer", fontWeight: "600", fontSize: "13px" },
  refreshBtn: { background: "#fff", border: "1px solid #cbd5e1", padding: "8px 16px", borderRadius: "8px", cursor: "pointer" }
};

export default Shortlisted;