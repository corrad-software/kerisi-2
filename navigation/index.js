export default [
  {
    "header": "Utama",
    "description": "",
    "child": [
      {
        "title": "Dashboard",
        "path": "/dashboard",
        "icon": "ic:outline-dashboard",
        "child": [
          {
            "title": "Content Editor",
            "path": "/devtool/content-editor",
            "icon": "",
            "child": []
          }
        ],
        "meta": {}
      }
    ],
    "meta": {}
  },
  {
    "header": "New Header",
    "description": "New Description",
    "child": [
      {
        "title": "Setup",
        "path": "/setup",
        "icon": "",
        "child": [
          {
            "title": "Account Code",
            "path": "/accountcode",
            "icon": "",
            "child": []
          }
        ]
      }
    ],
    "meta": {}
  },
  {
    "header": "Pentadbiran",
    "description": "Urus aplikasi anda",
    "child": [
      {
        "title": "Penyunting Menu",
        "icon": "ci:menu-alt-03",
        "path": "/devtool/menu-editor",
        "child": []
      },
      {
        "title": "Urus Pengguna",
        "path": "/devtool/user-management",
        "icon": "ph:user-circle-gear",
        "child": [
          {
            "title": "Senarai Pengguna",
            "path": "/devtool/user-management/user",
            "icon": "",
            "child": []
          },
          {
            "title": "Senarai Peranan",
            "path": "/devtool/user-management/role",
            "icon": "",
            "child": []
          }
        ]
      },
      {
        "title": "Penyunting API",
        "path": "/devtool/api-editor",
        "icon": "material-symbols:api-rounded",
        "child": []
      },
      {
        "title": "Panduan Pembangun",
        "path": "/devtool/guide",
        "icon": "material-symbols:menu-book-rounded",
        "child": []
      }
    ],
    "meta": {
      "auth": {
        "role": [
          "Developer"
        ]
      }
    }
  }
]