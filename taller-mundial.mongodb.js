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
//      ya que como texto no se comparan ni ordenan correctamente.
//
//   3. birthDate y date guardados como tipo Date.
//      Por qué: para poder hacer comparaciones y ordenamientos,
//      ya que como texto no se comparan ni ordenan correctamente.
//
//
//   4. Confederación y club como texto dentro del documento.
//      Por qué: Porque en este taller del club y la confederación solo se necesita su nombre,
//      ninguna tarea pide más datos de ellos, así que crear otra colección seria ineficiente.
//
db.createCollection("players");
db.createCollection("teams");
db.createCollection("matches");
// ============================================================
// TAREA 2: Datos de prueba (Colombia y Japón)
// ============================================================
// Los datos se prepararon en Excel (TablaProblema1_limpia.xlsx) y se registran
// con los siguientes scripts. También se pueden importar con Compass desde:
//   - data/players.csv  → colección players (46 jugadores)
//   - data/teams.csv    → colección teams   (2 equipos)
//   - data/matches.csv  → colección matches (1 partido)
// Equipos
db.teams.insertMany([
  {
    _id: 5,
    abbreviation: "col",
    country: "Colombia",
    confederation: "CONMEBOL",
  },
  { _id: 15, abbreviation: "jpn", country: "Japan", confederation: "AFC" },
]);

// Partidos
db.matches.insertMany([
  {
    team1: "Colombia",
    team2: "Japan",
    date: new Date("2018-07-11T12:00:00.000Z"),
  },
]);

