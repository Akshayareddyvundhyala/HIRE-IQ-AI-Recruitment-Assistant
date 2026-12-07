import React, { useState, useEffect } from 'react';
import RecruiterLayout from '../../../components/RecruiterLayout/RecruiterLayout';
import { getMyJobs, updateJob, deleteJob } from '../../../services/jobService';
import '../JobDescription/JobDescription.css';

/**
 * Created Jobs Page Component
 * Displays and manages only the jobs created by the currently logged-in recruiter
 * using the same card layout as the candidate resume page.
 */
function Jobs() {
  const [statusFilter, setStatusFilter] = useState('All');

  // API states for fetching jobs
  const [jobs, setJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [fetchError, setFetchError] = useState('');

  // Action states (Modals & status updates)
  const [editingJob, setEditingJob] = useState(null);
  const [editFormData, setEditFormData] = useState({
    title: '',
    skills: '',
    experience: '',
    description: '',
    status: 'active'
  });
  const [deletingJob, setDeletingJob] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [updatingJobId, setUpdatingJobId] = useState(null);
  const [actionAlert, setActionAlert] = useState(null);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoadingJobs(true);
    setFetchError('');
    try {
      const result = await getMyJobs();
      setJobs(result.data || []);
    } catch (error) {
      console.error('Failed to load jobs:', error);
      setFetchError('Failed to load jobs: ' + (error.message || 'Unknown error'));
    } finally {
      setLoadingJobs(false);
    }
  };

  const filteredJobs = jobs.filter(job => {
    const jobStatus = (job.status || 'active').toLowerCase();
    if (statusFilter === 'All') {
      return jobStatus !== 'deleted';
    }
    return jobStatus === statusFilter.toLowerCase();
  });

  const handleStatusChange = async (job, newStatus) => {
    const normalized = newStatus.toLowerCase();
    if ((job.status || 'active').toLowerCase() === normalized) return;

    setUpdatingJobId(job.id);
    try {
      const result = await updateJob(job.id, {
        title: job.title,
        skills: job.skills || '',
        experience: job.experience || '',
        description: job.description || '',
        status: normalized,
        recruiter_id: job.recruiter_id
      });

      const updatedJob = result.data || { ...job, status: normalized };
      setJobs(prevJobs => prevJobs.map(j => j.id === job.id ? { ...j, ...updatedJob } : j));
      setActionAlert({
        type: 'success',
        message: `Job "${job.title}" marked as ${normalized}.`
      });
      setTimeout(() => setActionAlert(null), 4000);
    } catch (error) {
      console.error('Failed to update status:', error);
      setActionAlert({
        type: 'error',
        message: error.message || 'Failed to update job status.'
      });
    } finally {
      setUpdatingJobId(null);
    }
  };

  const handleEditJob = (job) => {
    setEditingJob(job);
    setEditFormData({
      title: job.title || '',
      skills: job.skills || '',
      experience: job.experience || '',
      description: job.description || '',
      status: (job.status || 'active').toLowerCase() === 'closed' ? 'closed' : 'active'
    });
  };

  const handleCloseEdit = () => {
    setEditingJob(null);
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingJob) return;

    if (!editFormData.title.trim() || !editFormData.skills.trim() || !editFormData.description.trim()) {
      setActionAlert({
        type: 'error',
        message: 'Please fill in required fields (Title, Skills, Description)'
      });
      return;
    }

    setActionLoading(true);
    try {
      const result = await updateJob(editingJob.id, {
        title: editFormData.title,
        skills: editFormData.skills,
        experience: editFormData.experience,
        description: editFormData.description,
        status: editFormData.status,
        recruiter_id: editingJob.recruiter_id
      });

      const updatedJob = result.data || { ...editingJob, ...editFormData };
      setJobs(prevJobs => prevJobs.map(j => j.id === editingJob.id ? { ...j, ...updatedJob } : j));

      setEditingJob(null);
      setActionAlert({
        type: 'success',
        message: `Job "${editFormData.title}" updated successfully!`
      });
      setTimeout(() => setActionAlert(null), 5000);
    } catch (error) {
      console.error('Failed to update job:', error);
      setActionAlert({
        type: 'error',
        message: error.message || 'Failed to update job. Please try again.'
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteJob = (job) => {
    setDeletingJob(job);
  };

  const handleCloseDelete = () => {
    setDeletingJob(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingJob) return;

    setActionLoading(true);
    try {
      await deleteJob(deletingJob.id);
      setJobs(prevJobs =>
        prevJobs.map(j => j.id === deletingJob.id ? { ...j, status: 'deleted' } : j)
      );

      const deletedTitle = deletingJob.title;
      setDeletingJob(null);
      setActionAlert({
        type: 'success',
        message: `Job "${deletedTitle}" moved to Deleted.`
      });
      setTimeout(() => setActionAlert(null), 5000);
    } catch (error) {
      console.error('Failed to delete job:', error);
      setActionAlert({
        type: 'error',
        message: error.message || 'Failed to delete job. Please try again.'
      });
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadgeStyle = (status) => {
    const s = (status || 'active').toLowerCase();
    if (s === 'active') {
      return { background: '#d1fae5', color: '#065f46' };
    }
    if (s === 'closed') {
      return { background: '#fef3c7', color: '#92400e' };
    }
    return { background: '#fee2e2', color: '#991b1b' };
  };

  return (
    <RecruiterLayout>
      <section className="jd-table-section" style={{ width: '100%' }}>
        <div
          className="section-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '20px'
          }}
        >
          <h2 style={{ margin: 0 }}>My Created Jobs</h2>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['All', 'Active', 'Closed', 'Deleted'].map(filter => (
              <button
                key={filter}
                type="button"
                onClick={() => setStatusFilter(filter)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: '1px solid #E5E7EB',
                  background: statusFilter === filter ? '#4F46E5' : '#fff',
                  color: statusFilter === filter ? '#fff' : '#374151',
                  fontWeight: '600',
                  fontSize: '0.875rem',
                  cursor: 'pointer'
                }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {actionAlert && (
          <div className={`action-alert action-alert-${actionAlert.type}`}>
            <span className="action-alert-icon">{actionAlert.type === 'success' ? '✅' : '⚠'}</span>
            <span className="action-alert-text">{actionAlert.message}</span>
            <button
              type="button"
              className="action-alert-close"
              onClick={() => setActionAlert(null)}
            >
              ✕
            </button>
          </div>
        )}

        {loadingJobs && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            <div style={{ fontSize: '32px', marginBottom: '16px' }}>⏳</div>
            <div>Loading your created jobs...</div>
          </div>
        )}

        {fetchError && (
          <div style={{
            padding: '12px',
            marginBottom: '16px',
            background: '#f8d7da',
            border: '1px solid #f5c6cb',
            borderRadius: '8px',
            color: '#721c24'
          }}>
            ⚠ {fetchError}
          </div>
        )}

        {!loadingJobs && !fetchError && filteredJobs.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            <div style={{ fontSize: '32px', marginBottom: '16px' }}>📋</div>
            <div style={{ fontWeight: '600', marginBottom: '6px' }}>
              No {statusFilter === 'All' ? '' : `${statusFilter.toLowerCase()} `}jobs found
            </div>
          </div>
        )}

        {!loadingJobs && !fetchError && filteredJobs.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
            {filteredJobs.map(job => {
              const jobStatus = (job.status || 'active').toLowerCase();
              const skillList = job.skills
                ? job.skills.split(',').map(s => s.trim()).filter(Boolean)
                : [];
              const badgeStyle = getStatusBadgeStyle(jobStatus);

              return (
                <div
                  key={job.id}
                  style={{
                    border: '1px solid #e0e0e0',
                    borderRadius: '12px',
                    padding: '20px',
                    background: '#fafafa',
                    transition: 'all 0.3s',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}>
                      <div>
                        <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', color: '#333' }}>{job.title}</h3>
                        <div style={{ fontSize: '13px', color: '#666' }}>
                          <strong>Job ID:</strong> {job.id}
                        </div>
                      </div>
                      <span
                        style={{
                          ...badgeStyle,
                          padding: '4px 10px',
                          borderRadius: '999px',
                          fontSize: '12px',
                          fontWeight: '700',
                          textTransform: 'capitalize',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {jobStatus}
                      </span>
                    </div>

                    <div style={{ marginBottom: '14px' }}>
                      <div style={{ fontSize: '14px', color: '#555', marginBottom: '8px' }}>
                        <strong>Experience:</strong> {job.experience || 'Not specified'}
                      </div>

                      {skillList.length > 0 && (
                        <div style={{ marginBottom: '8px' }}>
                          <div style={{ fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '4px' }}>
                            Skills:
                          </div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                            {skillList.map((skill, idx) => (
                              <span
                                key={idx}
                                style={{
                                  fontSize: '12px',
                                  padding: '2px 8px',
                                  borderRadius: '6px',
                                  background: '#e0e7ff',
                                  color: '#3730a3',
                                  fontWeight: '500'
                                }}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {job.description && (
                        <div style={{ fontSize: '14px', color: '#555', marginTop: '8px', lineHeight: '1.4' }}>
                          {job.description.substring(0, 120)}{job.description.length > 120 ? '...' : ''}
                        </div>
                      )}
                    </div>
                  </div>

                  {jobStatus !== 'deleted' && (
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '8px', flexWrap: 'wrap' }}>
                      <select
                        value={jobStatus === 'closed' ? 'closed' : 'active'}
                        onChange={(e) => handleStatusChange(job, e.target.value)}
                        disabled={updatingJobId === job.id}
                        aria-label={`Status for ${job.title}`}
                        style={{
                          flex: 1,
                          minWidth: '105px',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: '1px solid #d1d5db',
                          background: jobStatus === 'active' ? '#ecfdf5' : '#fffbeb',
                          color: jobStatus === 'active' ? '#065f46' : '#92400e',
                          fontWeight: '600',
                          fontSize: '13px',
                          cursor: updatingJobId === job.id ? 'not-allowed' : 'pointer'
                        }}
                      >
                        <option value="active">Active</option>
                        <option value="closed">Closed</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleEditJob(job)}
                        style={{
                          padding: '9px 14px',
                          background: '#4F46E5',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '8px',
                          fontWeight: '600',
                          fontSize: '13px',
                          cursor: 'pointer'
                        }}
                      >
                        ✏️ Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteJob(job)}
                        style={{
                          padding: '9px 14px',
                          background: '#EF4444',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '8px',
                          fontWeight: '600',
                          fontSize: '13px',
                          cursor: 'pointer'
                        }}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Edit Job Modal */}
      {editingJob && (
        <div className="jd-modal-backdrop" onClick={handleCloseEdit}>
          <div className="jd-modal-content edit-modal" onClick={(e) => e.stopPropagation()}>
            <div className="jd-modal-header">
              <div className="modal-title-wrap">
                <span className="modal-icon">✏️</span>
                <div>
                  <h3>Edit Job</h3>
                  <span className="modal-job-id">Job ID: #{editingJob.id}</span>
                </div>
              </div>
              <button className="jd-modal-close" onClick={handleCloseEdit} title="Close">✕</button>
            </div>
            <form onSubmit={handleSaveEdit}>
              <div className="jd-modal-body">
                <div className="modal-form-group">
                  <label htmlFor="edit-title">Job Title *</label>
                  <input
                    type="text"
                    id="edit-title"
                    name="title"
                    value={editFormData.title}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
                <div className="modal-form-row">
                  <div className="modal-form-group">
                    <label htmlFor="edit-experience">Experience Required *</label>
                    <input
                      type="text"
                      id="edit-experience"
                      name="experience"
                      value={editFormData.experience}
                      onChange={handleEditInputChange}
                      placeholder="e.g., 2-4 years"
                      required
                    />
                  </div>
                  <div className="modal-form-group">
                    <label htmlFor="edit-status">Status</label>
                    <select
                      id="edit-status"
                      name="status"
                      value={editFormData.status}
                      onChange={handleEditInputChange}
                    >
                      <option value="active">Active</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                </div>
                <div className="modal-form-group">
                  <label htmlFor="edit-skills">Required Skills (comma separated) *</label>
                  <input
                    type="text"
                    id="edit-skills"
                    name="skills"
                    value={editFormData.skills}
                    onChange={handleEditInputChange}
                    placeholder="e.g., Python, React, SQL"
                    required
                  />
                </div>
                <div className="modal-form-group">
                  <label htmlFor="edit-description">Job Description *</label>
                  <textarea
                    id="edit-description"
                    name="description"
                    value={editFormData.description}
                    onChange={handleEditInputChange}
                    rows="6"
                    required
                  />
                </div>
              </div>
              <div className="jd-modal-footer">
                <button
                  type="button"
                  className="btn-modal-action btn-modal-secondary"
                  onClick={handleCloseEdit}
                  disabled={actionLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-modal-action btn-modal-primary"
                  disabled={actionLoading}
                >
                  {actionLoading ? 'Saving...' : '💾 Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingJob && (
        <div className="jd-modal-backdrop" onClick={handleCloseDelete}>
          <div className="jd-modal-content delete-modal" onClick={(e) => e.stopPropagation()}>
            <div className="jd-modal-header danger-header">
              <div className="modal-title-wrap">
                <span className="modal-icon">⚠️</span>
                <div>
                  <h3>Delete Job</h3>
                  <span className="modal-job-id">Job ID: #{deletingJob.id}</span>
                </div>
              </div>
              <button className="jd-modal-close" onClick={handleCloseDelete} title="Close">✕</button>
            </div>
            <div className="jd-modal-body">
              <div className="delete-warning-box">
                <p className="delete-confirm-text">
                  Are you sure you want to delete <strong>"{deletingJob.title}"</strong>?
                </p>
                <p className="delete-subtext">
                  This job will be moved to the Deleted filter and will no longer be visible to candidates.
                </p>
              </div>
            </div>
            <div className="jd-modal-footer">
              <button
                type="button"
                className="btn-modal-action btn-modal-secondary"
                onClick={handleCloseDelete}
                disabled={actionLoading}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-modal-action btn-modal-danger"
                onClick={handleConfirmDelete}
                disabled={actionLoading}
              >
                {actionLoading ? 'Deleting...' : '🗑️ Yes, Delete Job'}
              </button>
            </div>
          </div>
        </div>
      )}
    </RecruiterLayout>
  );
}

export default Jobs;
