// Ajoute des films (affiche, description, genres variés) dans la base de MONGODB_URI
// Lancer depuis le dossier cinehub avec :
//   node --env-file=.env scripts/seed-movies.mjs
// ou, pour choisir le propriétaire des films :
//   node --env-file=.env scripts/seed-movies.mjs ton.email@exemple.com
import mongoose from 'mongoose'

const films = [
  {
    title: 'Inception',
    genre: 'Science-fiction',
    releaseYear: 2010,
    director: 'Christopher Nolan',
    duration: 148,
    poster: 'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg',
    description: "Dom Cobb vole des secrets en entrant dans les rêves des gens. On lui confie une mission inverse : implanter une idée dans l'esprit d'un héritier.",
  },
  {
    title: 'Interstellar',
    genre: 'Science-fiction',
    releaseYear: 2014,
    director: 'Christopher Nolan',
    duration: 169,
    poster: 'https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg',
    description: "La Terre devient inhabitable. Un ancien pilote part avec une équipe à travers un trou de ver pour trouver une nouvelle planète où l'humanité pourra vivre.",
  },
  {
    title: 'Matrix',
    genre: 'Science-fiction',
    releaseYear: 1999,
    director: 'Lana et Lilly Wachowski',
    duration: 136,
    poster: 'https://upload.wikimedia.org/wikipedia/en/d/db/The_Matrix.png',
    description: "Un pirate informatique découvre que le monde qu'il connaît est une simulation créée par des machines, et rejoint la résistance.",
  },
  {
    title: 'Le Roi lion',
    genre: 'Animation',
    releaseYear: 1994,
    director: 'Roger Allers et Rob Minkoff',
    duration: 88,
    poster: 'https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg',
    description: "Après la mort de son père, le jeune lion Simba s'enfuit. Devenu adulte, il doit revenir affronter son oncle Scar pour reprendre sa place de roi.",
  },
  {
    title: 'Le Voyage de Chihiro',
    genre: 'Animation',
    releaseYear: 2001,
    director: 'Hayao Miyazaki',
    duration: 125,
    poster: 'https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png',
    description: "Chihiro, 10 ans, se retrouve dans un monde peuplé d'esprits. Elle doit travailler dans un établissement de bains pour sauver ses parents, transformés en cochons.",
  },
  {
    title: 'Coco',
    genre: 'Animation',
    releaseYear: 2017,
    director: 'Lee Unkrich',
    duration: 105,
    poster: 'https://upload.wikimedia.org/wikipedia/en/9/98/Coco_%282017_film%29_poster.jpg',
    description: "Miguel rêve d'être musicien malgré l'interdiction de sa famille. Le jour des morts, il se retrouve au pays des ancêtres et découvre l'histoire de sa famille.",
  },
  {
    title: 'Parasite',
    genre: 'Thriller',
    releaseYear: 2019,
    director: 'Bong Joon-ho',
    duration: 132,
    poster: 'https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png',
    description: "Une famille pauvre se fait embaucher, l'un après l'autre, chez une famille riche en cachant ses liens. Mais la grande maison cache elle aussi un secret.",
  },
  {
    title: 'Gone Girl',
    genre: 'Thriller',
    releaseYear: 2014,
    director: 'David Fincher',
    duration: 149,
    poster: 'https://upload.wikimedia.org/wikipedia/en/0/05/Gone_Girl_Poster.jpg',
    description: "Le jour de leur anniversaire de mariage, Amy disparaît. Les médias et la police soupçonnent vite son mari, Nick.",
  },
  {
    title: 'Les Évadés',
    genre: 'Drame',
    releaseYear: 1994,
    director: 'Frank Darabont',
    duration: 142,
    poster: 'https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg',
    description: "Condamné pour un meurtre qu'il n'a pas commis, le banquier Andy Dufresne passe des années en prison et s'y lie d'amitié avec Red.",
  },
  {
    title: 'Forrest Gump',
    genre: 'Drame',
    releaseYear: 1994,
    director: 'Robert Zemeckis',
    duration: 142,
    poster: 'https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg',
    description: "Forrest, un homme simple et sincère, traverse sans le vouloir les grands moments de l'histoire américaine, en pensant toujours à son amour d'enfance, Jenny.",
  },
  {
    title: 'The Dark Knight : Le Chevalier noir',
    genre: 'Action',
    releaseYear: 2008,
    director: 'Christopher Nolan',
    duration: 152,
    poster: 'https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg',
    description: "Batman, le lieutenant Gordon et le procureur Harvey Dent s'allient contre la mafia de Gotham, jusqu'à l'arrivée du Joker qui sème le chaos.",
  },
  {
    title: 'Mad Max: Fury Road',
    genre: 'Action',
    releaseYear: 2015,
    director: 'George Miller',
    duration: 120,
    poster: 'https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg',
    description: "Dans un désert après l'apocalypse, Max et l'impératrice Furiosa fuient un tyran à bord d'un camion de guerre, poursuivis par son armée.",
  },
  {
    title: 'Intouchables',
    genre: 'Comédie',
    releaseYear: 2011,
    director: 'Olivier Nakache et Éric Toledano',
    duration: 112,
    poster: 'https://upload.wikimedia.org/wikipedia/en/9/93/The_Intouchables.jpg',
    description: "Philippe, un riche aristocrate tétraplégique, engage Driss, un jeune de banlieue sans expérience, comme aide à domicile. Une amitié inattendue commence.",
  },
  {
    title: 'The Grand Budapest Hotel',
    genre: 'Comédie',
    releaseYear: 2014,
    director: 'Wes Anderson',
    duration: 99,
    poster: 'https://upload.wikimedia.org/wikipedia/en/1/1c/The_Grand_Budapest_Hotel.png',
    description: "Le concierge d'un grand hôtel d'Europe centrale et son jeune groom se retrouvent mêlés au vol d'un tableau et à une bataille d'héritage.",
  },
  {
    title: 'Get Out',
    genre: 'Horreur',
    releaseYear: 2017,
    director: 'Jordan Peele',
    duration: 104,
    poster: 'https://upload.wikimedia.org/wikipedia/en/a/a3/Get_Out_poster.png',
    description: "Chris passe un week-end chez les parents de sa petite amie. L'accueil, un peu trop parfait, cache quelque chose d'inquiétant.",
  },
  {
    title: 'Shining',
    genre: 'Horreur',
    releaseYear: 1980,
    director: 'Stanley Kubrick',
    duration: 146,
    poster: 'https://upload.wikimedia.org/wikipedia/en/1/1d/The_Shining_%281980%29_U.K._release_poster_-_The_tide_of_terror_that_swept_America_IS_HERE.jpg',
    description: "Jack Torrance devient gardien d'un hôtel isolé pendant l'hiver, avec sa femme et son fils. Peu à peu, l'hôtel le pousse vers la folie.",
  },
  {
    title: 'Titanic',
    genre: 'Romance',
    releaseYear: 1997,
    director: 'James Cameron',
    duration: 194,
    poster: 'https://upload.wikimedia.org/wikipedia/en/1/18/Titanic_%281997_film%29_poster.png',
    description: "En 1912, à bord du Titanic, Rose, une jeune femme de la haute société, tombe amoureuse de Jack, un artiste pauvre, peu avant le naufrage.",
  },
  {
    title: 'La La Land',
    genre: 'Romance',
    releaseYear: 2016,
    director: 'Damien Chazelle',
    duration: 128,
    poster: 'https://upload.wikimedia.org/wikipedia/en/a/ab/La_La_Land_%28film%29.png',
    description: "À Los Angeles, une actrice et un pianiste de jazz tombent amoureux tout en poursuivant leurs rêves, au risque de se perdre.",
  },
  {
    title: "Le Seigneur des anneaux : La Communauté de l'anneau",
    genre: 'Aventure',
    releaseYear: 2001,
    director: 'Peter Jackson',
    duration: 178,
    poster: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg',
    description: "Le hobbit Frodon reçoit un anneau maléfique. Avec huit compagnons, il part le détruire dans les flammes de la Montagne du Destin.",
  },
  {
    title: 'Le Parrain',
    genre: 'Policier',
    releaseYear: 1972,
    director: 'Francis Ford Coppola',
    duration: 175,
    poster: 'https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg',
    description: "Le chef d'une puissante famille mafieuse de New York vieillit. Son fils Michael, qui voulait rester à l'écart, devient peu à peu son héritier.",
  },
  {
    title: 'Pulp Fiction',
    genre: 'Policier',
    releaseYear: 1994,
    director: 'Quentin Tarantino',
    duration: 154,
    poster: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg',
    description: "Les histoires de deux tueurs à gages, d'un boxeur et de petits voleurs de Los Angeles se croisent, racontées dans le désordre.",
  },

  // ----- Films tunisiens -----
  {
    title: 'Les Silences du palais',
    genre: 'Drame',
    releaseYear: 1994,
    director: 'Moufida Tlatli',
    duration: 127,
    poster: 'https://upload.wikimedia.org/wikipedia/en/8/83/Poster_samt_alqusur.jpg',
    description: "Film tunisien. À la mort du prince, Alia, chanteuse, revient au palais des beys où sa mère était servante, et se souvient de son enfance dans les années 1950.",
  },
  {
    title: 'Un été à La Goulette',
    genre: 'Comédie',
    releaseYear: 1996,
    director: 'Férid Boughedir',
    duration: 100,
    poster: 'https://upload.wikimedia.org/wikipedia/en/3/32/Halqelwadi.jpg',
    description: "Film tunisien. Été 1966 à La Goulette : trois amis, un musulman, un juif et un catholique, vivent en voisins, jusqu'à ce que leurs trois filles décident de bousculer les traditions.",
  },
  {
    title: "À peine j'ouvre les yeux",
    genre: 'Drame',
    releaseYear: 2015,
    director: 'Leyla Bouzid',
    duration: 102,
    poster: 'https://upload.wikimedia.org/wikipedia/en/8/87/As_I_Open_My_Eyes_poster.png',
    description: "Film tunisien. Tunis, été 2010, quelques mois avant la révolution. Farah, 18 ans, chante dans un groupe de rock engagé, contre l'avis de sa mère.",
  },
  {
    title: 'Hedi, un vent de liberté',
    genre: 'Drame',
    releaseYear: 2016,
    director: 'Mohamed Ben Attia',
    duration: 88,
    poster: 'https://upload.wikimedia.org/wikipedia/en/d/dc/Hedi_film_poster.jpg',
    description: "Film tunisien. À Kairouan, Hedi s'apprête à épouser la femme choisie par sa mère. Envoyé à Mahdia pour son travail, il rencontre Rim et doit choisir sa propre vie.",
  },
  {
    title: 'La Belle et la Meute',
    genre: 'Thriller',
    releaseYear: 2017,
    director: 'Kaouther Ben Hania',
    duration: 95,
    poster: 'https://upload.wikimedia.org/wikipedia/en/8/8e/Beauty_and_the_Dogs.jpg',
    description: "Film tunisien. Après une soirée étudiante, Mariam est agressée par des policiers. Pendant toute une nuit, elle se bat pour pouvoir porter plainte.",
  },
  {
    title: 'Mon cher enfant (Weldi)',
    genre: 'Drame',
    releaseYear: 2018,
    director: 'Mohamed Ben Attia',
    duration: 104,
    poster: 'https://upload.wikimedia.org/wikipedia/en/f/f7/Dear_Son.png',
    description: "Film tunisien. Riadh va bientôt prendre sa retraite et veille sur son fils unique, Sami, qui prépare le bac. Un jour, Sami disparaît pour partir en Syrie.",
  },
  {
    title: 'Dachra',
    genre: 'Horreur',
    releaseYear: 2018,
    director: 'Abdelhamid Bouchnak',
    duration: 113,
    poster: 'https://upload.wikimedia.org/wikipedia/en/6/6a/Dachra-tunisian-movie-poster-md.jpg',
    description: "Film tunisien. Trois étudiants en journalisme enquêtent sur une vieille affaire de sorcellerie. Leur enquête les mène dans un hameau isolé, au fond de la forêt.",
  },
  {
    title: "L'Homme qui a vendu sa peau",
    genre: 'Drame',
    releaseYear: 2020,
    director: 'Kaouther Ben Hania',
    duration: 104,
    poster: 'https://upload.wikimedia.org/wikipedia/en/1/18/The_Man_Who_Sold_His_Skin_poster.jpg',
    description: "Film tunisien. Sam Ali, réfugié syrien au Liban, accepte qu'un artiste célèbre tatoue un visa sur son dos. Il devient une œuvre d'art exposée dans les musées.",
  },
  {
    title: "Les Filles d'Olfa",
    genre: 'Documentaire',
    releaseYear: 2023,
    director: 'Kaouther Ben Hania',
    duration: 110,
    poster: 'https://upload.wikimedia.org/wikipedia/en/f/f9/Les_Filles_d%27Olfa.jpg',
    description: "Film tunisien. Olfa a quatre filles, mais les deux aînées sont parties. Avec des actrices, elle et ses deux plus jeunes filles rejouent leur histoire.",
  },

  // ----- Films italiens -----
  {
    title: 'La vie est belle',
    genre: 'Comédie',
    releaseYear: 1997,
    director: 'Roberto Benigni',
    duration: 116,
    poster: 'https://upload.wikimedia.org/wikipedia/en/7/7c/Vitaebella.jpg',
    description: "Film italien. Guido, un libraire juif plein d'humour, est déporté avec son fils dans un camp. Pour le protéger, il lui fait croire que tout est un grand jeu.",
  },
  {
    title: 'Cinema Paradiso',
    genre: 'Drame',
    releaseYear: 1988,
    director: 'Giuseppe Tornatore',
    duration: 155,
    poster: 'https://upload.wikimedia.org/wikipedia/en/8/86/CinemaParadiso.jpg',
    description: "Film italien. Un réalisateur célèbre revient dans son village de Sicile et se souvient d'Alfredo, le projectionniste qui lui a donné l'amour du cinéma.",
  },
  {
    title: 'Le Bon, la Brute et le Truand',
    genre: 'Western',
    releaseYear: 1966,
    director: 'Sergio Leone',
    duration: 161,
    poster: 'https://upload.wikimedia.org/wikipedia/en/4/45/Good_the_bad_and_the_ugly_poster.jpg',
    description: "Film italien. Pendant la guerre de Sécession, trois hommes sans scrupules se disputent un trésor en or caché dans un cimetière.",
  },
  {
    title: 'La dolce vita',
    genre: 'Drame',
    releaseYear: 1960,
    director: 'Federico Fellini',
    duration: 174,
    poster: 'https://upload.wikimedia.org/wikipedia/en/c/c1/La_Dolce_Vita_%281960_film%29_coverart.jpg',
    description: "Film italien. À Rome, Marcello, journaliste mondain, passe ses jours et ses nuits entre fêtes et célébrités, à la recherche d'un sens à sa vie.",
  },

  // ----- Films français -----
  {
    title: "Le Fabuleux Destin d'Amélie Poulain",
    genre: 'Comédie',
    releaseYear: 2001,
    director: 'Jean-Pierre Jeunet',
    duration: 122,
    poster: 'https://upload.wikimedia.org/wikipedia/en/5/53/Amelie_poster.jpg',
    description: "Film français. À Montmartre, Amélie, une serveuse timide, décide de rendre heureux les gens autour d'elle, en oubliant un peu son propre bonheur.",
  },
  {
    title: 'La Haine',
    genre: 'Drame',
    releaseYear: 1995,
    director: 'Mathieu Kassovitz',
    duration: 96,
    poster: 'https://upload.wikimedia.org/wikipedia/en/0/01/La_Haine_%281995_movie_poster%29.jpg',
    description: "Film français. Après une nuit d'émeutes en banlieue, trois amis, Vinz, Saïd et Hubert, passent 24 heures entre leur cité et Paris.",
  },
  {
    title: 'Les Choristes',
    genre: 'Drame',
    releaseYear: 2004,
    director: 'Christophe Barratier',
    duration: 93,
    poster: 'https://upload.wikimedia.org/wikipedia/en/9/9c/LesChoristes.jpeg',
    description: "Film français. En 1949, Clément Mathieu devient surveillant dans un internat pour enfants difficiles et change leur vie grâce à une chorale.",
  },
  {
    title: 'Le Dîner de cons',
    genre: 'Comédie',
    releaseYear: 1998,
    director: 'Francis Veber',
    duration: 80,
    poster: 'https://upload.wikimedia.org/wikipedia/en/2/25/Le_d%C3%AEner_de_cons_%28Poster%29.jpg',
    description: "Film français. Chaque semaine, Pierre et ses amis invitent un « con » à dîner pour se moquer de lui. Mais cette fois, François Pignon va lui gâcher la soirée.",
  },
  {
    title: 'Léon',
    genre: 'Action',
    releaseYear: 1994,
    director: 'Luc Besson',
    duration: 110,
    poster: 'https://upload.wikimedia.org/wikipedia/en/0/03/Leon-poster.jpg',
    description: "Film français. À New York, Léon, un tueur à gages solitaire, recueille Mathilda, 12 ans, dont la famille vient d'être assassinée.",
  },

  // ----- Films britanniques (anglais) -----
  {
    title: 'Quatre mariages et un enterrement',
    genre: 'Comédie',
    releaseYear: 1994,
    director: 'Mike Newell',
    duration: 113,
    poster: 'https://upload.wikimedia.org/wikipedia/en/3/35/Four_weddings_poster.jpg',
    description: "Film britannique. Charles, un célibataire anglais, croise sans cesse la belle Américaine Carrie, au fil de quatre mariages et d'un enterrement.",
  },
  {
    title: 'Love Actually',
    genre: 'Romance',
    releaseYear: 2003,
    director: 'Richard Curtis',
    duration: 135,
    poster: 'https://upload.wikimedia.org/wikipedia/en/e/eb/Love_Actually_movie.jpg',
    description: "Film britannique. À Londres, quelques semaines avant Noël, une dizaine d'histoires d'amour se croisent, du Premier ministre à un vieux chanteur de rock.",
  },
  {
    title: 'Une merveilleuse histoire du temps',
    genre: 'Drame',
    releaseYear: 2014,
    director: 'James Marsh',
    duration: 123,
    poster: 'https://upload.wikimedia.org/wikipedia/en/6/67/The_Theory_of_Everything_%282014%29.jpg',
    description: "Film britannique. La vie du physicien Stephen Hawking, de sa rencontre avec Jane à Cambridge jusqu'à son combat contre la maladie de Charcot.",
  },
  {
    title: 'Kingsman : Services secrets',
    genre: 'Action',
    releaseYear: 2014,
    director: 'Matthew Vaughn',
    duration: 129,
    poster: 'https://upload.wikimedia.org/wikipedia/en/8/8b/Kingsman_The_Secret_Service_poster.jpg',
    description: "Film britannique. Eggsy, un jeune de la banlieue de Londres, est recruté par une agence d'espions très élégants pour sauver le monde.",
  },

  // ----- Films espagnols -----
  {
    title: 'Le Labyrinthe de Pan',
    genre: 'Fantastique',
    releaseYear: 2006,
    director: 'Guillermo del Toro',
    duration: 119,
    poster: 'https://upload.wikimedia.org/wikipedia/en/6/67/Pan%27s_Labyrinth.jpg',
    description: "Film espagnol. En 1944, sous la dictature de Franco, la jeune Ofelia découvre un labyrinthe où un faune lui confie trois épreuves magiques.",
  },
  {
    title: "L'Orphelinat",
    genre: 'Horreur',
    releaseYear: 2007,
    director: 'Juan Antonio Bayona',
    duration: 101,
    poster: 'https://upload.wikimedia.org/wikipedia/en/2/2d/Elorfanato.jpg',
    description: "Film espagnol. Laura revient vivre dans l'orphelinat de son enfance avec son mari et son fils. Quand l'enfant disparaît, d'étranges présences apparaissent.",
  },
  {
    title: 'Tout sur ma mère',
    genre: 'Drame',
    releaseYear: 1999,
    director: 'Pedro Almodóvar',
    duration: 101,
    poster: 'https://upload.wikimedia.org/wikipedia/en/d/d7/All_about_my_mother.jpg',
    description: "Film espagnol. Après la mort de son fils, Manuela part à Barcelone retrouver le père de l'enfant, et croise des femmes au destin hors du commun.",
  },
  {
    title: 'Champions',
    genre: 'Comédie',
    releaseYear: 2018,
    director: 'Javier Fesser',
    duration: 124,
    poster: 'https://upload.wikimedia.org/wikipedia/en/d/d1/Campeones_%28Champions%29_poster.jpeg',
    description: "Film espagnol. Condamné à des travaux d'intérêt général, un entraîneur de basket doit entraîner une équipe de joueurs en situation de handicap mental.",
  },
  {
    title: 'La Plateforme',
    genre: 'Science-fiction',
    releaseYear: 2019,
    director: 'Galder Gaztelu-Urrutia',
    duration: 94,
    poster: 'https://upload.wikimedia.org/wikipedia/en/5/54/The_Platform_poster.jpg',
    description: "Film espagnol. Dans une prison verticale, une plateforme chargée de nourriture descend d'étage en étage. Ceux du haut mangent, ceux du bas ont faim.",
  },
]