// Jugadores (23 de Colombia y 23 de Japón)
db.players.insertMany([
  {
    team: "Colombia",
    playerNumber: 1,
    position: "GK",
    playerName: "OSPINA David",
    birthDate: new Date("1988-08-31"),
    shirtName: "OSPINA",
    club: "Arsenal FC (ENG)",
    height: 183,
    weight: 80,
  },
  {
    team: "Colombia",
    playerNumber: 2,
    position: "CB",
    playerName: "ZAPATA Cristian",
    birthDate: new Date("1986-09-30"),
    shirtName: "C. ZAPATA",
    club: "AC Milan (ITA)",
    height: 187,
    weight: 82,
  },
  {
    team: "Colombia",
    playerNumber: 3,
    position: "CB",
    playerName: "MURILLO Oscar",
    birthDate: new Date("1988-04-18"),
    shirtName: "O. MURILLO",
    club: "CF Pachuca (MEX)",
    height: 184,
    weight: 80,
  },
  {
    team: "Colombia",
    playerNumber: 4,
    position: "CB",
    playerName: "ARIAS Santiago",
    birthDate: new Date("1992-01-13"),
    shirtName: "ARIAS",
    club: "PSV Eindhoven (NED)",
    height: 177,
    weight: 71,
  },
  {
    team: "Colombia",
    playerNumber: 5,
    position: "CM",
    playerName: "BARRIOS Wilmar",
    birthDate: new Date("1993-10-16"),
    shirtName: "BARRIOS",
    club: "CA Boca Juniors (ARG)",
    height: 178,
    weight: 74,
  },
  {
    team: "Colombia",
    playerNumber: 6,
    position: "CM",
    playerName: "SANCHEZ Carlos",
    birthDate: new Date("1986-02-06"),
    shirtName: "C. SANCHEZ",
    club: "RCD Espanyol (ESP)",
    height: 182,
    weight: 82,
  },
  {
    team: "Colombia",
    playerNumber: 7,
    position: "CF",
    playerName: "BACCA Carlos",
    birthDate: new Date("1986-09-08"),
    shirtName: "BACCA",
    club: "Villarreal CF (ESP)",
    height: 181,
    weight: 77,
  },
  {
    team: "Colombia",
    playerNumber: 8,
    position: "CM",
    playerName: "AGUILAR Abel",
    birthDate: new Date("1985-01-06"),
    shirtName: "AGUILAR T.",
    club: "AC Deportivo Cali (COL)",
    height: 185,
    weight: 82,
  },
  {
    team: "Colombia",
    playerNumber: 9,
    position: "CF",
    playerName: "FALCAO Radamel",
    birthDate: new Date("1986-02-10"),
    shirtName: "FALCAO",
    club: "AS Monaco (FRA)",
    height: 177,
    weight: 72,
  },
  {
    team: "Colombia",
    playerNumber: 10,
    position: "CM",
    playerName: "RODRIGUEZ James",
    birthDate: new Date("1991-07-12"),
    shirtName: "JAMES",
    club: "FC Bayern München (GER)",
    height: 180,
    weight: 75,
  },
  {
    team: "Colombia",
    playerNumber: 11,
    position: "CM",
    playerName: "CUADRADO Juan",
    birthDate: new Date("1988-05-26"),
    shirtName: "CUADRADO",
    club: "Juventus FC (ITA)",
    height: 179,
    weight: 72,
  },
  {
    team: "Colombia",
    playerNumber: 12,
    position: "GK",
    playerName: "VARGAS Camilo",
    birthDate: new Date("1989-03-09"),
    shirtName: "C. VARGAS",
    club: "AC Deportivo Cali (COL)",
    height: 185,
    weight: 80,
  },
  {
    team: "Colombia",
    playerNumber: 13,
    position: "CB",
    playerName: "MINA Yerry",
    birthDate: new Date("1994-09-23"),
    shirtName: "Y. MINA",
    club: "FC Barcelona (ESP)",
    height: 194,
    weight: 95,
  },
  {
    team: "Colombia",
    playerNumber: 14,
    position: "CF",
    playerName: "MURIEL Luis",
    birthDate: new Date("1991-04-16"),
    shirtName: "L. MURIEL",
    club: "Sevilla FC (ESP)",
    height: 178,
    weight: 79,
  },
  {
    team: "Colombia",
    playerNumber: 15,
    position: "CM",
    playerName: "URIBE Mateus",
    birthDate: new Date("1991-03-21"),
    shirtName: "M. URIBE",
    club: "Club América (MEX)",
    height: 182,
    weight: 71,
  },
  {
    team: "Colombia",
    playerNumber: 16,
    position: "CM",
    playerName: "LERMA Jefferson",
    birthDate: new Date("1994-10-25"),
    shirtName: "J. LERMA",
    club: "Levante UD (ESP)",
    height: 179,
    weight: 70,
  },
  {
    team: "Colombia",
    playerNumber: 17,
    position: "CB",
    playerName: "MOJICA Johan",
    birthDate: new Date("1992-08-21"),
    shirtName: "J. MOJICA",
    club: "Girona FC (ESP)",
    height: 185,
    weight: 66,
  },
  {
    team: "Colombia",
    playerNumber: 18,
    position: "CB",
    playerName: "FABRA Frank",
    birthDate: new Date("1991-02-22"),
    shirtName: "FABRA",
    club: "CA Boca Juniors (ARG)",
    height: 172,
    weight: 72,
  },
  {
    team: "Colombia",
    playerNumber: 19,
    position: "CF",
    playerName: "BORJA Miguel",
    birthDate: new Date("1993-01-26"),
    shirtName: "M. BORJA",
    club: "SE Palmeiras (BRA)",
    height: 183,
    weight: 74,
  },
  {
    team: "Colombia",
    playerNumber: 20,
    position: "CM",
    playerName: "QUINTERO Juan",
    birthDate: new Date("1993-01-18"),
    shirtName: "J. QUINTERO",
    club: "CA River Plate (ARG)",
    height: 169,
    weight: 64,
  },
  {
    team: "Colombia",
    playerNumber: 21,
    position: "CF",
    playerName: "IZQUIERDO Jose",
    birthDate: new Date("1992-07-07"),
    shirtName: "IZQUIERDO",
    club: "Brighton & Hove Albion FC (ENG)",
    height: 171,
    weight: 73,
  },
  {
    team: "Colombia",
    playerNumber: 22,
    position: "GK",
    playerName: "CUADRADO Jose",
    birthDate: new Date("1985-06-01"),
    shirtName: "J.F. CUADRADO",
    club: "CD Once Caldas (COL)",
    height: 180,
    weight: 80,
  },
  {
    team: "Colombia",
    playerNumber: 23,
    position: "CB",
    playerName: "SANCHEZ Davinson",
    birthDate: new Date("1996-06-12"),
    shirtName: "D. SANCHEZ",
    club: "Tottenham Hotspur FC (ENG)",
    height: 187,
    weight: 81,
  },
  {
    team: "Japan",
    playerNumber: 1,
    position: "GK",
    playerName: "KAWASHIMA Eiji",
    birthDate: new Date("1983-03-20"),
    shirtName: "KAWASHIMA",
    club: "FC Metz (FRA)",
    height: 185,
    weight: 74,
  },
  {
    team: "Japan",
    playerNumber: 2,
    position: "CB",
    playerName: "UEDA Naomichi",
    birthDate: new Date("1994-10-24"),
    shirtName: "UEDA",
    club: "Kashima Antlers (JPN)",
    height: 186,
    weight: 79,
  },
  {
    team: "Japan",
    playerNumber: 3,
    position: "CB",
    playerName: "SHOJI Gen",
    birthDate: new Date("1992-12-11"),
    shirtName: "SHOJI",
    club: "Kashima Antlers (JPN)",
    height: 182,
    weight: 74,
  },
  {
    team: "Japan",
    playerNumber: 4,
    position: "CM",
    playerName: "HONDA Keisuke",
    birthDate: new Date("1986-06-13"),
    shirtName: "HONDA",
    club: "CF Pachuca (MEX)",
    height: 182,
    weight: 74,
  },
  {
    team: "Japan",
    playerNumber: 5,
    position: "CB",
    playerName: "NAGATOMO Yuto",
    birthDate: new Date("1986-09-12"),
    shirtName: "NAGATOMO",
    club: "Galatasaray SK (TUR)",
    height: 170,
    weight: 68,
  },
  {
    team: "Japan",
    playerNumber: 6,
    position: "CB",
    playerName: "ENDO Wataru",
    birthDate: new Date("1993-02-09"),
    shirtName: "ENDO",
    club: "Urawa Reds (JPN)",
    height: 178,
    weight: 75,
  },
  {
    team: "Japan",
    playerNumber: 7,
    position: "CM",
    playerName: "SHIBASAKI Gaku",
    birthDate: new Date("1992-05-28"),
    shirtName: "SHIBASAKI",
    club: "Getafe CF (ESP)",
    height: 175,
    weight: 64,
  },
  {
    team: "Japan",
    playerNumber: 8,
    position: "CM",
    playerName: "HARAGUCHI Genki",
    birthDate: new Date("1991-05-09"),
    shirtName: "HARAGUCHI",
    club: "Fortuna Düsseldorf (GER)",
    height: 178,
    weight: 68,
  },
  {
    team: "Japan",
    playerNumber: 9,
    position: "CF",
    playerName: "OKAZAKI Shinji",
    birthDate: new Date("1986-04-16"),
    shirtName: "OKAZAKI",
    club: "Leicester City FC (ENG)",
    height: 174,
    weight: 70,
  },
  {
    team: "Japan",
    playerNumber: 10,
    position: "CM",
    playerName: "KAGAWA Shinji",
    birthDate: new Date("1989-03-17"),
    shirtName: "KAGAWA",
    club: "Borussia Dortmund (GER)",
    height: 175,
    weight: 68,
  },
  {
    team: "Japan",
    playerNumber: 11,
    position: "CM",
    playerName: "USAMI Takashi",
    birthDate: new Date("1992-05-06"),
    shirtName: "USAMI",
    club: "Fortuna Düsseldorf (GER)",
    height: 178,
    weight: 72,
  },
  {
    team: "Japan",
    playerNumber: 12,
    position: "GK",
    playerName: "HIGASHIGUCHI Masaaki",
    birthDate: new Date("1986-05-12"),
    shirtName: "HIGASHIGUCHI",
    club: "Gamba Osaka (JPN)",
    height: 184,
    weight: 78,
  },
  {
    team: "Japan",
    playerNumber: 13,
    position: "CF",
    playerName: "MUTO Yoshinori",
    birthDate: new Date("1992-07-15"),
    shirtName: "MUTO",
    club: "FSV Mainz 05 (GER)",
    height: 179,
    weight: 72,
  },
  {
    team: "Japan",
    playerNumber: 14,
    position: "CM",
    playerName: "INUI Takashi",
    birthDate: new Date("1988-06-02"),
    shirtName: "INUI",
    club: "SD Eibar (ESP)",
    height: 169,
    weight: 59,
  },
  {
    team: "Japan",
    playerNumber: 15,
    position: "CF",
    playerName: "OSAKO Yuya",
    birthDate: new Date("1990-05-18"),
    shirtName: "OSAKO",
    club: "1. FC Köln (GER)",
    height: 182,
    weight: 71,
  },
  {
    team: "Japan",
    playerNumber: 16,
    position: "CM",
    playerName: "YAMAGUCHI Hotaru",
    birthDate: new Date("1990-10-06"),
    shirtName: "YAMAGUCHI",
    club: "Cerezo Osaka (JPN)",
    height: 173,
    weight: 72,
  },
  {
    team: "Japan",
    playerNumber: 17,
    position: "CM",
    playerName: "HASEBE Makoto",
    birthDate: new Date("1984-01-18"),
    shirtName: "HASEBE",
    club: "Eintracht Frankfurt (GER)",
    height: 180,
    weight: 72,
  },
  {
    team: "Japan",
    playerNumber: 18,
    position: "CM",
    playerName: "OSHIMA Ryota",
    birthDate: new Date("1993-01-23"),
    shirtName: "OHSHIMA",
    club: "Kawasaki Frontale (JPN)",
    height: 168,
    weight: 64,
  },
  {
    team: "Japan",
    playerNumber: 19,
    position: "CB",
    playerName: "SAKAI Hiroki",
    birthDate: new Date("1990-04-12"),
    shirtName: "H. SAKAI",
    club: "Olympique Marseille (FRA)",
    height: 183,
    weight: 70,
  },
  {
    team: "Japan",
    playerNumber: 20,
    position: "CB",
    playerName: "MAKINO Tomoaki",
    birthDate: new Date("1987-05-11"),
    shirtName: "MAKINO",
    club: "Urawa Reds (JPN)",
    height: 182,
    weight: 77,
  },
  {
    team: "Japan",
    playerNumber: 21,
    position: "CB",
    playerName: "SAKAI Gotoku",
    birthDate: new Date("1991-03-14"),
    shirtName: "G. SAKAI",
    club: "Hamburger SV (GER)",
    height: 176,
    weight: 74,
  },
  {
    team: "Japan",
    playerNumber: 22,
    position: "CB",
    playerName: "YOSHIDA Maya",
    birthDate: new Date("1988-08-24"),
    shirtName: "YOSHIDA",
    club: "Southampton FC (ENG)",
    height: 189,
    weight: 78,
  },
  {
    team: "Japan",
    playerNumber: 23,
    position: "GK",
    playerName: "NAKAMURA Kosuke",
    birthDate: new Date("1995-02-27"),
    shirtName: "NAKAMURA",
    club: "Kashiwa Reysol (JPN)",
    height: 184,
    weight: 72,
  },
]);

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
