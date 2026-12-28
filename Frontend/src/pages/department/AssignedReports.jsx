
import { useEffect, useMemo, useState } from 'react';
import api from '../../services/api';
import '../../styles/department.css';

const statusOptions = [
  'Under Review',
  'In Progress',
  'Resolved',
  'Rejected',
];

function AssignedReports() {
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function fetchReports() {
    try {
      const response = await api.get('/reports/assigned-to-me');
      const assignedReports = response.data.data || [];

      setReports(assignedReports);
      setError('');

      if (selectedReport) {
        const refreshedReport = assignedReports.find(
          (report) => report.id === selectedReport.id
        );

        setSelectedReport(refreshedReport || null);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to load assigned reports.'
      );
    } finally {
      setLoading(false);
    }
  }

  // Load assigned reports when the page opens.
  // State updates happen in asynchronous callbacks, not synchronously
  // in the effect body.
  useEffect(() => {
    let isMounted = true;

    api
      .get('/reports/assigned-to-me')
      .then((response) => {
        if (!isMounted) return;

        setReports(response.data.data || []);
        setError('');
      })
      .catch((err) => {
        if (!isMounted) return;

        setError(
          err.response?.data?.message ||
            'Unable to load assigned reports.'
        );
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        report.title?.toLowerCase().includes(searchTerm) ||
        report.description?.toLowerCase().includes(searchTerm) ||
        String(report.id).includes(searchTerm) ||
        report.category?.name?.toLowerCase().includes(searchTerm);

      const matchesStatus =
        statusFilter === 'All' ||
        report.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [reports, search, statusFilter]);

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

  async function handleStatusUpdate() {
    if (!selectedReport) return;

    const newStatus = selectedReport.nextStatus;

    if (!newStatus || newStatus === selectedReport.status) {
      setError('Please select a different status.');
      return;
    }

    try {
      setUpdating(true);
      setError('');
      setSuccess('');

      const response = await api.patch(
        `/reports/${selectedReport.id}/status`,
        { status: newStatus }
      );

      const updatedReport = response.data.data;

      setReports((currentReports) =>
        currentReports.map((report) =>
          report.id === selectedReport.id
            ? { ...report, ...updatedReport, status: newStatus }
            : report
        )
      );

      setSelectedReport((currentReport) => ({
        ...currentReport,
        ...updatedReport,
        status: newStatus,
        nextStatus: '',
      }));

      setSuccess('Report status updated successfully.');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to update report status.'
      );
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div className="department-page">
      <div className="department-page-header">
        <div>
          <h1>Assigned Reports</h1>
          <p>Review and manage infrastructure reports assigned to you.</p>
        </div>

        <button
          type="button"
          className="department-primary-button"
          onClick={() => {
            setLoading(true);
            fetchReports();
          }}
          disabled={loading}
        >
          {loading ? 'Refreshing...' : 'Refresh Reports'}
        </button>
      </div>

      {error && (
        <div className="department-error" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="department-success" role="status">
          {success}
        </div>
      )}

      <section className="department-content-card">
        <div className="department-filter-bar">
          <input
            type="search"
            placeholder="Search reports by title, ID or category..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search assigned reports"
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter reports by status"
          >
            <option value="All">All statuses</option>
            <option value="Submitted">Submitted</option>
            <option value="Under Review">Under Review</option>
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {loading ? (
          <div className="department-message">
            Loading assigned reports...
          </div>
        ) : filteredReports.length === 0 ? (
          <div className="department-message">
            <h3>No reports found</h3>
            <p>
              There are no reports matching your current search or filter.
            </p>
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
                  <th>Action</th>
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

                    <td>{formatDate(report.createdAt)}</td>

                    <td>
                      <span
                        className={`department-status ${getStatusClass(report.status)}`}
                      >
                        {report.status || 'Unknown'}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="department-text-button"
                        onClick={() =>
                          setSelectedReport({
                            ...report,
                            nextStatus: '',
                          })
                        }
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selectedReport && (
        <section className="department-content-card department-report-details">
          <div className="department-section-header">
            <div>
              <h2>Report Details</h2>
              <p>Report #{selectedReport.id}</p>
            </div>

            <button
              type="button"
              className="department-text-button"
              onClick={() => {
                setSelectedReport(null);
                setError('');
                setSuccess('');
              }}
            >
              Close Details
            </button>
          </div>

          <div className="department-details-grid">
            <div>
              <span>Report Title</span>
              <strong>{selectedReport.title || 'Not available'}</strong>
            </div>

            <div>
              <span>Category</span>
              <strong>
                {selectedReport.category?.name || 'Uncategorised'}
              </strong>
            </div>

            <div>
              <span>Location</span>
              <strong>
                {selectedReport.location || 'Not available'}
              </strong>
            </div>

            <div>
              <span>Region</span>
              <strong>{selectedReport.region || 'Not available'}</strong>
            </div>

            <div>
              <span>District</span>
              <strong>{selectedReport.district || 'Not available'}</strong>
            </div>

            <div>
              <span>Date Submitted</span>
              <strong>{formatDate(selectedReport.createdAt)}</strong>
            </div>
          </div>

          <div className="department-description">
            <span>Description</span>
            <p>
              {selectedReport.description || 'No description provided.'}
            </p>
          </div>

          <div className="department-status-update">
            <div>
              <label htmlFor="report-status">Update Report Status</label>

              <select
                id="report-status"
                value={selectedReport.nextStatus || ''}
                onChange={(event) =>
                  setSelectedReport((currentReport) => ({
                    ...currentReport,
                    nextStatus: event.target.value,
                  }))
                }
              >
                <option value="">Select new status</option>

                {statusOptions
                  .filter((status) => status !== selectedReport.status)
                  .map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
              </select>
            </div>

            <button
              type="button"
              className="department-primary-button"
              onClick={handleStatusUpdate}
              disabled={updating || !selectedReport.nextStatus}
            >
              {updating ? 'Updating...' : 'Update Status'}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

export default AssignedReports;