const uri = process.env.MONGODB_URI

if (!uri) {
  console.error('MONGODB_URI manque dans le fichier .env')
  process.exit(1)
}

if (uri.includes('<db_password>')) {
  console.error('Remplace <db_password> par le mot de passe de l’utilisateur Atlas dans le fichier .env')
  process.exit(1)
}

const conn = await mongoose.createConnection(uri).asPromise()
const users = conn.db.collection('users')
const movies = conn.db.collection('movies')

// Le propriétaire des films : l'e-mail donné en argument, sinon le premier compte créé
const email = process.argv[2]
const owner = email
  ? await users.findOne({ email })
  : await users.find().sort({ createdAt: 1 }).limit(1).next()

if (!owner) {
  console.error(
    email
      ? `Aucun compte avec l'e-mail ${email}. Inscris-toi d'abord dans CineHub.`
      : 'Aucun compte dans la base. Lance d’abord la copie (copy-to-atlas.mjs) ou inscris-toi dans CineHub.'
  )
  await conn.close()
  process.exit(1)
}

console.log(`Base : « ${conn.name} » — propriétaire des films : ${owner.name} (${owner.email})\n`)

let added = 0
for (const film of films) {
  // On n'ajoute pas un film qui existe déjà (même titre, sans tenir compte des majuscules)
  const escaped = film.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const exists = await movies.findOne({ title: { $regex: `^\\s*${escaped}\\s*$`, $options: 'i' } })

  if (exists) {
    console.log(`- déjà présent : ${film.title}`)
    continue
  }

  await movies.insertOne({ ...film, averageRating: 0, createdAt: new Date(), owner: owner._id })
  added++
  console.log(`+ ajouté : ${film.title} (${film.genre})`)
}

await conn.close()

console.log(`\n${added} film(s) ajouté(s).`)
