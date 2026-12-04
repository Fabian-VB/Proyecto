// Datos del catálogo de CodeFix (género: Drama)
// Se carga con <script src="js/peliculas.js"></script>
// Para probar el estado vacío, cambia el arreglo por: const PELICULAS = [];
// Los pósters van en la carpeta assets/
// Datos tomados de fuentes públicas (TMDB / IMDb / Wikipedia)

const PELICULAS = [
  {
    id: 1,
    titulo: "Cadena perpetua",
    tituloOriginal: "The Shawshank Redemption",
    anio: 1994,
    director: "Frank Darabont",
    duracion: 142,
    sinopsis: "Un banquero condenado injustamente a cadena perpetua forja una amistad en prisión y mantiene viva la esperanza de ser libre.",
    poster: "img/cadena-perpetua.jpg",
    genero: "Drama"
  },
  {
    id: 2,
    titulo: "El padrino",
    tituloOriginal: "The Godfather",
    anio: 1972,
    director: "Francis Ford Coppola",
    duracion: 175,
    sinopsis: "El patriarca de una familia mafiosa entrega el control de su imperio a su hijo más reacio, que cambiará para siempre.",
    poster: "img/el-padrino.jpg",
    genero: "Drama"
  },
  {
    id: 3,
    titulo: "La lista de Schindler",
    tituloOriginal: "Schindler's List",
    anio: 1993,
    director: "Steven Spielberg",
    duracion: 195,
    sinopsis: "Un empresario alemán salva a más de mil judíos del Holocausto al emplearlos en sus fábricas.",
    poster: "img/la-lista-de-schindler.jpg",
    genero: "Drama"
  },
  {
    id: 4,
    titulo: "12 hombres en pugna",
    tituloOriginal: "12 Angry Men",
    anio: 1957,
    director: "Sidney Lumet",
    duracion: 96,
    sinopsis: "Un jurado debe decidir la suerte de un joven acusado de asesinato, pero uno de ellos se atreve a dudar.",
    poster: "img/12-hombres-en-pugna.jpg",
    genero: "Drama"
  },
  {
    id: 5,
    titulo: "Forrest Gump",
    tituloOriginal: "Forrest Gump",
    anio: 1994,
    director: "Robert Zemeckis",
    duracion: 142,
    sinopsis: "Un hombre de gran corazón y pocas pretensiones vive, sin proponérselo, algunos de los momentos clave de la historia de su país.",
    poster: "img/forrest-gump.jpg",
    genero: "Drama"
  },
  {
    id: 6,
    titulo: "El club de la pelea",
    tituloOriginal: "Fight Club",
    anio: 1999,
    director: "David Fincher",
    duracion: 139,
    sinopsis: "Un empleado insomne y un vendedor de jabones fundan un club clandestino de peleas que se les va de las manos.",
    poster: "img/el-club-de-la-pelea.jpg",
    genero: "Drama"
  },
  {
    id: 7,
    titulo: "En busca del destino",
    tituloOriginal: "Good Will Hunting",
    anio: 1997,
    director: "Gus Van Sant",
    duracion: 126,
    sinopsis: "Un joven conserje con un talento extraordinario para las matemáticas enfrenta su pasado con ayuda de un terapeuta.",
    poster: "img/en-busca-del-destino.jpg",
    genero: "Drama"
  },
  {
    id: 8,
    titulo: "Belleza americana",
    tituloOriginal: "American Beauty",
    anio: 1999,
    director: "Sam Mendes",
    duracion: 122,
    sinopsis: "Un hombre de mediana edad, cansado de su rutina suburbana, decide darle un giro radical a su vida.",
    poster: "img/belleza-americana.jpg",
    genero: "Drama"
  },
  {
    id: 9,
    titulo: "La milla verde",
    tituloOriginal: "The Green Mile",
    anio: 1999,
    director: "Frank Darabont",
    duracion: 189,
    sinopsis: "Un guardia de una prisión descubre que uno de los condenados a muerte posee un don sobrenatural.",
    poster: "img/la-milla-verde.jpg",
    genero: "Drama"
  },
  {
    id: 10,
    titulo: "Whiplash: música y obsesión",
    tituloOriginal: "Whiplash",
    anio: 2014,
    director: "Damien Chazelle",
    duracion: 107,
    sinopsis: "Un joven baterista ambicioso es llevado al límite por un instructor implacable en un conservatorio de música.",
    poster: "img/whiplash.jpg",
    genero: "Drama"
  },
  {
    id: 11,
    titulo: "Parásitos",
    tituloOriginal: "Gisaengchung",
    anio: 2019,
    director: "Bong Joon-ho",
    duracion: 132,
    sinopsis: "Una familia sin recursos se infiltra poco a poco en la vida de una familia adinerada, con consecuencias inesperadas.",
    poster: "img/parasitos.jpg",
    genero: "Drama"
  },
  {
    id: 12,
    titulo: "Luz de luna",
    tituloOriginal: "Moonlight",
    anio: 2016,
    director: "Barry Jenkins",
    duracion: 111,
    sinopsis: "La vida de un joven afroamericano contada en tres etapas, mientras busca su identidad en un barrio difícil de Miami.",
    poster: "img/luz-de-luna.jpg",
    genero: "Drama"
  },
  {
    id: 13,
    titulo: "Historia de un matrimonio",
    tituloOriginal: "Marriage Story",
    anio: 2019,
    director: "Noah Baumbach",
    duracion: 137,
    sinopsis: "Una pareja de artistas atraviesa un divorcio que pone a prueba su relación y la custodia de su hijo.",
    poster: "img/historia-de-un-matrimonio.jpg",
    genero: "Drama"
  },
  {
    id: 14,
    titulo: "Manchester junto al mar",
    tituloOriginal: "Manchester by the Sea",
    anio: 2016,
    director: "Kenneth Lonergan",
    duracion: 137,
    sinopsis: "Un hombre solitario regresa a su pueblo natal para hacerse cargo de su sobrino tras la muerte de su hermano.",
    poster: "img/manchester-junto-al-mar.jpg",
    genero: "Drama"
  },
  {
    id: 15,
    titulo: "Una mente brillante",
    tituloOriginal: "A Beautiful Mind",
    anio: 2001,
    director: "Ron Howard",
    duracion: 135,
    sinopsis: "La historia del matemático John Nash, su genio y su lucha contra la esquizofrenia.",
    poster: "img/una-mente-brillante.jpg",
    genero: "Drama"
  },
  {
    id: 16,
    titulo: "El pianista",
    tituloOriginal: "The Pianist",
    anio: 2002,
    director: "Roman Polanski",
    duracion: 150,
    sinopsis: "Un pianista judío polaco lucha por sobrevivir a la ocupación nazi en el gueto de Varsovia.",
    poster: "img/el-pianista.jpg",
    genero: "Drama"
  },
  {
    id: 17,
    titulo: "Golpes del destino",
    tituloOriginal: "Million Dollar Baby",
    anio: 2004,
    director: "Clint Eastwood",
    duracion: 132,
    sinopsis: "Un entrenador de boxeo veterano acepta entrenar a una joven decidida a convertirse en profesional.",
    poster: "img/golpes-del-destino.jpg",
    genero: "Drama"
  },
  {
    id: 18,
    titulo: "Roma",
    tituloOriginal: "Roma",
    anio: 2018,
    director: "Alfonso Cuarón",
    duracion: 135,
    sinopsis: "Un año en la vida de una trabajadora doméstica de una familia de clase media en la Ciudad de México de los años setenta.",
    poster: "img/roma.jpg",
    genero: "Drama"
  },
  {
    id: 19,
    titulo: "Amores perros",
    tituloOriginal: "Amores perros",
    anio: 2000,
    director: "Alejandro González Iñárritu",
    duracion: 154,
    sinopsis: "Un accidente de auto en la Ciudad de México cruza las vidas de tres personas de mundos muy distintos.",
    poster: "img/amores-perros.jpg",
    genero: "Drama"
  },
  {
    id: 20,
    titulo: "Réquiem por un sueño",
    tituloOriginal: "Requiem for a Dream",
    anio: 2000,
    director: "Darren Aronofsky",
    duracion: 102,
    sinopsis: "Cuatro personas ven cómo sus sueños se destruyen por la adicción en un descenso devastador.",
    poster: "img/requiem-por-un-sueno.jpg",
    genero: "Drama"
  }
];
