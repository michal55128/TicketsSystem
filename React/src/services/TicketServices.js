const API_URL = "http://127.0.0.1:8000/api/tickets";

export const getTickets = async () => {
    const response = await fetch(API_URL);
    return response.json();
};

export const createTicket = async (ticket) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(ticket),
    });

    return response.json();
};

export const changeStatus = async (id, status) => {
    const response = await fetch(`${API_URL}/${id}/status`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
    });

    return response.json();
};


export const updateTicket = async (id, ticket) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(ticket),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
};



export const getUsers = async () => {
    const response = await fetch(
        "http://127.0.0.1:8000/api/users"
    );

    return response.json();
};



