
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static(path.join(__dirname, "public")));
const PORT = process.env.PORT || 3000;

const questions = [{"q": "¿Qué significa estar en riesgo de exclusión social?", "a": ["No tener amigos.", "Tener dificultades para acceder a derechos y oportunidades básicas.", "No tener estudios universitarios.", "Vivir siempre en soledad."], "c": 1, "why": "La exclusión social implica barreras para acceder a derechos, recursos y oportunidades."}, {"q": "¿Cuál de estas situaciones puede provocar exclusión social?", "a": ["Tener una vivienda estable.", "Tener acceso a la sanidad.", "Sufrir desempleo de larga duración.", "Tener una red de apoyo familiar."], "c": 2, "why": "El desempleo prolongado puede reducir los ingresos, la estabilidad y las oportunidades."}, {"q": "¿Qué colectivo puede encontrarse en riesgo de exclusión social?", "a": ["Personas sin hogar.", "Personas migrantes.", "Personas con discapacidad.", "Todas las anteriores."], "c": 3, "why": "Cualquier persona puede afrontar barreras sociales, económicas o de acceso a derechos."}, {"q": "¿Qué es un prejuicio?", "a": ["Una opinión formada sin conocer suficientemente a una persona.", "Una ayuda económica.", "Una ley de igualdad.", "Una forma de integración."], "c": 0, "why": "Un prejuicio es un juicio previo que puede basarse en estereotipos."}, {"q": "¿Cuál es una consecuencia de la discriminación?", "a": ["Mayor igualdad.", "Más oportunidades laborales.", "Aislamiento y dificultades de integración.", "Mayor participación social."], "c": 2, "why": "La discriminación crea barreras, limita derechos y puede generar aislamiento."}, {"q": "¿Qué significa inclusión social?", "a": ["Separar a las personas según sus circunstancias.", "Garantizar que todas las personas puedan participar en la sociedad.", "Ayudar únicamente a las personas sin empleo.", "Ofrecer ayudas solo a determinados colectivos."], "c": 1, "why": "La inclusión busca eliminar barreras y garantizar la participación en igualdad de condiciones."}, {"q": "¿Cuál de estos factores puede dificultar el acceso al empleo?", "a": ["La falta de formación.", "La discriminación.", "La falta de experiencia.", "Todas las anteriores."], "c": 3, "why": "La formación, la experiencia y la ausencia de discriminación influyen en las oportunidades laborales."}, {"q": "¿Qué debemos hacer cuando conocemos a una persona en situación de vulnerabilidad?", "a": ["Juzgarla por su situación.", "Evitar relacionarnos con ella.", "Escucharla y tratarla con respeto.", "Decidir por ella lo que necesita."], "c": 2, "why": "La escucha activa, el respeto y la autonomía son esenciales en la intervención social."}, {"q": "¿Qué es la pobreza energética?", "a": ["No poder pagar el transporte público.", "No poder mantener una vivienda a una temperatura adecuada o cubrir necesidades energéticas básicas.", "No tener conexión a Internet.", "No poder comprar ropa."], "c": 1, "why": "La pobreza energética impide cubrir necesidades domésticas esenciales como calefacción o electricidad."}, {"q": "¿Qué organismo internacional defiende los derechos humanos?", "a": ["La FIFA.", "La ONU.", "La OTAN.", "La UEFA."], "c": 1, "why": "La Organización de las Naciones Unidas promueve y protege los derechos humanos."}, {"q": "¿Qué es la brecha digital?", "a": ["La diferencia de acceso y conocimientos sobre las tecnologías digitales.", "La falta de transporte.", "La desigualdad salarial exclusivamente.", "La diferencia entre zonas rurales y urbanas en población."], "c": 0, "why": "La brecha digital incluye desigualdades de acceso, conexión y competencias digitales."}, {"q": "¿Qué actuación favorece la integración de las personas migrantes?", "a": ["Limitar su participación social.", "Evitar que conozcan la cultura del país.", "Facilitar el aprendizaje del idioma y el acceso a recursos.", "Separarlas del resto de la población."], "c": 2, "why": "El idioma y el acceso a servicios, derechos y espacios comunitarios facilitan la participación."}, {"q": "¿Qué es la aporofobia?", "a": ["Miedo a los espacios abiertos.", "Rechazo o desprecio hacia las personas pobres.", "Miedo a las personas mayores.", "Rechazo hacia las nuevas tecnologías."], "c": 1, "why": "La aporofobia es el rechazo, aversión o desprecio hacia las personas en situación de pobreza."}, {"q": "¿Cuál es la función principal de un trabajador o trabajadora de Integración Social?", "a": ["Decidir cómo deben vivir los usuarios.", "Sustituir a las familias.", "Favorecer la autonomía, la inclusión y la participación social.", "Controlar a las personas vulnerables."], "c": 2, "why": "La intervención apoya la autonomía y la participación respetando decisiones y ritmos personales."}, {"q": "¿Qué significa tener igualdad de oportunidades?", "a": ["Que todo el mundo tenga exactamente la misma vida.", "Que todas las personas puedan acceder a las mismas oportunidades sin discriminación.", "Que solo las personas con recursos puedan avanzar.", "Que todos tengan el mismo trabajo."], "c": 1, "why": "La igualdad de oportunidades exige eliminar barreras y evitar la discriminación."}, {"q": "Una persona sin hogar necesita apoyo. ¿Cuál sería la mejor actuación?", "a": ["Darle consejos sin escucharla.", "Ignorar su situación.", "Facilitarle información y acceso a recursos sociales y habitacionales.", "Culparla de su situación."], "c": 2, "why": "Conviene escuchar sus necesidades y facilitar el acceso a recursos respetando su dignidad y decisiones."}, {"q": "¿Qué es la soledad no deseada?", "a": ["Elegir pasar tiempo a solas.", "Sentirse solo sin desearlo, aunque se esté rodeado de personas.", "Preferir trabajar individualmente.", "No utilizar redes sociales."], "c": 1, "why": "Es una experiencia subjetiva de falta de conexión o compañía que la persona no desea."}, {"q": "¿Qué papel tiene la educación en la lucha contra la exclusión social?", "a": ["No tiene ninguna influencia.", "Solo sirve para conseguir un título.", "Favorece la igualdad de oportunidades y la participación social.", "Aumenta las diferencias sociales."], "c": 2, "why": "La educación puede ampliar capacidades, oportunidades y participación."}, {"q": "¿Qué es la accesibilidad universal?", "a": ["Adaptar los espacios, productos y servicios para que puedan ser utilizados por todas las personas.", "Construir edificios únicamente para personas con discapacidad.", "Eliminar los espacios públicos.", "Facilitar el acceso solo a personas mayores."], "c": 0, "why": "La accesibilidad universal busca que entornos, productos y servicios puedan ser utilizados por todas las personas."}, {"q": "¿Quién es responsable de luchar contra la exclusión social?", "a": ["Únicamente los trabajadores sociales.", "Solamente el Gobierno.", "Las familias de las personas afectadas.", "Toda la sociedad: instituciones, profesionales y ciudadanía."], "c": 3, "why": "La inclusión requiere corresponsabilidad de instituciones, profesionales, entidades y ciudadanía."}];
const rooms = new Map();
const code = () => String(Math.floor(100000 + Math.random() * 900000));
function publicState(room) {
  return {
    code: room.code, status: room.status, index: room.index,
    total: questions.length,
    question: room.status === "question" ? {
      text: questions[room.index].q, answers: questions[room.index].a,
      number: room.index + 1
    } : null,
    players: [...room.players.values()].map(p => ({id:p.id, name:p.name, score:p.score, answered:p.answered})),
    leaderboard: [...room.players.values()].map(p => ({name:p.name, score:p.score}))
      .sort((a,b)=>b.score-a.score)
  };
}
function broadcast(room) { io.to(room.code).emit("state", publicState(room)); }

