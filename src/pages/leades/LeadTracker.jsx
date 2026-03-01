import React, { useEffect, useState } from "react";
import {
  useGetLeadsMutation,
  useLeadPriorityMutation,
  useLeadStatusMutation,
} from "../../features/UserSlice";
import "./LeadTracker.css";

const STATUSES = [
  { key: "new", label: "New" },
  { key: "contacted", label: "Intro Call" },
  { key: "qualified", label: "Qualified- GST TM rcvd" },
  { key: "pi_shared", label: "PI Shared" },
  { key: "sampling", label: "Sampling" },
  { key: "converted", label: "PO rcvd" },
  { key: "lost", label: "Lost" },
];

const PRIORITY_COLORS = {
  high: "priority-high",
  medium: "priority-medium",
  low: "priority-low",
};

const DEFAULT_PRIORITY = "medium";

export default function LeadTracker() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [getLeads, { isLoading: leadLoad }] = useGetLeadsMutation();
  const [leadStatus, { isLoading: leadstatLoad }] = useLeadStatusMutation();
  const [leadPriority, { isLoading: leadpriLoad }] = useLeadPriorityMutation();

  useEffect(() => {
    loadLeads();
  }, []);

  const filteredLeads = leads.filter((lead) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      (lead.company_name || "").toLowerCase().includes(term) ||
      (lead.owner || "").toLowerCase().includes(term) ||
      (lead.email || "").toLowerCase().includes(term) ||
      (lead.project_code || "").toLowerCase().includes(term) ||
      (lead.notes || "").toLowerCase().includes(term)
    );
  });

  const loadLeads = async () => {
    setLoading(true);
    try {
      console.log("📄 Loading leads...");
      //   const res = await axios.get(`${API_BASE}/leads/?skip=0&limit=100`, {
      //     headers: getAuthHeaders(),
      //   });
      const res = await getLeads();

      console.log("📦 API Response:", res.data);

      const leadData = res?.data?.data?.items || [];
      console.log("✅ Loaded", leadData.length, "leads");

      setLeads(
        leadData.map((lead) => ({
          ...lead,
          priority: lead.priority || DEFAULT_PRIORITY,
        })),
      );
    } catch (err) {
      console.error(
        "❌ Failed to load leads:",
        err.response?.data || err.message,
      );
    } finally {
      setLoading(false);
    }
  };

  const onDrop = async (leadId, newStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l)),
    );

    try {
      //   await axios.patch(
      //     `${API_BASE}/leads/${leadId}/status/`,
      //     { status: newStatus },
      //     { headers: getAuthHeaders() }
      //   );
      const res = await leadStatus({ id: leadId, status: newStatus });

      console.log("✅ Lead status updated successfully");
      window.dispatchEvent(new Event("leadsUpdated"));
    } catch (err) {
      console.error("❌ Failed to update status", err);
      loadLeads();
    }
  };

  const cyclePriority = async (leadId) => {
    const currentLead = leads.find((l) => l.id === leadId);
    if (!currentLead) return;

    const priorities = ["high", "medium", "low"];
    const currentIndex = priorities.indexOf(currentLead.priority);
    const nextIndex = (currentIndex + 1) % priorities.length;
    const newPriority = priorities[nextIndex];

    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, priority: newPriority } : l)),
    );

    try {
      //   await axios.patch(
      //     `${API_BASE}/leads/${leadId}/priority/`,
      //     { priority: newPriority },
      //     { headers: getAuthHeaders() },
      //   );
      const res = await leadPriority({ id: leadId, priority: newPriority });

      console.log(`✅ Lead ${leadId} priority updated to: ${newPriority}`);
    } catch (err) {
      console.error("❌ Failed to update priority", err);
      setLeads((prev) =>
        prev.map((l) =>
          l.id === leadId ? { ...l, priority: currentLead.priority } : l,
        ),
      );
    }
  };

  const handleDragStart = (event, leadId) => {
    event.dataTransfer.setData("leadId", String(leadId));
  };

  const handleDrop = (event, newStatus) => {
    event.preventDefault();
    const leadId = parseInt(event.dataTransfer.getData("leadId"), 10);
    if (leadId) {
      onDrop(leadId, newStatus);
    }
  };

  const allowDrop = (event) => event.preventDefault();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <div className="loading-text">Loading leads...</div>
      </div>
    );
  }

  return (
    <div className="lead-tracker">
      <div className="lead-tracker-header">
        <div>
          <h1>Lead Tracker</h1>
          <div className="lead-tracker-stats">
            Total: <strong>{filteredLeads.length}</strong> leads
            {searchTerm && ` (filtered from ${leads.length})`}
          </div>
        </div>
        <div className="lead-tracker-actions">
          <input
            type="text"
            className="lead-search-input"
            placeholder="Search by company, owner, project code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            onClick={loadLeads}
            disabled={loading}
            className="btn btn-primary h-10"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      <div className="columns max-h-[70vh] overflow-x-auto">
        {STATUSES.map((col) => {
          const columnLeads = filteredLeads.filter((l) => l.status === col.key);

          return (
            <div
              key={col.key}
              className="column min-w-[200px]"
              onDragOver={allowDrop}
              onDrop={(e) => handleDrop(e, col.key)}
            >
              <div className="column-header">
                <h3>{col.label}</h3>
                <div className="column-count">{columnLeads.length}</div>
              </div>

              <div className="column-body">
                {columnLeads.length === 0 ? (
                  <div className="column-empty">
                    <div className="empty-icon">📥</div>
                    Drop leads here
                  </div>
                ) : (
                  columnLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, lead.id)}
                      onClick={() => cyclePriority(lead.id)}
                      className={`cards ${PRIORITY_COLORS[lead.priority]}`}
                      title={`Click to change priority\nCompany: ${lead.company_name}`}
                    >
                      <div
                        className={`priority-dot priority-dot-${lead.priority}`}
                      ></div>

                      <div className="priority-label">
                        {lead.priority.toUpperCase()}
                      </div>

                      <div className="card-company">{lead.company_name}</div>

                      <div className="card-owner">{lead.owner}</div>

                      {lead.project_code && (
                        <div className="card-project-code">
                          🏷️ {lead.project_code}
                        </div>
                      )}

                      {lead.email && (
                        <div className="card-email" title={lead.email}>
                          📧 {lead.email}
                        </div>
                      )}

                      {lead.notes && (
                        <div className="card-notes">
                          {lead.notes.length > 80
                            ? lead.notes.slice(0, 80) + "..."
                            : lead.notes}
                        </div>
                      )}

                      <div className="card-hint">click to cycle priority</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
