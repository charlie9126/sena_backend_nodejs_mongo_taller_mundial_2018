use("mundial2018");

// TAREA 3: Actualizar a James Rodríguez
// Antes:   shirtName "JAMES",      club "FC Bayern München (GER)"
// Después: shirtName "RODRÍGUEZ",  club "Real Madrid CF (ESP)"
db.players.updateOne(
  { shirtName: "JAMES" },
  { $set: { shirtName: "RODRÍGUEZ", club: "Real Madrid CF (ESP)" } },
);

db.matches.find(); // todos
db.matches.countDocuments(); // cuántos hay
db.matches.findOne();

db.matches.insertOne({
  team1: "Colombia",
  team2: "England",
  date: new Date("2018-08-20T06:00:00.000Z"),
});

db.matches.find();

db.matches.updateOne(
  { _id: ObjectId("6b173a16eca0a6a772a5cbd5") },
  { $set: { date: new Date("2018-08-20T18:00:00.000Z") } },
);
