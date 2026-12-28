
import { useEffect, useMemo, useState } from 'react';
import api from '../../services/api';
import '../../styles/department.css';

function CompletedReports() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchCompletedReports() {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/reports/assigned-to-me');
        const assignedReports = response.data.data || [];

        setReports(
          assignedReports.filter(
            (report) => report.status === 'Resolved'
          )
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
            'Unable to load completed reports.'
        );
      } finally {
        setLoading(false);
      }
    }

    fetchCompletedReports();
  }, []);

  const filteredReports = useMemo(() => {
    const searchTerm = search.toLowerCase();

    return reports.filter(
      (report) =>
        report.title?.toLowerCase().includes(searchTerm) ||
        report.description?.toLowerCase().includes(searchTerm) ||
        String(report.id).includes(searchTerm) ||
        report.category?.name?.toLowerCase().includes(searchTerm)
    );
  }, [reports, search]);

  function formatDate(date) {
    if (!date) return 'Not available';

    return new Date(date).toLocaleDateString('en-GH', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  return (
    <div className="department-page">
      <div className="department-page-header">
        <div>
          <h1>Completed Reports</h1>
          <p>Review infrastructure reports that have been successfully resolved.</p>
        </div>

        <button
          type="button"
          className="department-primary-button"
          onClick={() => window.location.reload()}
          disabled={loading}
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="department-error" role="alert">
          {error}
        </div>
      )}

      <section className="department-summary-grid">
        <div className="department-summary-card">
          <span>Resolved Reports</span>
          <strong>{loading ? '—' : reports.length}</strong>
          <small>Successfully completed</small>
        </div>
      </section>

      <section className="department-content-card">
        <div className="department-section-header">
          <div>
            <h2>Resolved Reports</h2>
            <p>Reports marked as resolved by your department.</p>
          </div>
        </div>

        <div className="department-filter-bar">
          <input
            type="search"
            placeholder="Search completed reports..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search completed reports"
          />
        </div>

        {loading ? (
          <div className="department-message">
            Loading completed reports...
          </div>
        ) : filteredReports.length === 0 ? (
          <div className="department-message">
            <h3>No completed reports found</h3>
            <p>
              Resolved reports assigned to you will appear here.
            </p>
          </div>
        ) : (
          <div className="department-table-wrapper">
            <table className="department-table">
              <thead>
                <tr>
                  <th>Report</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Date Submitted</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredReports.map((report) => (
                  <tr key={report.id}>
                    <td>
                      <strong>{report.title}</strong>
                      <small>Report #{report.id}</small>
                    </td>

                    <td>{report.category?.name || 'Uncategorised'}</td>

                    <td>{report.location || 'Not available'}</td>

                    <td>{formatDate(report.createdAt)}</td>

                    <td>
                      <span className="department-status resolved">
                        Resolved
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default CompletedReports;
