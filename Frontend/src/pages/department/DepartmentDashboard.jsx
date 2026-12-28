
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import '../../styles/department.css';

function DepartmentDashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchAssignedReports() {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/reports/assigned-to-me');
        setReports(response.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load your assigned reports. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    }

    fetchAssignedReports();
  }, []);

  const totalReports = reports.length;

  const countByStatus = (status) =>
    reports.filter(
      (report) =>
        report.status?.toLowerCase() === status.toLowerCase()
    ).length;

  const summaryCards = [
    {
      title: 'Total Assigned',
      value: totalReports,
      description: 'Reports assigned to you',
    },
    {
      title: 'Submitted',
      value: countByStatus('Submitted'),
      description: 'Awaiting review',
    },
    {
      title: 'In Progress',
      value: countByStatus('In Progress'),
      description: 'Currently being handled',
    },
    {
      title: 'Resolved',
      value: countByStatus('Resolved'),
      description: 'Successfully completed',
    },
  ];

  function formatDate(date) {
    if (!date) return 'Not available';

    return new Date(date).toLocaleDateString('en-GH', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  function getStatusClass(status) {
    return status?.toLowerCase().replace(/\s+/g, '-') || 'unknown';
  }

  return (
    <div className="department-page">
      <div className="department-page-header">
        <div>
          <h1>Department Dashboard</h1>
          <p>Monitor and manage the infrastructure reports assigned to you.</p>
        </div>

        <Link
          to="/department/assigned-reports"
          className="department-primary-button"
        >
          View Assigned Reports
        </Link>
      </div>

      {error && (
        <div className="department-error" role="alert">
          {error}
        </div>
      )}

      <section className="department-summary-grid">
        {summaryCards.map((card) => (
          <div className="department-summary-card" key={card.title}>
            <span>{card.title}</span>
            <strong>{loading ? '—' : card.value}</strong>
            <small>{card.description}</small>
          </div>
        ))}
      </section>

      <section className="department-content-card">
        <div className="department-section-header">
          <div>
            <h2>Recently Assigned Reports</h2>
            <p>Your latest assigned infrastructure reports.</p>
          </div>

          <Link to="/department/assigned-reports">
            View all
          </Link>
        </div>

        {loading ? (
          <div className="department-message">
            Loading assigned reports...
          </div>
        ) : reports.length === 0 ? (
          <div className="department-message">
            <h3>No assigned reports yet</h3>
            <p>Reports assigned to you will appear here.</p>
          </div>
        ) : (
          <div className="department-table-wrapper">
            <table className="department-table">
              <thead>
                <tr>
                  <th>Report</th>
                  <th>Category</th>
                  <th>Date Submitted</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {reports.slice(0, 5).map((report) => (
                  <tr key={report.id}>
                    <td>
                      <strong>{report.title}</strong>
                      <small>Report #{report.id}</small>
                    </td>
                    <td>{report.category?.name || 'Uncategorised'}</td>
                    <td>{formatDate(report.createdAt)}</td>
                    <td>
                      <span
                        className={`department-status ${getStatusClass(report.status)}`}
                      >
                        {report.status || 'Unknown'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="department-quick-links">
        <Link to="/department/assigned-reports">
          <strong>Assigned Reports</strong>
          <span>Review and manage reports assigned to you.</span>
        </Link>

        <Link to="/department/completed-reports">
          <strong>Completed Reports</strong>
          <span>View reports that have been resolved.</span>
        </Link>
      </section>
    </div>
  );
}

export default DepartmentDashboard;
