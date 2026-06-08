<?php

namespace App\Console\Commands;
use App\Models\Ticket;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
#[Description('Command description')]
class ResetHighPriorityTickets extends Command
{
    protected $signature = 'tickets:reset-high';
   public function handle()
{
    $tickets = Ticket::where('priority', 'high')
        ->where('status', '!=', 'closed')
        ->where('updated_at', '<', now()->subHours(48))
        ->get();

    foreach ($tickets as $ticket) {
        $ticket->status = 'open';
        $ticket->save();
    }

    $this->info('High priority tickets reset to open');
}
}
