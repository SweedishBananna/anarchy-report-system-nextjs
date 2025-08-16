// src/pages/index.jsx
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Home() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReports() {
      try {
        const { data, error } = await supabase
          .from("reports")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Error fetching reports:", error);
        } else {
          setReports(data);
        }
      } catch (err) {
        console.error("Unexpected error:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchReports();
  }, []);

  return (
    <div className="container">
      <h1>Report Dashboard</h1>

      {loading && <p className="loading">Loading reports...</p>}

      {!loading && reports.length === 0 && (
        <p className="no-reports">No reports available.</p>
      )}

      {!loading && reports.length > 0 && (
        <ul className="report-list">
          {reports.map((report) => (
            <li key={report.id} className="report-item">
              <p>
                <strong>Reporter:</strong> {report.reporter}
              </p>
              <p>
                <strong>Reported:</strong> {report.reported}
              </p>
              <p>
                <strong>Category:</strong> {report.category}
              </p>
              <p>
                <strong>Reason:</strong> {report.reason}
              </p>
              <p>
                <strong>Time:</strong>{" "}
                {new Date(report.created_at).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
