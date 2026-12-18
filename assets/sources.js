/* ===== dubbed-episode data — the only file that changes when the harvest JSON lands =====
   shape (main's): { "episodes": [ { "number": 1, "page": "<watch page>",
                                     "servers": [ {"name":"mixdrop","embed":"https://…","status":"ok","frameable":true} ] } ] }
   rule: servers are rendered in array order; the first one with frameable !== false is the default.
   episodes missing here stay visible as "لسه منزلتش". */
window.SERIES = {
  "episodes": [
    {
      "number": 1,
      "page": "https://mixdrop.st/e/nl0vogwefmlm9e",
      "servers": [
        {"name": "mixdrop", "embed": "https://mixdrop.st/e/nl0vogwefmlm9e", "status": "ok", "frameable": true},
        {"name": "v", "embed": "https://v.vidsp.net/embed-6eoatykcn7wp.html", "status": "ok", "frameable": true},
        {"name": "vidaraa", "embed": "https://vidaraa.cc/e/vrWbdfH1Iz5Ax", "status": "ok", "frameable": true},
        {"name": "vidsonic", "embed": "https://vidsonic.net/e/3qb9vmsk7xb1", "status": "ok", "frameable": true}
      ]
    }
  ]
};
