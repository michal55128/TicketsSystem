import { useEffect, useState } from "react";
import { getTickets, changeStatus } from "../services/TicketServices";
import "./TicketList.css";

function TicketList({ refresh }) {
  const [tickets, setTickets] = useState([]);

  const loadTickets = async () => {
    const data = await getTickets();
    setTickets(data);
  };

  useEffect(() => {
    let active = true;

    const fetchTickets = async () => {
      const data = await getTickets();
      if (active) {
        setTickets(data);
      }
    };

    fetchTickets();

    return () => {
      active = false;
    };
  }, [refresh]);

  const updateTicket = async (id, field, value) => {
    await changeStatus(id, value);
    loadTickets();
  };

  return (
    <div className="ticket-container">
      <h2 className="title">Tickets</h2>

      <div className="grid">
        {tickets.map((ticket) => (
          <div className="card" key={ticket.id}>
            <h3>{ticket.title}</h3>

            <p className="desc">{ticket.description}</p>

            {/* STATUS */}
            <label>Status:</label>
            <select
              value={ticket.status}
              onChange={(e) =>
                updateTicket(ticket.id, "status", e.target.value)
              }
            >
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>

            {/* PRIORITY */}
            <label>Priority:</label>
            <select
              value={ticket.priority}
              onChange={(e) =>
                updateTicket(ticket.id, "priority", e.target.value)
              }
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TicketList;
