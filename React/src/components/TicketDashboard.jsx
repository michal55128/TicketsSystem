import { useEffect, useState } from "react";
import {
  getTickets,
  createTicket,
  updateTicket,
  getUsers,
} from "../services/TicketServices";

import "./TicketDashboard.css";

function TicketDashboard() {
  const [tickets, setTickets] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [showStats, setShowStats] = useState(false);

  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    assigned_user_id: "",
  });

  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "open",
    priority: "low",
    assigned_user_id: "",
  });

  useEffect(() => {
    let active = true;

    const fetchData = async () => {
      const [ticketsData, usersData] = await Promise.all([
        getTickets(),
        getUsers(),
      ]);

      if (!active) {
        return;
      }

      setTickets(ticketsData);
      setUsers(usersData);
    };

    fetchData();

    return () => {
      active = false;
    };
  }, []);

  const loadTickets = async () => {
    const data = await getTickets();
    setTickets(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async () => {
    await createTicket({
      ...form,
      assigned_user_id: form.assigned_user_id || null,
    });

    setForm({
      title: "",
      description: "",
      status: "open",
      priority: "low",
      assigned_user_id: "",
    });

    loadTickets();
  };

  const handleEdit = (ticket) => {
    setEditingId(ticket.id);
    setEditData({
      title: ticket.title,
      description: ticket.description,
      status: ticket.status,
      priority: ticket.priority,
      assigned_user_id: ticket.assigned_user_id || "",
    });
  };

  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (id) => {
    try {
      await updateTicket(id, {
        title: editData.title,
        description: editData.description,
        status: editData.status,
        priority: editData.priority,
        assigned_user_id: editData.assigned_user_id || null,
      });

      setEditingId(null);
      setEditData({});
      loadTickets();
    } catch (err) {
      alert(err.message || "לא ניתן לבצע פעולה זו");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const filteredTickets = tickets.filter((t) => {
    return (
      (filters.status === "" || t.status === filters.status) &&
      (filters.priority === "" || t.priority === filters.priority) &&
      (filters.assigned_user_id === "" ||
        Number(t.assigned_user_id) === Number(filters.assigned_user_id))
    );
  });
  return (
    <div className="container">
      <div className="filterBar">
        <div className="filterBox">
          <label>Status</label>
          <select
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">All</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        <div className="filterBox">
          <label>Priority</label>
          <select
            onChange={(e) =>
              setFilters({ ...filters, priority: e.target.value })
            }
          >
            <option value="">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div className="filterBox">
          <label>Filter By User</label>

          <select
            value={filters.assigned_user_id}
            onChange={(e) =>
              setFilters({
                ...filters,
                assigned_user_id: e.target.value,
              })
            }
          >
            <option value="">All Users</option>

            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>

        <button onClick={() => setShowStats(!showStats)}>📊 Statistics</button>
      </div>

      {showStats && (
        <div className="statsBox">
          <p>Total: {tickets.length}</p>
          <p>Open: {tickets.filter((t) => t.status === "open").length}</p>
          <p>
            In Progress:{" "}
            {tickets.filter((t) => t.status === "in_progress").length}
          </p>
          <p>Closed: {tickets.filter((t) => t.status === "closed").length}</p>
        </div>
      )}

      <div className="topbar">
        <h3>➕ New Ticket</h3>

        <div className="form">
          <input
            name="title"
            placeholder="title"
            value={form.title}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="description"
            value={form.description}
            onChange={handleChange}
          />

          <select name="status" value={form.status} onChange={handleChange}>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>

          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <select
            name="assigned_user_id"
            value={form.assigned_user_id}
            onChange={handleChange}
          >
            <option value="">Not Assigned</option>

            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
          <button onClick={handleCreate}>Add</button>
        </div>
      </div>

      <div className="list">
        {filteredTickets.map((t) => (
          <div className="cardWide" key={t.id}>
            <div className="mainRow">
              <span className={`badge ${t.status}`}>{t.status}</span>
              {editingId === t.id ? (
                <input
                  name="title"
                  value={editData.title}
                  onChange={handleEditChange}
                />
              ) : (
                <>
                  <h3>{t.title}</h3>
                  <p>
                    {t.assigned_user_id
                      ? users.find((u) => u.id === t.assigned_user_id)?.name
                      : "Not Assigned"}
                  </p>
                </>
              )}
            </div>

            {editingId === t.id ? (
              <textarea
                name="description"
                value={editData.description}
                onChange={handleEditChange}
              />
            ) : (
              <p>{t.description}</p>
            )}

            <div className="infoRow">
              {editingId === t.id ? (
                <>
                  <select
                    name="status"
                    value={editData.status}
                    onChange={handleEditChange}
                  >
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="closed">Closed</option>
                  </select>

                  <select
                    name="priority"
                    value={editData.priority}
                    onChange={handleEditChange}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                  <select
                    name="assigned_user_id"
                    value={editData.assigned_user_id || ""}
                    onChange={handleEditChange}
                  >
                    <option value="">Not Assigned</option>

                    {users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name}
                      </option>
                    ))}
                  </select>
                </>
              ) : (
                <>
                  <span>Status: {t.status}</span>
                  <span>Priority: {t.priority}</span>
                </>
              )}
            </div>

            <div className="dateRow">
              <small>
                <strong>Created:</strong>{" "}
                {new Date(t.created_at).toLocaleString()}
              </small>

              <small>
                <strong>Last Updated:</strong>{" "}
                {new Date(t.updated_at).toLocaleString()}
              </small>
            </div>

            <div className="actions">
              {editingId === t.id ? (
                <>
                  <button onClick={() => handleSave(t.id)}>Save</button>

                  <button onClick={handleCancel}>Cancel</button>
                </>
              ) : (
                <button onClick={() => handleEdit(t)}>Edit</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TicketDashboard;