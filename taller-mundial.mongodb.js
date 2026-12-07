use("mundial2018");

// TAREA 3: Actualizar a James Rodríguez
// Antes:   shirtName "JAMES",      club "FC Bayern München (GER)"
// Después: shirtName "RODRÍGUEZ",  club "Real Madrid CF (ESP)"
db.players.updateOne(
  { shirtName: "JAMES" },
  { $set: { shirtName: "RODRÍGUEZ", club: "Real Madrid CF (ESP)" } },
);
