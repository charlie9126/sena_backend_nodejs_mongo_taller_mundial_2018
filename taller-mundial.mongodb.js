use("mundial2018");

// ============================================================
// TAREA 1: Modelo de datos no relacional
// ============================================================
// Colecciones:
//   - players (jugadores): team, playerNumber, position, playerName,
//     birthDate, shirtName, club, height, weight
//   - teams (equipos): _id, abbreviation, country, confederation
//   - matches (partidos): team1, team2, date
//
// Decisiones de diseño:
//   1. Jugadores en una colección aparte (no dentro del equipo).
//      Por qué: Esto para facilitar la busqueda de jugadores,
//      si estuvieran dentro del equipo, se tendria que hacer un
//      recorrido de todos los equipos para encontrar un jugador,
//    y si se tiene una coleccion aparte de jugadores,
//    se puede buscar directamente en la coleccion de jugadores
//
//
//   2. height, weight y playerNumber guardados como números.
//      Por qué: para poder hacer comparaciones y ordenamientos,
//       y se pueden hacer comparaciones y ordenamientos, ya que si fueran texto no se podrian
//       comparar ni ordenar correctamente
//
//
//   3. birthDate y date guardados como tipo Date.
//      Por qué: para poder hacer comparaciones y ordenamientos,
//      y se pueden hacer comparaciones y ordenamientos, ya que si fuera texto no se
//      podrian comparar ni ordenar correctamente
//
//
//   4. Confederación y club como texto dentro del documento.
//      Por qué: Porque en este taller del club y la confederación solo se necesita su nombre,
//      ninguna tarea pide más datos de ellos, así que crear otra colección seria ineficiente.
//

// ============================================================
// TAREA 2: Datos de prueba (Colombia y Japón)
// ============================================================
// Los datos se prepararon en Excel (TablaProblema1_limpia.xlsx)
// y se importaron con MongoDB Compass (Import data → CSV):
//   - data/players.csv  → colección players (46 jugadores)
//   - data/teams.csv    → colección teams   (2 equipos)
//   - data/matches.csv  → colección matches (1 partido)
// El campo date de matches se convirtió de texto a fecha con:
db.matches.updateMany({}, [{ $set: { date: { $toDate: "$date" } } }]);

// TAREA 3: Actualizar a James Rodríguez
// Antes:   shirtName "JAMES",      club "FC Bayern München (GER)"
// Después: shirtName "RODRÍGUEZ",  club "Real Madrid CF (ESP)"
db.players.updateOne(
  { shirtName: "JAMES" },
  { $set: { shirtName: "RODRÍGUEZ", club: "Real Madrid CF (ESP)" } },
);

// TAREA 4: Insertar partido Colombia vs England (20/08/18 6:00 p. m.)
db.matches.insertOne({
  team1: "Colombia",
  team2: "England",
  date: new Date("2018-08-20T18:00:00.000Z"),
});

// TAREA 5: Actualizar hora del partido Poland vs Colombia
// Antes:   26/07/18 6:00 p. m.
// Después: 26/07/18 7:30 p. m.
// El partido no estaba en los datos de prueba, así que primero se registra.

// Paso 1: registrar el partido (Antes)
db.matches.insertOne({
  team1: "Poland",
  team2: "Colombia",
  date: new Date("2018-07-26T18:00:00.000Z"),
});

// Paso 2: actualizar la hora (Después)
db.matches.updateOne(
  { team1: "Poland", team2: "Colombia" },
  { $set: { date: new Date("2018-07-26T19:30:00.000Z") } },
);

// TAREA 6: Eliminar el partido registrado en la Tarea 4 (Colombia vs England)
db.matches.deleteOne({ team1: "Colombia", team2: "England" });

// TAREA 7: Jugadores de Japón (nombre, fecha de nacimiento, posición y club)
db.players.find(
  { team: "Japan" },
  { _id: 0, playerName: 1, birthDate: 1, position: 1, club: 1 },
);

// TAREA 8: Jugadores con estatura menor a 170
db.players.find({ height: { $lt: 170 } });

// TAREA 9: Todos los partidos registrados
db.matches.find();

// TAREA 10: El o los jugadores más altos
// Paso 1: averiguar la estatura máxima → 194 (MINA Yerry)
db.players.find().sort({ height: -1 }).limit(1);
// Paso 2: traer TODOS los que miden eso (cubre el caso de empate)
db.players.find({ height: 194 });