io.on("connection", socket => {
  socket.on("createRoom", ({teacherName}) => {
    let pin; do { pin = code(); } while (rooms.has(pin));
    const room = {code:pin, teacher:socket.id, teacherName:teacherName || "Docente",
      players:new Map(), status:"lobby", index:0, answered:new Set()};
    rooms.set(pin, room); socket.join(pin); socket.data.room=pin; socket.data.role="teacher";
    socket.emit("created", {code:pin}); broadcast(room);
  });
  socket.on("joinRoom", ({code:pin, name}) => {
    const room = rooms.get(String(pin || "").trim());
    if (!room) return socket.emit("joinError", "No encontramos esa partida. Comprueba el PIN.");
    if (room.status !== "lobby") return socket.emit("joinError", "La partida ya ha comenzado. Pide al docente que cree otra.");
    const cleanName = String(name || "").trim().slice(0,22);
    if (!cleanName) return socket.emit("joinError", "Escribe un nombre para participar.");
    const player = {id:socket.id, name:cleanName, score:0, answered:false};
    room.players.set(socket.id, player); socket.join(room.code);
    socket.data.room=room.code; socket.data.role="player";
    socket.emit("joined", {code:room.code, name:cleanName}); broadcast(room);
  });
  socket.on("startGame", () => {
    const room=rooms.get(socket.data.room);
    if (!room || room.teacher!==socket.id) return;
    room.status="question"; room.index=0; room.players.forEach(p=>p.answered=false);
    broadcast(room);
  });
  socket.on("answer", ({choice}) => {
    const room=rooms.get(socket.data.room), player=room?.players.get(socket.id);
    if (!room || !player || room.status!=="question" || player.answered) return;
    const q=questions[room.index]; player.answered=true;
    if (Number(choice)===q.c) player.score+=1000;
    socket.emit("answerResult", {correct:Number(choice)===q.c, correctIndex:q.c, explanation:q.why, score:player.score});
    broadcast(room);
  });
  socket.on("nextQuestion", () => {
    const room=rooms.get(socket.data.room);
    if (!room || room.teacher!==socket.id || room.status!=="question") return;
    if (room.index < questions.length-1) {
      room.index++; room.players.forEach(p=>p.answered=false); broadcast(room);
    } else { room.status="finished"; broadcast(room); }
  });
  socket.on("showResults", () => {
    const room=rooms.get(socket.data.room);
    if (room && room.teacher===socket.id) {room.status="finished"; broadcast(room);}
  });
  socket.on("disconnect", () => {
    const pin=socket.data.room, room=rooms.get(pin);
    if (!room) return;
    if (room.teacher===socket.id) {
      io.to(pin).emit("roomClosed"); rooms.delete(pin);
    } else {
      room.players.delete(socket.id); broadcast(room);
    }
  });
});
server.listen(PORT, () => console.log(`Reto Inclusión activo en puerto ${PORT}`));
