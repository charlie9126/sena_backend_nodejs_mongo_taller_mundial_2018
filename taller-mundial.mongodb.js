use("mundial2018");

// Consultas de verificación
db.matches.find();
db.matches.countDocuments();
db.players.findOne({ team: "Colombia", playerNumber: 10 });

// Corrección: fecha del partido England quedó en 1970 (hora inválida "T6:00")
// db.matches.updateOne(
//   { _id: ObjectId("6b173a16eca0a6a772a5cbd5") },
//   { $set: { date: new Date("2018-08-20T18:00:00.000Z") } }
// );

// Limpieza: partidos England duplicados por ejecutar el archivo completo
// db.matches.deleteMany({
//   _id: { $in: [ObjectId("6b173b2107cadac46b968431"), ObjectId("6b173a51448813b9d1c5dda0")] }
// });
