<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    public function index()
    {
        $roles = Role::all();

        return Inertia::render('app/role/index', compact('roles'));
    }

    public function create()
    {
        $permissions = Permission::all();

        return Inertia::render('app/role/create', compact('permissions'));
    }

    public function store(Request $request)
    {
        dd($request);
    }
}
