<?php

use App\Models\AuditLog;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

if(!function_exists('storeLog')) {
    function storeLog($action) {
        $auth = auth()->id();
        if ($auth) {
            $userId = $auth;
        } else {
            $userId = null;
        }
        try {
            $log = new AuditLog();
            $log->user_id = $userId;
            $log->ip_address = request()->ip();
            $log->url = request()->fullUrl();
            $log->method = request()->method();
            $log->action = $action;
            $log->save();
            return true;

        } catch(\Exception $e) {
            \Log::error('Store Log Error : ' . $e->getMessage());
            return false;
        }
    }
}



