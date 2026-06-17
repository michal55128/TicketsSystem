<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use Illuminate\Http\Request;

class TicketController extends Controller
{
    public function store(Request $request)
    {
        $ticket = Ticket::create([
            'title' => $request->title,
            'description' => $request->description,
            'status' => 'open',
            'priority' => $request->priority,
            'assigned_user_id' => $request->assigned_user_id,
        ]);

        return response()->json($ticket);
    }



public function update(Request $request, $id)
{
    $ticket = Ticket::findOrFail($id);

    $assignedUser = $request->assigned_user_id ?: null;

    if ($request->status === 'closed' && !$assignedUser) {
        return response()->json([
            'message' => 'לא ניתן לסגור טיקט בלי משתמש משויך'
        ], 400);
    }

    $ticket->update([
        'title' => $request->title,
        'description' => $request->description,
        'status' => $request->status,
        'priority' => $request->priority,
        'assigned_user_id' => $assignedUser,
    ]);

    return response()->json($ticket);
}

  public function changeStatus(Request $request, $id)
{
    $ticket = Ticket::findOrFail($id);

    if ($request->status === 'closed' && !$ticket->assigned_user_id) {
        return response()->json([
            'message' => 'לא ניתן לסגור טיקט בלי משתמש משויך'
        ], 400);
    }

    $ticket->status = $request->status;
    $ticket->save();

    return response()->json($ticket);
}


    public function assignUser(Request $request, $id)
    {
        $ticket = Ticket::findOrFail($id);
        $ticket->assigned_user_id = $request->assigned_user_id;
        $ticket->save();

        return response()->json($ticket);
    }

    public function search(Request $request)
{
    $tickets = Ticket::where('assigned_user_id', $request->assigned_user_id)
        ->where('status', $request->status)
        ->orderBy('created_at', 'desc')
        ->get();

    return response()->json($tickets);
}

public function getOpenTickets()
{
    return Ticket::where('status', 'open')->get();
}


public function statistics()
{
    return response()->json([
        'total_tickets' => Ticket::count(),
        'open_tickets' => Ticket::where('status', 'open')->count(),
        'in_progress_tickets' => Ticket::where('status', 'in_progress')->count(),
        'closed_tickets' => Ticket::where('status', 'closed')->count(),
        'high_priority_tickets' => Ticket::where('priority', 'high')->count(),
    ]);
}
    public function index(Request $request)
    {
        $query = Ticket::query();

        if ($request->status) {
            $query->where('status', $request->status);
        }

        if ($request->priority) {
            $query->where('priority', $request->priority);
        }

        if ($request->assigned_user_id) {
            $query->where('assigned_user_id', $request->assigned_user_id);
        }

        if ($request->sort_by) {
            $query->orderBy($request->sort_by, $request->sort_direction ?? 'asc');
        }

        return response()->json($query->get());
    }
}


