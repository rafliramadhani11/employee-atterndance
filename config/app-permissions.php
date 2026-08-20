<?php

return [
    'groups' => [
        [
            'category' => 'Hak Akses Super Admin',
            'description' => 'Akses penuh konfigurasi sistem, manajemen role, dan akun pengguna',
            'icon' => 'ShieldCheck',
            'permissions' => [
                [
                    'name' => 'role.manage',
                    'label' => 'Kelola Role & Hak Akses',
                    'description' => 'Membuat, mengedit, dan mengatur permission untuk seluruh role',
                ],
                [
                    'name' => 'user.manage',
                    'label' => 'Kelola Pengguna (Users)',
                    'description' => 'Menambah, mengubah akun login user, dan menetapkan role',
                ],
            ],
        ],

    ],
];
