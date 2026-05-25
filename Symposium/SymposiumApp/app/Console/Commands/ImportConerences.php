<?php

namespace App\Console\Commands;

use App\Services\CallingAllPapers;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('app:import-conerences')]
#[Description('Command description')]
class ImportConerences extends Command
{
    /**
     * Execute the console command.
     */
    protected $signature = 'csps:import';
    protected $description = 'command description';
    public function handle(CallingAllPapers $cfps)
    {
        dd($cfps->conferences()['cfps']);
    }

    public function importorUpdateConference(array $conference)
    {
        Conference::updateOrCreate(
            ['callingallpapers_id' => $conference['_rel']['cfp_uri']],
            [
                'name' => $conference
            ]
        )
    }
}
