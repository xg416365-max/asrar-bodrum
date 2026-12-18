/* ===== dubbed-episode data — the only file that changes when the harvest JSON lands =====
   shape: { "episodes": [ { "number": 1, "page": "<watch page>",
                           "servers": [ {"name":"vidsonic","embed":"https://…","status":"ok","frameable":true} ] } ] }
   render rule: only frameable servers are shown, in array order, first one is the default.
   episode 1 order per main: vidsonic first (it actually plays), mixdrop second (gated but plays).
   v.vidsp.net answers "Embeds disabled2" and vidaraa.cc renders a black box — dropped until working URLs exist. */
window.SERIES = {
  "episodes": [
    {
      "number": 1,
      "page": "https://mixdrop.st/e/nl0vogwefmlm9e",
      "servers": [
        {"name": "vidsonic", "embed": "https://vidsonic.net/e/3qb9vmsk7xb1", "status": "ok", "frameable": true},
        {"name": "mixdrop", "embed": "https://mixdrop.st/e/nl0vogwefmlm9e", "status": "ok", "frameable": true}
      ]
    }
  ]
};
