// pages/admin.jsx
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      const { data, error } = await supabase.from("reports").select("*");
      if (error) console.error(error);
      else setReports(data);
      setLoading(false);
    };
    fetchReports();
  }, []);

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">Admin Panel</h2>
        <nav>
          <ul>
            <li>📊 Dashboard</li>
            <li>📝 Reports</li>
            <li>👤 Users</li>
            <li>⚙️ Settings</li>
            <li>🚪 Logout</li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="content">
        <header className="topbar">
          <h1>Welcome, Admin</h1>
          <button className="btn">New Report</button>
        </header>

        <section className="stats">
          <div className="card">
            <h3>Total Reports</h3>
            <p>{reports.length}</p>
          </div>
          <div className="card">
            <h3>Active Users</h3>
            <p>42</p>
          </div>
          <div className="card">
            <h3>Pending Reviews</h3>
            <p>{reports.filter(r => !r.reviewed).length}</p>
          </div>
        </section>

        <section className="reports">
          <h2>Recent Reports</h2>
          {loading ? (
            <p>Loading reports...</p>
          ) : reports.length === 0 ? (
            <p>No reports available</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id}>
                    <td>{report.id}</td>
                    <td>{report.title}</td>
                    <td>{report.reviewed ? "Reviewed" : "Pending"}</td>
                    <td>{new Date(report.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}
