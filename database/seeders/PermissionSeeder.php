<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        $groups = config('app-permissions.groups', []);
        $allPermissions = [];

        foreach ($groups as $group) {
            foreach ($group['permissions'] as $permissionData) {
                $permission = Permission::firstOrCreate([
                    'name' => $permissionData['name'],
                    'guard_name' => 'web',
                ]);

                $allPermissions[] = $permission->name;
            }
        }

        $superAdminRole = Role::firstOrCreate([
            'name' => 'super_admin',
            'guard_name' => 'web',
        ]);
        $superAdminRole->syncPermissions($allPermissions);
    }
}
