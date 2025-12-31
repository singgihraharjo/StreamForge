<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

use App\Models\StreamConfig;

class StudioController extends Controller
{
    /**
     * Display the Studio Mixer interface.
     */
    public function index()
    {
        $user = Auth::user();
        
        // Fetch or Create default config for this user
        $config = StreamConfig::firstOrCreate(
            ['user_id' => $user->id],
            [
                'rtmp_url' => 'rtmp://a.rtmp.youtube.com/live2',
                'stream_key' => '',
                'layout_settings' => [
                    'active_scene' => 'Scene 1',
                    'scenes' => [
                        'Scene 1' => ['cam' => true, 'screen' => false, 'lowerThird' => false],
                        'Scene 2' => ['cam' => false, 'screen' => true, 'lowerThird' => true],
                        'Scene 3' => ['cam' => true, 'screen' => false, 'lowerThird' => true],
                    ]
                ]
            ]
        );
        
        // Pass data to View (M -> V)
        $initialConfig = [
            'rtmp_url' => $config->rtmp_url,
            'stream_key' => $config->stream_key,
            'layout_settings' => $config->layout_settings,
            'user_name' => $user->name
        ];

        return view('studio.index', compact('initialConfig'));
    }

    /**
     * API to update Stream Configuration
     */
    public function updateConfig(Request $request)
    {
        $request->validate([
            'rtmp_url' => 'nullable|string',
            'stream_key' => 'nullable|string',
            'layout_settings' => 'nullable|array'
        ]);

        $config = StreamConfig::updateOrCreate(
            ['user_id' => Auth::id()],
            $request->only(['rtmp_url', 'stream_key', 'layout_settings'])
        );

        return response()->json(['success' => true, 'config' => $config]);
    }
}
