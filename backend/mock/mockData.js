
const players = [
  {
    "id": 1,
    "name": "Dominik Livakovic",
    "position": "GK",
    "age": 29,
    "rating": 84,
    "nationality": "hr",
    "salary": 2500000,
    "role": "first_eleven"
  },
  {
    "id": 2,
    "name": "Bright Osayi-Samuel",
    "position": "DF",
    "age": 26,
    "rating": 78,
    "nationality": "ng",
    "salary": 1800000,
    "role": "first_eleven"
  },
  {
    "id": 3,
    "name": "Rodrigo Becao",
    "position": "DF",
    "age": 28,
    "rating": 79,
    "nationality": "br",
    "salary": 2000000,
    "role": "first_eleven"
  },
  {
    "id": 4,
    "name": "Alexander Djiku",
    "position": "DF",
    "age": 29,
    "rating": 80,
    "nationality": "gh",
    "salary": 2200000,
    "role": "first_eleven"
  },
  {
    "id": 5,
    "name": "Jayden Oosterwolde",
    "position": "DF",
    "age": 23,
    "rating": 77,
    "nationality": "nl",
    "salary": 1500000,
    "role": "first_eleven"
  },
  {
    "id": 6,
    "name": "Fred",
    "position": "MF",
    "age": 31,
    "rating": 82,
    "nationality": "br",
    "salary": 4500000,
    "role": "first_eleven"
  },
  {
    "id": 7,
    "name": "Sofyan Amrabat",
    "position": "MF",
    "age": 27,
    "rating": 81,
    "nationality": "ma",
    "salary": 3500000,
    "role": "first_eleven"
  },
  {
    "id": 8,
    "name": "Sebastian Szymanski",
    "position": "MF",
    "age": 25,
    "rating": 83,
    "nationality": "pl",
    "salary": 3000000,
    "role": "first_eleven"
  },
  {
    "id": 9,
    "name": "Dusan Tadic",
    "position": "FW",
    "age": 35,
    "rating": 85,
    "nationality": "rs",
    "salary": 4200000,
    "role": "first_eleven"
  },
  {
    "id": 10,
    "name": "Edin Dzeko",
    "position": "FW",
    "age": 38,
    "rating": 84,
    "nationality": "ba",
    "salary": 4000000,
    "role": "first_eleven"
  },
  {
    "id": 11,
    "name": "Allan Saint-Maximin",
    "position": "FW",
    "age": 27,
    "rating": 81,
    "nationality": "fr",
    "salary": 5000000,
    "role": "first_eleven"
  },
  {
    "id": 12,
    "name": "Irfan Can Egribayat",
    "position": "GK",
    "age": 25,
    "rating": 74,
    "nationality": "tr",
    "salary": 800000,
    "role": "reserve"
  },
  {
    "id": 13,
    "name": "Caglar Soyuncu",
    "position": "DF",
    "age": 28,
    "rating": 79,
    "nationality": "tr",
    "salary": 3000000,
    "role": "reserve"
  },
  {
    "id": 14,
    "name": "Mert Muldur",
    "position": "DF",
    "age": 25,
    "rating": 76,
    "nationality": "tr",
    "salary": 1200000,
    "role": "reserve"
  },
  {
    "id": 15,
    "name": "Ismail Yuksek",
    "position": "MF",
    "age": 25,
    "rating": 78,
    "nationality": "tr",
    "salary": 1000000,
    "role": "reserve"
  },
  {
    "id": 16,
    "name": "Irfan Can Kahveci",
    "position": "MF",
    "age": 28,
    "rating": 80,
    "nationality": "tr",
    "salary": 2500000,
    "role": "reserve"
  },
  {
    "id": 17,
    "name": "Youssef En-Nesyri",
    "position": "FW",
    "age": 27,
    "rating": 83,
    "nationality": "ma",
    "salary": 4000000,
    "role": "reserve"
  },
  {
    "name": "Lionel Messi",
    "position": "FW",
    "age": 36,
    "rating": 93,
    "nationality": "ar",
    "salary": 20000000,
    "id": 18
  },
  {
    "name": "Erling Haaland",
    "position": "FW",
    "age": 23,
    "rating": 91,
    "nationality": "no",
    "salary": 15000000,
    "id": 19
  },
  {
    "name": "Kylian Mbappe",
    "position": "FW",
    "age": 25,
    "rating": 91,
    "nationality": "fr",
    "salary": 18000000,
    "id": 20
  },
  {
    "name": "Kevin De Bruyne",
    "position": "MF",
    "age": 32,
    "rating": 91,
    "nationality": "be",
    "salary": 12000000,
    "id": 21
  },
  {
    "name": "Rodri",
    "position": "MF",
    "age": 27,
    "rating": 89,
    "nationality": "es",
    "salary": 10000000,
    "id": 22
  },
  {
    "name": "Harry Kane",
    "position": "FW",
    "age": 30,
    "rating": 90,
    "nationality": "gb-eng",
    "salary": 11000000,
    "id": 23
  },
  {
    "name": "Vinicius Jr",
    "position": "FW",
    "age": 23,
    "rating": 89,
    "nationality": "br",
    "salary": 10000000,
    "id": 24
  },
  {
    "name": "Mohamed Salah",
    "position": "FW",
    "age": 32,
    "rating": 89,
    "nationality": "eg",
    "salary": 11000000,
    "id": 25
  },
  {
    "name": "Bernardo Silva",
    "position": "MF",
    "age": 29,
    "rating": 88,
    "nationality": "pt",
    "salary": 9000000,
    "id": 26
  },
  {
    "name": "Ruben Dias",
    "position": "DF",
    "age": 27,
    "rating": 89,
    "nationality": "pt",
    "salary": 9000000,
    "id": 27
  },
  {
    "name": "Virgil van Dijk",
    "position": "DF",
    "age": 32,
    "rating": 89,
    "nationality": "nl",
    "salary": 10000000,
    "id": 28
  },
  {
    "name": "Alisson",
    "position": "GK",
    "age": 31,
    "rating": 89,
    "nationality": "br",
    "salary": 8000000,
    "id": 29
  },
  {
    "name": "Thibaut Courtois",
    "position": "GK",
    "age": 32,
    "rating": 90,
    "nationality": "be",
    "salary": 9000000,
    "id": 30
  },
  {
    "name": "Jude Bellingham",
    "position": "MF",
    "age": 20,
    "rating": 87,
    "nationality": "gb-eng",
    "salary": 8000000,
    "id": 31
  },
  {
    "name": "Luka Modric",
    "position": "MF",
    "age": 38,
    "rating": 87,
    "nationality": "hr",
    "salary": 7000000,
    "id": 32
  },
  {
    "name": "Robert Lewandowski",
    "position": "FW",
    "age": 35,
    "rating": 90,
    "nationality": "pl",
    "salary": 12000000,
    "id": 33
  },
  {
    "name": "Lautaro Martinez",
    "position": "FW",
    "age": 26,
    "rating": 87,
    "nationality": "ar",
    "salary": 8000000,
    "id": 34
  },
  {
    "name": "Antoine Griezmann",
    "position": "FW",
    "age": 33,
    "rating": 88,
    "nationality": "fr",
    "salary": 9000000,
    "id": 35
  },
  {
    "name": "Bruno Fernandes",
    "position": "MF",
    "age": 29,
    "rating": 88,
    "nationality": "pt",
    "salary": 10000000,
    "id": 36
  },
  {
    "name": "Bukayo Saka",
    "position": "FW",
    "age": 22,
    "rating": 86,
    "nationality": "gb-eng",
    "salary": 7000000,
    "id": 37
  },
  {
    "name": "Martin Odegaard",
    "position": "MF",
    "age": 25,
    "rating": 87,
    "nationality": "no",
    "salary": 7000000,
    "id": 38
  },
  {
    "name": "Declan Rice",
    "position": "MF",
    "age": 25,
    "rating": 87,
    "nationality": "gb-eng",
    "salary": 8000000,
    "id": 39
  },
  {
    "name": "William Saliba",
    "position": "DF",
    "age": 23,
    "rating": 86,
    "nationality": "fr",
    "salary": 6000000,
    "id": 40
  },
  {
    "name": "Ederson",
    "position": "GK",
    "age": 30,
    "rating": 88,
    "nationality": "br",
    "salary": 7000000,
    "id": 41
  },
  {
    "name": "Marc-Andre ter Stegen",
    "position": "GK",
    "age": 32,
    "rating": 89,
    "nationality": "de",
    "salary": 8000000,
    "id": 42
  },
  {
    "name": "Jan Oblak",
    "position": "GK",
    "age": 31,
    "rating": 88,
    "nationality": "si",
    "salary": 7000000,
    "id": 43
  },
  {
    "name": "Federico Valverde",
    "position": "MF",
    "age": 25,
    "rating": 88,
    "nationality": "uy",
    "salary": 8000000,
    "id": 44
  },
  {
    "name": "Pedri",
    "position": "MF",
    "age": 21,
    "rating": 86,
    "nationality": "es",
    "salary": 5000000,
    "id": 45
  },
  {
    "name": "Gavi",
    "position": "MF",
    "age": 19,
    "rating": 83,
    "nationality": "es",
    "salary": 4000000,
    "id": 46
  },
  {
    "name": "Jamal Musiala",
    "position": "MF",
    "age": 21,
    "rating": 86,
    "nationality": "de",
    "salary": 6000000,
    "id": 47
  },
  {
    "name": "Florian Wirtz",
    "position": "MF",
    "age": 21,
    "rating": 85,
    "nationality": "de",
    "salary": 5000000,
    "id": 48
  },
  {
    "name": "Victor Osimhen",
    "position": "FW",
    "age": 25,
    "rating": 88,
    "nationality": "ng",
    "salary": 9000000,
    "id": 49
  },
  {
    "name": "Khvicha Kvaratskhelia",
    "position": "FW",
    "age": 23,
    "rating": 86,
    "nationality": "ge",
    "salary": 5000000,
    "id": 50
  },
  {
    "name": "Rafael Leao",
    "position": "FW",
    "age": 24,
    "rating": 86,
    "nationality": "pt",
    "salary": 7000000,
    "id": 51
  },
  {
    "name": "Theo Hernandez",
    "position": "DF",
    "age": 26,
    "rating": 85,
    "nationality": "fr",
    "salary": 6000000,
    "id": 52
  },
  {
    "name": "Achraf Hakimi",
    "position": "DF",
    "age": 25,
    "rating": 84,
    "nationality": "ma",
    "salary": 7000000,
    "id": 53
  },
  {
    "name": "Alphonso Davies",
    "position": "DF",
    "age": 23,
    "rating": 84,
    "nationality": "ca",
    "salary": 6000000,
    "id": 54
  },
  {
    "name": "Joshua Kimmich",
    "position": "MF",
    "age": 29,
    "rating": 88,
    "nationality": "de",
    "salary": 9000000,
    "id": 55
  },
  {
    "name": "Trent Alexander-Arnold",
    "position": "DF",
    "age": 25,
    "rating": 86,
    "nationality": "gb-eng",
    "salary": 8000000,
    "id": 56
  },
  {
    "name": "Son Heung-min",
    "position": "FW",
    "age": 31,
    "rating": 87,
    "nationality": "kr",
    "salary": 9000000,
    "id": 57
  },
  {
    "name": "Fernando Muslera",
    "position": "GK",
    "age": 37,
    "rating": 82,
    "nationality": "uy",
    "salary": 2500000,
    "id": 58
  },
  {
    "name": "Mauro Icardi",
    "position": "FW",
    "age": 31,
    "rating": 83,
    "nationality": "ar",
    "salary": 6000000,
    "id": 59
  },
  {
    "name": "Dries Mertens",
    "position": "FW",
    "age": 37,
    "rating": 80,
    "nationality": "be",
    "salary": 2900000,
    "id": 60
  },
  {
    "name": "Lucas Torreira",
    "position": "MF",
    "age": 28,
    "rating": 82,
    "nationality": "uy",
    "salary": 2800000,
    "id": 61
  },
  {
    "name": "Davinson Sanchez",
    "position": "DF",
    "age": 27,
    "rating": 81,
    "nationality": "co",
    "salary": 3200000,
    "id": 62
  },
  {
    "name": "Kerem Akturkoglu",
    "position": "FW",
    "age": 25,
    "rating": 79,
    "nationality": "tr",
    "salary": 1000000,
    "id": 63
  },
  {
    "name": "Baris Alper Yilmaz",
    "position": "FW",
    "age": 24,
    "rating": 78,
    "nationality": "tr",
    "salary": 800000,
    "id": 64
  },
  {
    "name": "Victor Nelsson",
    "position": "DF",
    "age": 25,
    "rating": 79,
    "nationality": "dk",
    "salary": 1300000,
    "id": 65
  },
  {
    "name": "Gedson Fernandes",
    "position": "MF",
    "age": 25,
    "rating": 80,
    "nationality": "pt",
    "salary": 1700000,
    "id": 66
  },
  {
    "name": "Rafa Silva",
    "position": "MF",
    "age": 31,
    "rating": 83,
    "nationality": "pt",
    "salary": 3500000,
    "id": 67
  },
  {
    "name": "Ciro Immobile",
    "position": "FW",
    "age": 34,
    "rating": 82,
    "nationality": "it",
    "salary": 4000000,
    "id": 68
  },
  {
    "name": "Milot Rashica",
    "position": "FW",
    "age": 27,
    "rating": 77,
    "nationality": "xk",
    "salary": 1500000,
    "id": 69
  },
  {
    "name": "Semih Kilicsoy",
    "position": "FW",
    "age": 18,
    "rating": 75,
    "nationality": "tr",
    "salary": 500000,
    "id": 70
  },
  {
    "name": "Edin Visca",
    "position": "FW",
    "age": 34,
    "rating": 79,
    "nationality": "ba",
    "salary": 1500000,
    "id": 71
  },
  {
    "name": "Trezeguet",
    "position": "FW",
    "age": 29,
    "rating": 78,
    "nationality": "eg",
    "salary": 1500000,
    "id": 72
  },
  {
    "name": "Ugurcan Cakir",
    "position": "GK",
    "age": 28,
    "rating": 79,
    "nationality": "tr",
    "salary": 1500000,
    "id": 73
  },
  {
    "name": "Stefano Denswil",
    "position": "DF",
    "age": 31,
    "rating": 75,
    "nationality": "sr",
    "salary": 1200000,
    "id": 74
  },
  {
    "name": "Krzysztof Piatek",
    "position": "FW",
    "age": 28,
    "rating": 77,
    "nationality": "pl",
    "salary": 1800000,
    "id": 75
  },
  {
    "name": "Mario Balotelli",
    "position": "FW",
    "age": 33,
    "rating": 76,
    "nationality": "it",
    "salary": 2000000,
    "id": 76
  },
  {
    "name": "Nani",
    "position": "FW",
    "age": 37,
    "rating": 74,
    "nationality": "pt",
    "salary": 1000000,
    "id": 77
  },
  {
    "name": "Dani Carvajal",
    "position": "DF",
    "age": 32,
    "rating": 85,
    "nationality": "es",
    "salary": 6000000,
    "id": 78
  },
  {
    "name": "Eder Militao",
    "position": "DF",
    "age": 26,
    "rating": 86,
    "nationality": "br",
    "salary": 7000000,
    "id": 79
  },
  {
    "name": "David Alaba",
    "position": "DF",
    "age": 31,
    "rating": 85,
    "nationality": "at",
    "salary": 8000000,
    "id": 80
  },
  {
    "name": "Eduardo Camavinga",
    "position": "MF",
    "age": 21,
    "rating": 84,
    "nationality": "fr",
    "salary": 5000000,
    "id": 81
  },
  {
    "name": "Aurelien Tchouameni",
    "position": "MF",
    "age": 24,
    "rating": 85,
    "nationality": "fr",
    "salary": 6000000,
    "id": 82
  },
  {
    "name": "Rodrygo",
    "position": "FW",
    "age": 23,
    "rating": 86,
    "nationality": "br",
    "salary": 8000000,
    "id": 83
  },
  {
    "name": "Ronald Araujo",
    "position": "DF",
    "age": 25,
    "rating": 85,
    "nationality": "uy",
    "salary": 5000000,
    "id": 84
  },
  {
    "name": "Jules Kounde",
    "position": "DF",
    "age": 25,
    "rating": 84,
    "nationality": "fr",
    "salary": 6000000,
    "id": 85
  },
  {
    "name": "Alejandro Balde",
    "position": "DF",
    "age": 20,
    "rating": 82,
    "nationality": "es",
    "salary": 2000000,
    "id": 86
  },
  {
    "name": "Frenkie de Jong",
    "position": "MF",
    "age": 27,
    "rating": 87,
    "nationality": "nl",
    "salary": 11000000,
    "id": 87
  },
  {
    "name": "Ilkay Gundogan",
    "position": "MF",
    "age": 33,
    "rating": 86,
    "nationality": "de",
    "salary": 9000000,
    "id": 88
  },
  {
    "name": "Lamine Yamal",
    "position": "FW",
    "age": 16,
    "rating": 80,
    "nationality": "es",
    "salary": 1000000,
    "id": 89
  },
  {
    "name": "Raphinha",
    "position": "FW",
    "age": 27,
    "rating": 84,
    "nationality": "br",
    "salary": 6000000,
    "id": 90
  },
  {
    "name": "Nahuel Molina",
    "position": "DF",
    "age": 26,
    "rating": 82,
    "nationality": "ar",
    "salary": 3000000,
    "id": 91
  },
  {
    "name": "Jose Maria Gimenez",
    "position": "DF",
    "age": 29,
    "rating": 83,
    "nationality": "uy",
    "salary": 4000000,
    "id": 92
  },
  {
    "name": "Koke",
    "position": "MF",
    "age": 32,
    "rating": 83,
    "nationality": "es",
    "salary": 5000000,
    "id": 93
  },
  {
    "name": "Rodrigo De Paul",
    "position": "MF",
    "age": 30,
    "rating": 84,
    "nationality": "ar",
    "salary": 5000000,
    "id": 94
  },
  {
    "name": "Marcos Llorente",
    "position": "MF",
    "age": 29,
    "rating": 83,
    "nationality": "es",
    "salary": 4500000,
    "id": 95
  },
  {
    "name": "Alvaro Morata",
    "position": "FW",
    "age": 31,
    "rating": 83,
    "nationality": "es",
    "salary": 5000000,
    "id": 96
  },
  {
    "name": "Nico Williams",
    "position": "FW",
    "age": 21,
    "rating": 82,
    "nationality": "es",
    "salary": 3000000,
    "id": 97
  },
  {
    "name": "Mikel Oyarzabal",
    "position": "FW",
    "age": 27,
    "rating": 83,
    "nationality": "es",
    "salary": 4000000,
    "id": 98
  },
  {
    "name": "Kyle Walker",
    "position": "DF",
    "age": 33,
    "rating": 85,
    "nationality": "gb-eng",
    "salary": 7000000,
    "id": 99
  },
  {
    "name": "John Stones",
    "position": "DF",
    "age": 30,
    "rating": 85,
    "nationality": "gb-eng",
    "salary": 8000000,
    "id": 100
  },
  {
    "name": "Josko Gvardiol",
    "position": "DF",
    "age": 22,
    "rating": 84,
    "nationality": "hr",
    "salary": 6000000,
    "id": 101
  },
  {
    "name": "Mateo Kovacic",
    "position": "MF",
    "age": 30,
    "rating": 84,
    "nationality": "hr",
    "salary": 6000000,
    "id": 102
  },
  {
    "name": "Jack Grealish",
    "position": "FW",
    "age": 28,
    "rating": 84,
    "nationality": "gb-eng",
    "salary": 9000000,
    "id": 103
  },
  {
    "name": "Phil Foden",
    "position": "MF",
    "age": 24,
    "rating": 87,
    "nationality": "gb-eng",
    "salary": 10000000,
    "id": 104
  },
  {
    "name": "Julian Alvarez",
    "position": "FW",
    "age": 24,
    "rating": 85,
    "nationality": "ar",
    "salary": 5000000,
    "id": 105
  },
  {
    "name": "Ben White",
    "position": "DF",
    "age": 26,
    "rating": 83,
    "nationality": "gb-eng",
    "salary": 5000000,
    "id": 106
  },
  {
    "name": "Gabriel Magalhaes",
    "position": "DF",
    "age": 26,
    "rating": 84,
    "nationality": "br",
    "salary": 5000000,
    "id": 107
  },
  {
    "name": "Oleksandr Zinchenko",
    "position": "DF",
    "age": 27,
    "rating": 82,
    "nationality": "ua",
    "salary": 4500000,
    "id": 108
  },
  {
    "name": "Thomas Partey",
    "position": "MF",
    "age": 30,
    "rating": 83,
    "nationality": "gh",
    "salary": 6000000,
    "id": 109
  },
  {
    "name": "Kai Havertz",
    "position": "MF",
    "age": 25,
    "rating": 83,
    "nationality": "de",
    "salary": 8000000,
    "id": 110
  },
  {
    "name": "Gabriel Jesus",
    "position": "FW",
    "age": 27,
    "rating": 84,
    "nationality": "br",
    "salary": 8000000,
    "id": 111
  },
  {
    "name": "Gabriel Martinelli",
    "position": "FW",
    "age": 22,
    "rating": 83,
    "nationality": "br",
    "salary": 6000000,
    "id": 112
  },
  {
    "name": "Andrew Robertson",
    "position": "DF",
    "age": 30,
    "rating": 85,
    "nationality": "gb-sct",
    "salary": 7000000,
    "id": 113
  },
  {
    "name": "Ibrahima Konate",
    "position": "DF",
    "age": 25,
    "rating": 83,
    "nationality": "fr",
    "salary": 5000000,
    "id": 114
  },
  {
    "name": "Dominik Szoboszlai",
    "position": "MF",
    "age": 23,
    "rating": 84,
    "nationality": "hu",
    "salary": 6000000,
    "id": 115
  },
  {
    "name": "Alexis Mac Allister",
    "position": "MF",
    "age": 25,
    "rating": 84,
    "nationality": "ar",
    "salary": 6000000,
    "id": 116
  },
  {
    "name": "Luis Diaz",
    "position": "FW",
    "age": 27,
    "rating": 84,
    "nationality": "co",
    "salary": 6000000,
    "id": 117
  },
  {
    "name": "Darwin Nunez",
    "position": "FW",
    "age": 24,
    "rating": 83,
    "nationality": "uy",
    "salary": 7000000,
    "id": 118
  },
  {
    "name": "Bruno Guimaraes",
    "position": "MF",
    "age": 26,
    "rating": 85,
    "nationality": "br",
    "salary": 6500000,
    "id": 119
  },
  {
    "name": "Alexander Isak",
    "position": "FW",
    "age": 24,
    "rating": 83,
    "nationality": "se",
    "salary": 6000000,
    "id": 120
  },
  {
    "name": "Marcus Rashford",
    "position": "FW",
    "age": 26,
    "rating": 83,
    "nationality": "gb-eng",
    "salary": 9000000,
    "id": 121
  },
  {
    "name": "Casemiro",
    "position": "MF",
    "age": 32,
    "rating": 86,
    "nationality": "br",
    "salary": 11000000,
    "id": 122
  },
  {
    "name": "Manuel Neuer",
    "position": "GK",
    "age": 38,
    "rating": 87,
    "nationality": "de",
    "salary": 9000000,
    "id": 123
  },
  {
    "name": "Dayot Upamecano",
    "position": "DF",
    "age": 25,
    "rating": 84,
    "nationality": "fr",
    "salary": 6000000,
    "id": 124
  },
  {
    "name": "Kim Min-jae",
    "position": "DF",
    "age": 27,
    "rating": 85,
    "nationality": "kr",
    "salary": 7000000,
    "id": 125
  },
  {
    "name": "Matthijs de Ligt",
    "position": "DF",
    "age": 24,
    "rating": 85,
    "nationality": "nl",
    "salary": 8000000,
    "id": 126
  },
  {
    "name": "Leon Goretzka",
    "position": "MF",
    "age": 29,
    "rating": 84,
    "nationality": "de",
    "salary": 8000000,
    "id": 127
  },
  {
    "name": "Leroy Sane",
    "position": "FW",
    "age": 28,
    "rating": 85,
    "nationality": "de",
    "salary": 9000000,
    "id": 128
  },
  {
    "name": "Kingsley Coman",
    "position": "FW",
    "age": 27,
    "rating": 84,
    "nationality": "fr",
    "salary": 8000000,
    "id": 129
  },
  {
    "name": "Thomas Muller",
    "position": "FW",
    "age": 34,
    "rating": 83,
    "nationality": "de",
    "salary": 9000000,
    "id": 130
  },
  {
    "name": "Lukas Hradecky",
    "position": "GK",
    "age": 34,
    "rating": 83,
    "nationality": "fi",
    "salary": 3000000,
    "id": 131
  },
  {
    "name": "Edmond Tapsoba",
    "position": "DF",
    "age": 25,
    "rating": 83,
    "nationality": "bf",
    "salary": 3000000,
    "id": 132
  },
  {
    "name": "Jonathan Tah",
    "position": "DF",
    "age": 28,
    "rating": 83,
    "nationality": "de",
    "salary": 3500000,
    "id": 133
  },
  {
    "name": "Jeremie Frimpong",
    "position": "DF",
    "age": 23,
    "rating": 84,
    "nationality": "nl",
    "salary": 4000000,
    "id": 134
  },
  {
    "name": "Alejandro Grimaldo",
    "position": "DF",
    "age": 28,
    "rating": 85,
    "nationality": "es",
    "salary": 4500000,
    "id": 135
  },
  {
    "name": "Granit Xhaka",
    "position": "MF",
    "age": 31,
    "rating": 84,
    "nationality": "ch",
    "salary": 5000000,
    "id": 136
  },
  {
    "name": "Exequiel Palacios",
    "position": "MF",
    "age": 25,
    "rating": 82,
    "nationality": "ar",
    "salary": 3000000,
    "id": 137
  },
  {
    "name": "Jonas Hofmann",
    "position": "MF",
    "age": 31,
    "rating": 82,
    "nationality": "de",
    "salary": 3500000,
    "id": 138
  },
  {
    "name": "Patrik Schick",
    "position": "FW",
    "age": 28,
    "rating": 81,
    "nationality": "cz",
    "salary": 4000000,
    "id": 139
  },
  {
    "name": "Victor Boniface",
    "position": "FW",
    "age": 23,
    "rating": 82,
    "nationality": "ng",
    "salary": 2000000,
    "id": 140
  },
  {
    "name": "Gregor Kobel",
    "position": "GK",
    "age": 26,
    "rating": 85,
    "nationality": "ch",
    "salary": 4000000,
    "id": 141
  },
  {
    "name": "Nico Schlotterbeck",
    "position": "DF",
    "age": 24,
    "rating": 83,
    "nationality": "de",
    "salary": 3500000,
    "id": 142
  },
  {
    "name": "Mats Hummels",
    "position": "DF",
    "age": 35,
    "rating": 83,
    "nationality": "de",
    "salary": 5000000,
    "id": 143
  },
  {
    "name": "Emre Can",
    "position": "MF",
    "age": 30,
    "rating": 82,
    "nationality": "de",
    "salary": 4500000,
    "id": 144
  },
  {
    "name": "Marcel Sabitzer",
    "position": "MF",
    "age": 30,
    "rating": 82,
    "nationality": "at",
    "salary": 4500000,
    "id": 145
  },
  {
    "name": "Julian Brandt",
    "position": "MF",
    "age": 28,
    "rating": 84,
    "nationality": "de",
    "salary": 5000000,
    "id": 146
  },
  {
    "name": "Donyell Malen",
    "position": "FW",
    "age": 25,
    "rating": 82,
    "nationality": "nl",
    "salary": 4000000,
    "id": 147
  },
  {
    "name": "Niclas Fullkrug",
    "position": "FW",
    "age": 31,
    "rating": 81,
    "nationality": "de",
    "salary": 3500000,
    "id": 148
  },
  {
    "name": "Lois Openda",
    "position": "FW",
    "age": 24,
    "rating": 83,
    "nationality": "be",
    "salary": 4000000,
    "id": 149
  },
  {
    "name": "Xavi Simons",
    "position": "MF",
    "age": 21,
    "rating": 84,
    "nationality": "nl",
    "salary": 3000000,
    "id": 150
  },
  {
    "name": "Dani Olmo",
    "position": "MF",
    "age": 26,
    "rating": 83,
    "nationality": "es",
    "salary": 5000000,
    "id": 151
  },
  {
    "name": "Yann Sommer",
    "position": "GK",
    "age": 35,
    "rating": 84,
    "nationality": "ch",
    "salary": 3500000,
    "id": 152
  },
  {
    "name": "Alessandro Bastoni",
    "position": "DF",
    "age": 25,
    "rating": 85,
    "nationality": "it",
    "salary": 5000000,
    "id": 153
  },
  {
    "name": "Francesco Acerbi",
    "position": "DF",
    "age": 36,
    "rating": 83,
    "nationality": "it",
    "salary": 3000000,
    "id": 154
  },
  {
    "name": "Benjamin Pavard",
    "position": "DF",
    "age": 28,
    "rating": 84,
    "nationality": "fr",
    "salary": 4500000,
    "id": 155
  },
  {
    "name": "Denzel Dumfries",
    "position": "DF",
    "age": 28,
    "rating": 83,
    "nationality": "nl",
    "salary": 3500000,
    "id": 156
  },
  {
    "name": "Federico Dimarco",
    "position": "DF",
    "age": 26,
    "rating": 84,
    "nationality": "it",
    "salary": 4000000,
    "id": 157
  },
  {
    "name": "Nicolo Barella",
    "position": "MF",
    "age": 27,
    "rating": 86,
    "nationality": "it",
    "salary": 6000000,
    "id": 158
  },
  {
    "name": "Hakan Calhanoglu",
    "position": "MF",
    "age": 30,
    "rating": 86,
    "nationality": "tr",
    "salary": 6000000,
    "id": 159
  },
  {
    "name": "Henrikh Mkhitaryan",
    "position": "MF",
    "age": 35,
    "rating": 82,
    "nationality": "am",
    "salary": 4000000,
    "id": 160
  },
  {
    "name": "Marcus Thuram",
    "position": "FW",
    "age": 26,
    "rating": 83,
    "nationality": "fr",
    "salary": 5000000,
    "id": 161
  },
  {
    "name": "Mike Maignan",
    "position": "GK",
    "age": 28,
    "rating": 87,
    "nationality": "fr",
    "salary": 5000000,
    "id": 162
  },
  {
    "name": "Fikayo Tomori",
    "position": "DF",
    "age": 26,
    "rating": 83,
    "nationality": "gb-eng",
    "salary": 3500000,
    "id": 163
  },
  {
    "name": "Davide Calabria",
    "position": "DF",
    "age": 27,
    "rating": 81,
    "nationality": "it",
    "salary": 2500000,
    "id": 164
  },
  {
    "name": "Ruben Loftus-Cheek",
    "position": "MF",
    "age": 28,
    "rating": 81,
    "nationality": "gb-eng",
    "salary": 3500000,
    "id": 165
  },
  {
    "name": "Tijjani Reijnders",
    "position": "MF",
    "age": 25,
    "rating": 81,
    "nationality": "nl",
    "salary": 2000000,
    "id": 166
  },
  {
    "name": "Christian Pulisic",
    "position": "FW",
    "age": 25,
    "rating": 83,
    "nationality": "us",
    "salary": 4500000,
    "id": 167
  },
  {
    "name": "Olivier Giroud",
    "position": "FW",
    "age": 37,
    "rating": 82,
    "nationality": "fr",
    "salary": 4000000,
    "id": 168
  },
  {
    "name": "Wojciech Szczesny",
    "position": "GK",
    "age": 34,
    "rating": 84,
    "nationality": "pl",
    "salary": 6000000,
    "id": 169
  },
  {
    "name": "Gleison Bremer",
    "position": "DF",
    "age": 27,
    "rating": 84,
    "nationality": "br",
    "salary": 4500000,
    "id": 170
  },
  {
    "name": "Danilo",
    "position": "DF",
    "age": 32,
    "rating": 82,
    "nationality": "br",
    "salary": 4500000,
    "id": 171
  },
  {
    "id": 172,
    "name": "Player 172",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 173,
    "name": "Player 173",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 174,
    "name": "Player 174",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 175,
    "name": "Player 175",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 176,
    "name": "Player 176",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 177,
    "name": "Player 177",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 178,
    "name": "Player 178",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 179,
    "name": "Player 179",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 180,
    "name": "Player 180",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 181,
    "name": "Player 181",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 182,
    "name": "Player 182",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 183,
    "name": "Player 183",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 184,
    "name": "Player 184",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 185,
    "name": "Player 185",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 186,
    "name": "Player 186",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 187,
    "name": "Player 187",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 188,
    "name": "Player 188",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 189,
    "name": "Player 189",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 190,
    "name": "Player 190",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 191,
    "name": "Player 191",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 192,
    "name": "Player 192",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 193,
    "name": "Player 193",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 194,
    "name": "Player 194",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 195,
    "name": "Player 195",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 196,
    "name": "Player 196",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 197,
    "name": "Player 197",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 198,
    "name": "Player 198",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 199,
    "name": "Player 199",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 200,
    "name": "Player 200",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 201,
    "name": "Player 201",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 202,
    "name": "Player 202",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 203,
    "name": "Player 203",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 204,
    "name": "Player 204",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 205,
    "name": "Player 205",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 206,
    "name": "Player 206",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 207,
    "name": "Player 207",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 208,
    "name": "Player 208",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 209,
    "name": "Player 209",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 210,
    "name": "Player 210",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 211,
    "name": "Player 211",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 212,
    "name": "Player 212",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 213,
    "name": "Player 213",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 214,
    "name": "Player 214",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 215,
    "name": "Player 215",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 216,
    "name": "Player 216",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 217,
    "name": "Player 217",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 218,
    "name": "Player 218",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 219,
    "name": "Player 219",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 220,
    "name": "Player 220",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 221,
    "name": "Player 221",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 222,
    "name": "Player 222",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 223,
    "name": "Player 223",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 224,
    "name": "Player 224",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 225,
    "name": "Player 225",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 226,
    "name": "Player 226",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 227,
    "name": "Player 227",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 228,
    "name": "Player 228",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 229,
    "name": "Player 229",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 230,
    "name": "Player 230",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 231,
    "name": "Player 231",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 232,
    "name": "Player 232",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 233,
    "name": "Player 233",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 234,
    "name": "Player 234",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 235,
    "name": "Player 235",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 236,
    "name": "Player 236",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 237,
    "name": "Player 237",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 238,
    "name": "Player 238",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 239,
    "name": "Player 239",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 240,
    "name": "Player 240",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 241,
    "name": "Player 241",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 242,
    "name": "Player 242",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 243,
    "name": "Player 243",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 244,
    "name": "Player 244",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 245,
    "name": "Player 245",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 246,
    "name": "Player 246",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 247,
    "name": "Player 247",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 248,
    "name": "Player 248",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 249,
    "name": "Player 249",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 250,
    "name": "Player 250",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 251,
    "name": "Player 251",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 252,
    "name": "Player 252",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 253,
    "name": "Player 253",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 254,
    "name": "Player 254",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 255,
    "name": "Player 255",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 256,
    "name": "Player 256",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 257,
    "name": "Player 257",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 258,
    "name": "Player 258",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 259,
    "name": "Player 259",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 260,
    "name": "Player 260",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 261,
    "name": "Player 261",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 262,
    "name": "Player 262",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 263,
    "name": "Player 263",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 264,
    "name": "Player 264",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 265,
    "name": "Player 265",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 266,
    "name": "Player 266",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 267,
    "name": "Player 267",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 268,
    "name": "Player 268",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 269,
    "name": "Player 269",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 270,
    "name": "Player 270",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 271,
    "name": "Player 271",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 272,
    "name": "Player 272",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 273,
    "name": "Player 273",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 274,
    "name": "Player 274",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 275,
    "name": "Player 275",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 276,
    "name": "Player 276",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 277,
    "name": "Player 277",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 278,
    "name": "Player 278",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 279,
    "name": "Player 279",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 280,
    "name": "Player 280",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 281,
    "name": "Player 281",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 282,
    "name": "Player 282",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 283,
    "name": "Player 283",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 284,
    "name": "Player 284",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 285,
    "name": "Player 285",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 286,
    "name": "Player 286",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 287,
    "name": "Player 287",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 288,
    "name": "Player 288",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 289,
    "name": "Player 289",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 290,
    "name": "Player 290",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 291,
    "name": "Player 291",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 292,
    "name": "Player 292",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 293,
    "name": "Player 293",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 294,
    "name": "Player 294",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 295,
    "name": "Player 295",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 296,
    "name": "Player 296",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 297,
    "name": "Player 297",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 298,
    "name": "Player 298",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 299,
    "name": "Player 299",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  },
  {
    "id": 300,
    "name": "Player 300",
    "position": "MF",
    "age": 22,
    "rating": 70,
    "nationality": "un",
    "salary": 500000
  }
];
const metrics = [
  {
    "player_id": 1,
    "consistency_score": 80,
    "injury_risk": 38,
    "contribution_score": 83,
    "market_value": 12500000
  },
  {
    "player_id": 2,
    "consistency_score": 90,
    "injury_risk": 28,
    "contribution_score": 68,
    "market_value": 9000000
  },
  {
    "player_id": 3,
    "consistency_score": 77,
    "injury_risk": 61,
    "contribution_score": 74,
    "market_value": 10000000
  },
  {
    "player_id": 4,
    "consistency_score": 78,
    "injury_risk": 51,
    "contribution_score": 86,
    "market_value": 11000000
  },
  {
    "player_id": 5,
    "consistency_score": 80,
    "injury_risk": 18,
    "contribution_score": 72,
    "market_value": 7500000
  },
  {
    "player_id": 6,
    "consistency_score": 75,
    "injury_risk": 52,
    "contribution_score": 84,
    "market_value": 22500000
  },
  {
    "player_id": 7,
    "consistency_score": 95,
    "injury_risk": 77,
    "contribution_score": 91,
    "market_value": 17500000
  },
  {
    "player_id": 8,
    "consistency_score": 92,
    "injury_risk": 67,
    "contribution_score": 70,
    "market_value": 15000000
  },
  {
    "player_id": 9,
    "consistency_score": 83,
    "injury_risk": 56,
    "contribution_score": 61,
    "market_value": 21000000
  },
  {
    "player_id": 10,
    "consistency_score": 94,
    "injury_risk": 63,
    "contribution_score": 93,
    "market_value": 20000000
  },
  {
    "player_id": 11,
    "consistency_score": 94,
    "injury_risk": 24,
    "contribution_score": 76,
    "market_value": 25000000
  },
  {
    "player_id": 12,
    "consistency_score": 84,
    "injury_risk": 11,
    "contribution_score": 64,
    "market_value": 4000000
  },
  {
    "player_id": 13,
    "consistency_score": 91,
    "injury_risk": 17,
    "contribution_score": 84,
    "market_value": 15000000
  },
  {
    "player_id": 14,
    "consistency_score": 72,
    "injury_risk": 57,
    "contribution_score": 78,
    "market_value": 6000000
  },
  {
    "player_id": 15,
    "consistency_score": 76,
    "injury_risk": 44,
    "contribution_score": 76,
    "market_value": 5000000
  },
  {
    "player_id": 16,
    "consistency_score": 76,
    "injury_risk": 14,
    "contribution_score": 72,
    "market_value": 12500000
  },
  {
    "player_id": 17,
    "consistency_score": 78,
    "injury_risk": 78,
    "contribution_score": 93,
    "market_value": 20000000
  },
  {
    "player_id": 18,
    "consistency_score": 85,
    "injury_risk": 40,
    "contribution_score": 95,
    "market_value": 100000000
  },
  {
    "player_id": 19,
    "consistency_score": 77,
    "injury_risk": 23,
    "contribution_score": 93,
    "market_value": 75000000
  },
  {
    "player_id": 20,
    "consistency_score": 80,
    "injury_risk": 69,
    "contribution_score": 68,
    "market_value": 90000000
  },
  {
    "player_id": 21,
    "consistency_score": 72,
    "injury_risk": 20,
    "contribution_score": 83,
    "market_value": 60000000
  },
  {
    "player_id": 22,
    "consistency_score": 91,
    "injury_risk": 77,
    "contribution_score": 93,
    "market_value": 50000000
  },
  {
    "player_id": 23,
    "consistency_score": 76,
    "injury_risk": 65,
    "contribution_score": 87,
    "market_value": 55000000
  },
  {
    "player_id": 24,
    "consistency_score": 86,
    "injury_risk": 22,
    "contribution_score": 84,
    "market_value": 50000000
  },
  {
    "player_id": 25,
    "consistency_score": 93,
    "injury_risk": 25,
    "contribution_score": 92,
    "market_value": 55000000
  },
  {
    "player_id": 26,
    "consistency_score": 81,
    "injury_risk": 57,
    "contribution_score": 91,
    "market_value": 45000000
  },
  {
    "player_id": 27,
    "consistency_score": 83,
    "injury_risk": 28,
    "contribution_score": 93,
    "market_value": 45000000
  },
  {
    "player_id": 28,
    "consistency_score": 95,
    "injury_risk": 39,
    "contribution_score": 84,
    "market_value": 50000000
  },
  {
    "player_id": 29,
    "consistency_score": 95,
    "injury_risk": 42,
    "contribution_score": 90,
    "market_value": 40000000
  },
  {
    "player_id": 30,
    "consistency_score": 77,
    "injury_risk": 34,
    "contribution_score": 78,
    "market_value": 45000000
  },
  {
    "player_id": 31,
    "consistency_score": 83,
    "injury_risk": 23,
    "contribution_score": 87,
    "market_value": 40000000
  },
  {
    "player_id": 32,
    "consistency_score": 90,
    "injury_risk": 80,
    "contribution_score": 73,
    "market_value": 35000000
  },
  {
    "player_id": 33,
    "consistency_score": 94,
    "injury_risk": 34,
    "contribution_score": 79,
    "market_value": 60000000
  },
  {
    "player_id": 34,
    "consistency_score": 86,
    "injury_risk": 34,
    "contribution_score": 74,
    "market_value": 40000000
  },
  {
    "player_id": 35,
    "consistency_score": 81,
    "injury_risk": 69,
    "contribution_score": 70,
    "market_value": 45000000
  },
  {
    "player_id": 36,
    "consistency_score": 86,
    "injury_risk": 13,
    "contribution_score": 88,
    "market_value": 50000000
  },
  {
    "player_id": 37,
    "consistency_score": 87,
    "injury_risk": 35,
    "contribution_score": 84,
    "market_value": 35000000
  },
  {
    "player_id": 38,
    "consistency_score": 91,
    "injury_risk": 33,
    "contribution_score": 72,
    "market_value": 35000000
  },
  {
    "player_id": 39,
    "consistency_score": 72,
    "injury_risk": 15,
    "contribution_score": 83,
    "market_value": 40000000
  },
  {
    "player_id": 40,
    "consistency_score": 92,
    "injury_risk": 36,
    "contribution_score": 82,
    "market_value": 30000000
  },
  {
    "player_id": 41,
    "consistency_score": 73,
    "injury_risk": 23,
    "contribution_score": 74,
    "market_value": 35000000
  },
  {
    "player_id": 42,
    "consistency_score": 79,
    "injury_risk": 66,
    "contribution_score": 91,
    "market_value": 40000000
  },
  {
    "player_id": 43,
    "consistency_score": 80,
    "injury_risk": 57,
    "contribution_score": 79,
    "market_value": 35000000
  },
  {
    "player_id": 44,
    "consistency_score": 71,
    "injury_risk": 16,
    "contribution_score": 80,
    "market_value": 40000000
  },
  {
    "player_id": 45,
    "consistency_score": 90,
    "injury_risk": 41,
    "contribution_score": 82,
    "market_value": 25000000
  },
  {
    "player_id": 46,
    "consistency_score": 70,
    "injury_risk": 60,
    "contribution_score": 68,
    "market_value": 20000000
  },
  {
    "player_id": 47,
    "consistency_score": 82,
    "injury_risk": 47,
    "contribution_score": 75,
    "market_value": 30000000
  },
  {
    "player_id": 48,
    "consistency_score": 80,
    "injury_risk": 17,
    "contribution_score": 94,
    "market_value": 25000000
  },
  {
    "player_id": 49,
    "consistency_score": 73,
    "injury_risk": 21,
    "contribution_score": 79,
    "market_value": 45000000
  },
  {
    "player_id": 50,
    "consistency_score": 81,
    "injury_risk": 10,
    "contribution_score": 94,
    "market_value": 25000000
  },
  {
    "player_id": 51,
    "consistency_score": 81,
    "injury_risk": 15,
    "contribution_score": 82,
    "market_value": 35000000
  },
  {
    "player_id": 52,
    "consistency_score": 84,
    "injury_risk": 13,
    "contribution_score": 74,
    "market_value": 30000000
  },
  {
    "player_id": 53,
    "consistency_score": 92,
    "injury_risk": 52,
    "contribution_score": 91,
    "market_value": 35000000
  },
  {
    "player_id": 54,
    "consistency_score": 81,
    "injury_risk": 73,
    "contribution_score": 90,
    "market_value": 30000000
  },
  {
    "player_id": 55,
    "consistency_score": 75,
    "injury_risk": 12,
    "contribution_score": 74,
    "market_value": 45000000
  },
  {
    "player_id": 56,
    "consistency_score": 76,
    "injury_risk": 41,
    "contribution_score": 89,
    "market_value": 40000000
  },
  {
    "player_id": 57,
    "consistency_score": 79,
    "injury_risk": 66,
    "contribution_score": 72,
    "market_value": 45000000
  },
  {
    "player_id": 58,
    "consistency_score": 93,
    "injury_risk": 74,
    "contribution_score": 76,
    "market_value": 12500000
  },
  {
    "player_id": 59,
    "consistency_score": 78,
    "injury_risk": 43,
    "contribution_score": 94,
    "market_value": 30000000
  },
  {
    "player_id": 60,
    "consistency_score": 91,
    "injury_risk": 63,
    "contribution_score": 77,
    "market_value": 14500000
  },
  {
    "player_id": 61,
    "consistency_score": 71,
    "injury_risk": 46,
    "contribution_score": 92,
    "market_value": 14000000
  },
  {
    "player_id": 62,
    "consistency_score": 92,
    "injury_risk": 14,
    "contribution_score": 85,
    "market_value": 16000000
  },
  {
    "player_id": 63,
    "consistency_score": 85,
    "injury_risk": 65,
    "contribution_score": 75,
    "market_value": 5000000
  },
  {
    "player_id": 64,
    "consistency_score": 80,
    "injury_risk": 54,
    "contribution_score": 79,
    "market_value": 4000000
  },
  {
    "player_id": 65,
    "consistency_score": 91,
    "injury_risk": 35,
    "contribution_score": 74,
    "market_value": 6500000
  },
  {
    "player_id": 66,
    "consistency_score": 91,
    "injury_risk": 50,
    "contribution_score": 60,
    "market_value": 8500000
  },
  {
    "player_id": 67,
    "consistency_score": 80,
    "injury_risk": 25,
    "contribution_score": 91,
    "market_value": 17500000
  },
  {
    "player_id": 68,
    "consistency_score": 83,
    "injury_risk": 59,
    "contribution_score": 95,
    "market_value": 20000000
  },
  {
    "player_id": 69,
    "consistency_score": 76,
    "injury_risk": 71,
    "contribution_score": 75,
    "market_value": 7500000
  },
  {
    "player_id": 70,
    "consistency_score": 74,
    "injury_risk": 46,
    "contribution_score": 75,
    "market_value": 2500000
  },
  {
    "player_id": 71,
    "consistency_score": 86,
    "injury_risk": 33,
    "contribution_score": 76,
    "market_value": 7500000
  },
  {
    "player_id": 72,
    "consistency_score": 74,
    "injury_risk": 50,
    "contribution_score": 79,
    "market_value": 7500000
  },
  {
    "player_id": 73,
    "consistency_score": 92,
    "injury_risk": 31,
    "contribution_score": 83,
    "market_value": 7500000
  },
  {
    "player_id": 74,
    "consistency_score": 91,
    "injury_risk": 63,
    "contribution_score": 79,
    "market_value": 6000000
  },
  {
    "player_id": 75,
    "consistency_score": 93,
    "injury_risk": 59,
    "contribution_score": 93,
    "market_value": 9000000
  },
  {
    "player_id": 76,
    "consistency_score": 74,
    "injury_risk": 65,
    "contribution_score": 74,
    "market_value": 10000000
  },
  {
    "player_id": 77,
    "consistency_score": 86,
    "injury_risk": 10,
    "contribution_score": 65,
    "market_value": 5000000
  },
  {
    "player_id": 78,
    "consistency_score": 78,
    "injury_risk": 68,
    "contribution_score": 92,
    "market_value": 30000000
  },
  {
    "player_id": 79,
    "consistency_score": 83,
    "injury_risk": 66,
    "contribution_score": 86,
    "market_value": 35000000
  },
  {
    "player_id": 80,
    "consistency_score": 92,
    "injury_risk": 27,
    "contribution_score": 92,
    "market_value": 40000000
  },
  {
    "player_id": 81,
    "consistency_score": 77,
    "injury_risk": 33,
    "contribution_score": 80,
    "market_value": 25000000
  },
  {
    "player_id": 82,
    "consistency_score": 71,
    "injury_risk": 54,
    "contribution_score": 86,
    "market_value": 30000000
  },
  {
    "player_id": 83,
    "consistency_score": 73,
    "injury_risk": 39,
    "contribution_score": 69,
    "market_value": 40000000
  },
  {
    "player_id": 84,
    "consistency_score": 87,
    "injury_risk": 67,
    "contribution_score": 82,
    "market_value": 25000000
  },
  {
    "player_id": 85,
    "consistency_score": 72,
    "injury_risk": 41,
    "contribution_score": 64,
    "market_value": 30000000
  },
  {
    "player_id": 86,
    "consistency_score": 75,
    "injury_risk": 27,
    "contribution_score": 94,
    "market_value": 10000000
  },
  {
    "player_id": 87,
    "consistency_score": 94,
    "injury_risk": 64,
    "contribution_score": 68,
    "market_value": 55000000
  },
  {
    "player_id": 88,
    "consistency_score": 74,
    "injury_risk": 26,
    "contribution_score": 69,
    "market_value": 45000000
  },
  {
    "player_id": 89,
    "consistency_score": 86,
    "injury_risk": 61,
    "contribution_score": 61,
    "market_value": 5000000
  },
  {
    "player_id": 90,
    "consistency_score": 70,
    "injury_risk": 80,
    "contribution_score": 71,
    "market_value": 30000000
  },
  {
    "player_id": 91,
    "consistency_score": 78,
    "injury_risk": 45,
    "contribution_score": 94,
    "market_value": 15000000
  },
  {
    "player_id": 92,
    "consistency_score": 84,
    "injury_risk": 67,
    "contribution_score": 66,
    "market_value": 20000000
  },
  {
    "player_id": 93,
    "consistency_score": 79,
    "injury_risk": 35,
    "contribution_score": 94,
    "market_value": 25000000
  },
  {
    "player_id": 94,
    "consistency_score": 71,
    "injury_risk": 39,
    "contribution_score": 87,
    "market_value": 25000000
  },
  {
    "player_id": 95,
    "consistency_score": 94,
    "injury_risk": 69,
    "contribution_score": 84,
    "market_value": 22500000
  },
  {
    "player_id": 96,
    "consistency_score": 84,
    "injury_risk": 44,
    "contribution_score": 81,
    "market_value": 25000000
  },
  {
    "player_id": 97,
    "consistency_score": 70,
    "injury_risk": 78,
    "contribution_score": 82,
    "market_value": 15000000
  },
  {
    "player_id": 98,
    "consistency_score": 81,
    "injury_risk": 34,
    "contribution_score": 68,
    "market_value": 20000000
  },
  {
    "player_id": 99,
    "consistency_score": 88,
    "injury_risk": 36,
    "contribution_score": 90,
    "market_value": 35000000
  },
  {
    "player_id": 100,
    "consistency_score": 85,
    "injury_risk": 78,
    "contribution_score": 63,
    "market_value": 40000000
  },
  {
    "player_id": 101,
    "consistency_score": 73,
    "injury_risk": 23,
    "contribution_score": 82,
    "market_value": 30000000
  },
  {
    "player_id": 102,
    "consistency_score": 80,
    "injury_risk": 19,
    "contribution_score": 81,
    "market_value": 30000000
  },
  {
    "player_id": 103,
    "consistency_score": 82,
    "injury_risk": 10,
    "contribution_score": 77,
    "market_value": 45000000
  },
  {
    "player_id": 104,
    "consistency_score": 76,
    "injury_risk": 31,
    "contribution_score": 62,
    "market_value": 50000000
  },
  {
    "player_id": 105,
    "consistency_score": 86,
    "injury_risk": 47,
    "contribution_score": 82,
    "market_value": 25000000
  },
  {
    "player_id": 106,
    "consistency_score": 76,
    "injury_risk": 14,
    "contribution_score": 89,
    "market_value": 25000000
  },
  {
    "player_id": 107,
    "consistency_score": 93,
    "injury_risk": 18,
    "contribution_score": 85,
    "market_value": 25000000
  },
  {
    "player_id": 108,
    "consistency_score": 76,
    "injury_risk": 17,
    "contribution_score": 62,
    "market_value": 22500000
  },
  {
    "player_id": 109,
    "consistency_score": 81,
    "injury_risk": 64,
    "contribution_score": 80,
    "market_value": 30000000
  },
  {
    "player_id": 110,
    "consistency_score": 91,
    "injury_risk": 62,
    "contribution_score": 77,
    "market_value": 40000000
  },
  {
    "player_id": 111,
    "consistency_score": 86,
    "injury_risk": 73,
    "contribution_score": 92,
    "market_value": 40000000
  },
  {
    "player_id": 112,
    "consistency_score": 76,
    "injury_risk": 60,
    "contribution_score": 88,
    "market_value": 30000000
  },
  {
    "player_id": 113,
    "consistency_score": 82,
    "injury_risk": 47,
    "contribution_score": 65,
    "market_value": 35000000
  },
  {
    "player_id": 114,
    "consistency_score": 89,
    "injury_risk": 69,
    "contribution_score": 83,
    "market_value": 25000000
  },
  {
    "player_id": 115,
    "consistency_score": 72,
    "injury_risk": 15,
    "contribution_score": 82,
    "market_value": 30000000
  },
  {
    "player_id": 116,
    "consistency_score": 91,
    "injury_risk": 38,
    "contribution_score": 65,
    "market_value": 30000000
  },
  {
    "player_id": 117,
    "consistency_score": 85,
    "injury_risk": 49,
    "contribution_score": 68,
    "market_value": 30000000
  },
  {
    "player_id": 118,
    "consistency_score": 72,
    "injury_risk": 43,
    "contribution_score": 65,
    "market_value": 35000000
  },
  {
    "player_id": 119,
    "consistency_score": 90,
    "injury_risk": 70,
    "contribution_score": 93,
    "market_value": 32500000
  },
  {
    "player_id": 120,
    "consistency_score": 73,
    "injury_risk": 47,
    "contribution_score": 78,
    "market_value": 30000000
  },
  {
    "player_id": 121,
    "consistency_score": 95,
    "injury_risk": 23,
    "contribution_score": 85,
    "market_value": 45000000
  },
  {
    "player_id": 122,
    "consistency_score": 70,
    "injury_risk": 29,
    "contribution_score": 92,
    "market_value": 55000000
  },
  {
    "player_id": 123,
    "consistency_score": 80,
    "injury_risk": 38,
    "contribution_score": 79,
    "market_value": 45000000
  },
  {
    "player_id": 124,
    "consistency_score": 75,
    "injury_risk": 66,
    "contribution_score": 71,
    "market_value": 30000000
  },
  {
    "player_id": 125,
    "consistency_score": 91,
    "injury_risk": 49,
    "contribution_score": 88,
    "market_value": 35000000
  },
  {
    "player_id": 126,
    "consistency_score": 94,
    "injury_risk": 71,
    "contribution_score": 88,
    "market_value": 40000000
  },
  {
    "player_id": 127,
    "consistency_score": 72,
    "injury_risk": 27,
    "contribution_score": 94,
    "market_value": 40000000
  },
  {
    "player_id": 128,
    "consistency_score": 75,
    "injury_risk": 66,
    "contribution_score": 95,
    "market_value": 45000000
  },
  {
    "player_id": 129,
    "consistency_score": 92,
    "injury_risk": 60,
    "contribution_score": 71,
    "market_value": 40000000
  },
  {
    "player_id": 130,
    "consistency_score": 93,
    "injury_risk": 61,
    "contribution_score": 86,
    "market_value": 45000000
  },
  {
    "player_id": 131,
    "consistency_score": 72,
    "injury_risk": 55,
    "contribution_score": 61,
    "market_value": 15000000
  },
  {
    "player_id": 132,
    "consistency_score": 77,
    "injury_risk": 41,
    "contribution_score": 61,
    "market_value": 15000000
  },
  {
    "player_id": 133,
    "consistency_score": 76,
    "injury_risk": 70,
    "contribution_score": 71,
    "market_value": 17500000
  },
  {
    "player_id": 134,
    "consistency_score": 78,
    "injury_risk": 27,
    "contribution_score": 73,
    "market_value": 20000000
  },
  {
    "player_id": 135,
    "consistency_score": 94,
    "injury_risk": 21,
    "contribution_score": 62,
    "market_value": 22500000
  },
  {
    "player_id": 136,
    "consistency_score": 70,
    "injury_risk": 26,
    "contribution_score": 90,
    "market_value": 25000000
  },
  {
    "player_id": 137,
    "consistency_score": 83,
    "injury_risk": 55,
    "contribution_score": 84,
    "market_value": 15000000
  },
  {
    "player_id": 138,
    "consistency_score": 74,
    "injury_risk": 69,
    "contribution_score": 83,
    "market_value": 17500000
  },
  {
    "player_id": 139,
    "consistency_score": 90,
    "injury_risk": 62,
    "contribution_score": 83,
    "market_value": 20000000
  },
  {
    "player_id": 140,
    "consistency_score": 73,
    "injury_risk": 14,
    "contribution_score": 75,
    "market_value": 10000000
  },
  {
    "player_id": 141,
    "consistency_score": 79,
    "injury_risk": 72,
    "contribution_score": 76,
    "market_value": 20000000
  },
  {
    "player_id": 142,
    "consistency_score": 94,
    "injury_risk": 60,
    "contribution_score": 68,
    "market_value": 17500000
  },
  {
    "player_id": 143,
    "consistency_score": 90,
    "injury_risk": 80,
    "contribution_score": 95,
    "market_value": 25000000
  },
  {
    "player_id": 144,
    "consistency_score": 93,
    "injury_risk": 66,
    "contribution_score": 75,
    "market_value": 22500000
  },
  {
    "player_id": 145,
    "consistency_score": 76,
    "injury_risk": 65,
    "contribution_score": 86,
    "market_value": 22500000
  },
  {
    "player_id": 146,
    "consistency_score": 95,
    "injury_risk": 42,
    "contribution_score": 94,
    "market_value": 25000000
  },
  {
    "player_id": 147,
    "consistency_score": 85,
    "injury_risk": 22,
    "contribution_score": 94,
    "market_value": 20000000
  },
  {
    "player_id": 148,
    "consistency_score": 95,
    "injury_risk": 12,
    "contribution_score": 83,
    "market_value": 17500000
  },
  {
    "player_id": 149,
    "consistency_score": 78,
    "injury_risk": 14,
    "contribution_score": 66,
    "market_value": 20000000
  },
  {
    "player_id": 150,
    "consistency_score": 71,
    "injury_risk": 75,
    "contribution_score": 70,
    "market_value": 15000000
  },
  {
    "player_id": 151,
    "consistency_score": 81,
    "injury_risk": 74,
    "contribution_score": 93,
    "market_value": 25000000
  },
  {
    "player_id": 152,
    "consistency_score": 90,
    "injury_risk": 37,
    "contribution_score": 85,
    "market_value": 17500000
  },
  {
    "player_id": 153,
    "consistency_score": 78,
    "injury_risk": 46,
    "contribution_score": 76,
    "market_value": 25000000
  },
  {
    "player_id": 154,
    "consistency_score": 71,
    "injury_risk": 41,
    "contribution_score": 76,
    "market_value": 15000000
  },
  {
    "player_id": 155,
    "consistency_score": 74,
    "injury_risk": 59,
    "contribution_score": 80,
    "market_value": 22500000
  },
  {
    "player_id": 156,
    "consistency_score": 94,
    "injury_risk": 60,
    "contribution_score": 93,
    "market_value": 17500000
  },
  {
    "player_id": 157,
    "consistency_score": 87,
    "injury_risk": 73,
    "contribution_score": 80,
    "market_value": 20000000
  },
  {
    "player_id": 158,
    "consistency_score": 74,
    "injury_risk": 43,
    "contribution_score": 84,
    "market_value": 30000000
  },
  {
    "player_id": 159,
    "consistency_score": 93,
    "injury_risk": 61,
    "contribution_score": 60,
    "market_value": 30000000
  },
  {
    "player_id": 160,
    "consistency_score": 81,
    "injury_risk": 78,
    "contribution_score": 72,
    "market_value": 20000000
  },
  {
    "player_id": 161,
    "consistency_score": 77,
    "injury_risk": 40,
    "contribution_score": 62,
    "market_value": 25000000
  },
  {
    "player_id": 162,
    "consistency_score": 81,
    "injury_risk": 55,
    "contribution_score": 90,
    "market_value": 25000000
  },
  {
    "player_id": 163,
    "consistency_score": 82,
    "injury_risk": 49,
    "contribution_score": 83,
    "market_value": 17500000
  },
  {
    "player_id": 164,
    "consistency_score": 93,
    "injury_risk": 45,
    "contribution_score": 79,
    "market_value": 12500000
  },
  {
    "player_id": 165,
    "consistency_score": 92,
    "injury_risk": 60,
    "contribution_score": 62,
    "market_value": 17500000
  },
  {
    "player_id": 166,
    "consistency_score": 83,
    "injury_risk": 80,
    "contribution_score": 82,
    "market_value": 10000000
  },
  {
    "player_id": 167,
    "consistency_score": 89,
    "injury_risk": 80,
    "contribution_score": 91,
    "market_value": 22500000
  },
  {
    "player_id": 168,
    "consistency_score": 86,
    "injury_risk": 40,
    "contribution_score": 74,
    "market_value": 20000000
  },
  {
    "player_id": 169,
    "consistency_score": 95,
    "injury_risk": 27,
    "contribution_score": 87,
    "market_value": 30000000
  },
  {
    "player_id": 170,
    "consistency_score": 88,
    "injury_risk": 69,
    "contribution_score": 78,
    "market_value": 22500000
  },
  {
    "player_id": 171,
    "consistency_score": 91,
    "injury_risk": 25,
    "contribution_score": 68,
    "market_value": 22500000
  },
  {
    "player_id": 172,
    "consistency_score": 70,
    "injury_risk": 24,
    "contribution_score": 66,
    "market_value": 2500000
  },
  {
    "player_id": 173,
    "consistency_score": 87,
    "injury_risk": 51,
    "contribution_score": 64,
    "market_value": 2500000
  },
  {
    "player_id": 174,
    "consistency_score": 85,
    "injury_risk": 42,
    "contribution_score": 60,
    "market_value": 2500000
  },
  {
    "player_id": 175,
    "consistency_score": 92,
    "injury_risk": 47,
    "contribution_score": 91,
    "market_value": 2500000
  },
  {
    "player_id": 176,
    "consistency_score": 86,
    "injury_risk": 74,
    "contribution_score": 89,
    "market_value": 2500000
  },
  {
    "player_id": 177,
    "consistency_score": 84,
    "injury_risk": 36,
    "contribution_score": 84,
    "market_value": 2500000
  },
  {
    "player_id": 178,
    "consistency_score": 86,
    "injury_risk": 39,
    "contribution_score": 60,
    "market_value": 2500000
  },
  {
    "player_id": 179,
    "consistency_score": 90,
    "injury_risk": 27,
    "contribution_score": 70,
    "market_value": 2500000
  },
  {
    "player_id": 180,
    "consistency_score": 81,
    "injury_risk": 29,
    "contribution_score": 81,
    "market_value": 2500000
  },
  {
    "player_id": 181,
    "consistency_score": 76,
    "injury_risk": 40,
    "contribution_score": 76,
    "market_value": 2500000
  },
  {
    "player_id": 182,
    "consistency_score": 89,
    "injury_risk": 79,
    "contribution_score": 82,
    "market_value": 2500000
  },
  {
    "player_id": 183,
    "consistency_score": 74,
    "injury_risk": 24,
    "contribution_score": 83,
    "market_value": 2500000
  },
  {
    "player_id": 184,
    "consistency_score": 72,
    "injury_risk": 54,
    "contribution_score": 69,
    "market_value": 2500000
  },
  {
    "player_id": 185,
    "consistency_score": 73,
    "injury_risk": 10,
    "contribution_score": 67,
    "market_value": 2500000
  },
  {
    "player_id": 186,
    "consistency_score": 80,
    "injury_risk": 29,
    "contribution_score": 75,
    "market_value": 2500000
  },
  {
    "player_id": 187,
    "consistency_score": 92,
    "injury_risk": 54,
    "contribution_score": 80,
    "market_value": 2500000
  },
  {
    "player_id": 188,
    "consistency_score": 95,
    "injury_risk": 15,
    "contribution_score": 83,
    "market_value": 2500000
  },
  {
    "player_id": 189,
    "consistency_score": 81,
    "injury_risk": 53,
    "contribution_score": 79,
    "market_value": 2500000
  },
  {
    "player_id": 190,
    "consistency_score": 73,
    "injury_risk": 40,
    "contribution_score": 70,
    "market_value": 2500000
  },
  {
    "player_id": 191,
    "consistency_score": 80,
    "injury_risk": 29,
    "contribution_score": 62,
    "market_value": 2500000
  },
  {
    "player_id": 192,
    "consistency_score": 89,
    "injury_risk": 33,
    "contribution_score": 64,
    "market_value": 2500000
  },
  {
    "player_id": 193,
    "consistency_score": 90,
    "injury_risk": 48,
    "contribution_score": 65,
    "market_value": 2500000
  },
  {
    "player_id": 194,
    "consistency_score": 78,
    "injury_risk": 70,
    "contribution_score": 86,
    "market_value": 2500000
  },
  {
    "player_id": 195,
    "consistency_score": 71,
    "injury_risk": 20,
    "contribution_score": 86,
    "market_value": 2500000
  },
  {
    "player_id": 196,
    "consistency_score": 81,
    "injury_risk": 27,
    "contribution_score": 72,
    "market_value": 2500000
  },
  {
    "player_id": 197,
    "consistency_score": 91,
    "injury_risk": 51,
    "contribution_score": 64,
    "market_value": 2500000
  },
  {
    "player_id": 198,
    "consistency_score": 78,
    "injury_risk": 60,
    "contribution_score": 85,
    "market_value": 2500000
  },
  {
    "player_id": 199,
    "consistency_score": 85,
    "injury_risk": 10,
    "contribution_score": 60,
    "market_value": 2500000
  },
  {
    "player_id": 200,
    "consistency_score": 70,
    "injury_risk": 34,
    "contribution_score": 79,
    "market_value": 2500000
  },
  {
    "player_id": 201,
    "consistency_score": 79,
    "injury_risk": 19,
    "contribution_score": 68,
    "market_value": 2500000
  },
  {
    "player_id": 202,
    "consistency_score": 74,
    "injury_risk": 19,
    "contribution_score": 82,
    "market_value": 2500000
  },
  {
    "player_id": 203,
    "consistency_score": 77,
    "injury_risk": 32,
    "contribution_score": 60,
    "market_value": 2500000
  },
  {
    "player_id": 204,
    "consistency_score": 87,
    "injury_risk": 44,
    "contribution_score": 83,
    "market_value": 2500000
  },
  {
    "player_id": 205,
    "consistency_score": 78,
    "injury_risk": 72,
    "contribution_score": 85,
    "market_value": 2500000
  },
  {
    "player_id": 206,
    "consistency_score": 75,
    "injury_risk": 77,
    "contribution_score": 93,
    "market_value": 2500000
  },
  {
    "player_id": 207,
    "consistency_score": 79,
    "injury_risk": 56,
    "contribution_score": 80,
    "market_value": 2500000
  },
  {
    "player_id": 208,
    "consistency_score": 75,
    "injury_risk": 23,
    "contribution_score": 75,
    "market_value": 2500000
  },
  {
    "player_id": 209,
    "consistency_score": 71,
    "injury_risk": 31,
    "contribution_score": 68,
    "market_value": 2500000
  },
  {
    "player_id": 210,
    "consistency_score": 71,
    "injury_risk": 27,
    "contribution_score": 79,
    "market_value": 2500000
  },
  {
    "player_id": 211,
    "consistency_score": 88,
    "injury_risk": 20,
    "contribution_score": 68,
    "market_value": 2500000
  },
  {
    "player_id": 212,
    "consistency_score": 92,
    "injury_risk": 30,
    "contribution_score": 80,
    "market_value": 2500000
  },
  {
    "player_id": 213,
    "consistency_score": 86,
    "injury_risk": 28,
    "contribution_score": 91,
    "market_value": 2500000
  },
  {
    "player_id": 214,
    "consistency_score": 95,
    "injury_risk": 41,
    "contribution_score": 68,
    "market_value": 2500000
  },
  {
    "player_id": 215,
    "consistency_score": 90,
    "injury_risk": 74,
    "contribution_score": 62,
    "market_value": 2500000
  },
  {
    "player_id": 216,
    "consistency_score": 88,
    "injury_risk": 56,
    "contribution_score": 82,
    "market_value": 2500000
  },
  {
    "player_id": 217,
    "consistency_score": 93,
    "injury_risk": 76,
    "contribution_score": 83,
    "market_value": 2500000
  },
  {
    "player_id": 218,
    "consistency_score": 73,
    "injury_risk": 53,
    "contribution_score": 81,
    "market_value": 2500000
  },
  {
    "player_id": 219,
    "consistency_score": 93,
    "injury_risk": 67,
    "contribution_score": 79,
    "market_value": 2500000
  },
  {
    "player_id": 220,
    "consistency_score": 90,
    "injury_risk": 79,
    "contribution_score": 82,
    "market_value": 2500000
  },
  {
    "player_id": 221,
    "consistency_score": 83,
    "injury_risk": 29,
    "contribution_score": 80,
    "market_value": 2500000
  },
  {
    "player_id": 222,
    "consistency_score": 85,
    "injury_risk": 61,
    "contribution_score": 78,
    "market_value": 2500000
  },
  {
    "player_id": 223,
    "consistency_score": 75,
    "injury_risk": 52,
    "contribution_score": 76,
    "market_value": 2500000
  },
  {
    "player_id": 224,
    "consistency_score": 90,
    "injury_risk": 77,
    "contribution_score": 95,
    "market_value": 2500000
  },
  {
    "player_id": 225,
    "consistency_score": 89,
    "injury_risk": 49,
    "contribution_score": 80,
    "market_value": 2500000
  },
  {
    "player_id": 226,
    "consistency_score": 84,
    "injury_risk": 72,
    "contribution_score": 63,
    "market_value": 2500000
  },
  {
    "player_id": 227,
    "consistency_score": 84,
    "injury_risk": 71,
    "contribution_score": 80,
    "market_value": 2500000
  },
  {
    "player_id": 228,
    "consistency_score": 75,
    "injury_risk": 20,
    "contribution_score": 66,
    "market_value": 2500000
  },
  {
    "player_id": 229,
    "consistency_score": 85,
    "injury_risk": 46,
    "contribution_score": 70,
    "market_value": 2500000
  },
  {
    "player_id": 230,
    "consistency_score": 88,
    "injury_risk": 53,
    "contribution_score": 74,
    "market_value": 2500000
  },
  {
    "player_id": 231,
    "consistency_score": 90,
    "injury_risk": 78,
    "contribution_score": 92,
    "market_value": 2500000
  },
  {
    "player_id": 232,
    "consistency_score": 81,
    "injury_risk": 25,
    "contribution_score": 68,
    "market_value": 2500000
  },
  {
    "player_id": 233,
    "consistency_score": 92,
    "injury_risk": 78,
    "contribution_score": 60,
    "market_value": 2500000
  },
  {
    "player_id": 234,
    "consistency_score": 75,
    "injury_risk": 61,
    "contribution_score": 62,
    "market_value": 2500000
  },
  {
    "player_id": 235,
    "consistency_score": 74,
    "injury_risk": 22,
    "contribution_score": 82,
    "market_value": 2500000
  },
  {
    "player_id": 236,
    "consistency_score": 80,
    "injury_risk": 57,
    "contribution_score": 80,
    "market_value": 2500000
  },
  {
    "player_id": 237,
    "consistency_score": 74,
    "injury_risk": 39,
    "contribution_score": 71,
    "market_value": 2500000
  },
  {
    "player_id": 238,
    "consistency_score": 72,
    "injury_risk": 19,
    "contribution_score": 82,
    "market_value": 2500000
  },
  {
    "player_id": 239,
    "consistency_score": 95,
    "injury_risk": 60,
    "contribution_score": 61,
    "market_value": 2500000
  },
  {
    "player_id": 240,
    "consistency_score": 78,
    "injury_risk": 71,
    "contribution_score": 92,
    "market_value": 2500000
  },
  {
    "player_id": 241,
    "consistency_score": 86,
    "injury_risk": 33,
    "contribution_score": 64,
    "market_value": 2500000
  },
  {
    "player_id": 242,
    "consistency_score": 78,
    "injury_risk": 18,
    "contribution_score": 92,
    "market_value": 2500000
  },
  {
    "player_id": 243,
    "consistency_score": 85,
    "injury_risk": 39,
    "contribution_score": 91,
    "market_value": 2500000
  },
  {
    "player_id": 244,
    "consistency_score": 80,
    "injury_risk": 21,
    "contribution_score": 95,
    "market_value": 2500000
  },
  {
    "player_id": 245,
    "consistency_score": 72,
    "injury_risk": 46,
    "contribution_score": 89,
    "market_value": 2500000
  },
  {
    "player_id": 246,
    "consistency_score": 88,
    "injury_risk": 60,
    "contribution_score": 62,
    "market_value": 2500000
  },
  {
    "player_id": 247,
    "consistency_score": 77,
    "injury_risk": 43,
    "contribution_score": 75,
    "market_value": 2500000
  },
  {
    "player_id": 248,
    "consistency_score": 88,
    "injury_risk": 58,
    "contribution_score": 76,
    "market_value": 2500000
  },
  {
    "player_id": 249,
    "consistency_score": 74,
    "injury_risk": 18,
    "contribution_score": 92,
    "market_value": 2500000
  },
  {
    "player_id": 250,
    "consistency_score": 81,
    "injury_risk": 76,
    "contribution_score": 67,
    "market_value": 2500000
  },
  {
    "player_id": 251,
    "consistency_score": 76,
    "injury_risk": 40,
    "contribution_score": 87,
    "market_value": 2500000
  },
  {
    "player_id": 252,
    "consistency_score": 81,
    "injury_risk": 34,
    "contribution_score": 71,
    "market_value": 2500000
  },
  {
    "player_id": 253,
    "consistency_score": 73,
    "injury_risk": 10,
    "contribution_score": 62,
    "market_value": 2500000
  },
  {
    "player_id": 254,
    "consistency_score": 78,
    "injury_risk": 66,
    "contribution_score": 86,
    "market_value": 2500000
  },
  {
    "player_id": 255,
    "consistency_score": 75,
    "injury_risk": 75,
    "contribution_score": 68,
    "market_value": 2500000
  },
  {
    "player_id": 256,
    "consistency_score": 73,
    "injury_risk": 75,
    "contribution_score": 63,
    "market_value": 2500000
  },
  {
    "player_id": 257,
    "consistency_score": 73,
    "injury_risk": 44,
    "contribution_score": 79,
    "market_value": 2500000
  },
  {
    "player_id": 258,
    "consistency_score": 70,
    "injury_risk": 66,
    "contribution_score": 73,
    "market_value": 2500000
  },
  {
    "player_id": 259,
    "consistency_score": 87,
    "injury_risk": 26,
    "contribution_score": 82,
    "market_value": 2500000
  },
  {
    "player_id": 260,
    "consistency_score": 71,
    "injury_risk": 13,
    "contribution_score": 67,
    "market_value": 2500000
  },
  {
    "player_id": 261,
    "consistency_score": 86,
    "injury_risk": 42,
    "contribution_score": 62,
    "market_value": 2500000
  },
  {
    "player_id": 262,
    "consistency_score": 85,
    "injury_risk": 38,
    "contribution_score": 81,
    "market_value": 2500000
  },
  {
    "player_id": 263,
    "consistency_score": 80,
    "injury_risk": 42,
    "contribution_score": 76,
    "market_value": 2500000
  },
  {
    "player_id": 264,
    "consistency_score": 88,
    "injury_risk": 76,
    "contribution_score": 83,
    "market_value": 2500000
  },
  {
    "player_id": 265,
    "consistency_score": 71,
    "injury_risk": 21,
    "contribution_score": 89,
    "market_value": 2500000
  },
  {
    "player_id": 266,
    "consistency_score": 72,
    "injury_risk": 24,
    "contribution_score": 60,
    "market_value": 2500000
  },
  {
    "player_id": 267,
    "consistency_score": 71,
    "injury_risk": 35,
    "contribution_score": 93,
    "market_value": 2500000
  },
  {
    "player_id": 268,
    "consistency_score": 86,
    "injury_risk": 27,
    "contribution_score": 82,
    "market_value": 2500000
  },
  {
    "player_id": 269,
    "consistency_score": 75,
    "injury_risk": 31,
    "contribution_score": 70,
    "market_value": 2500000
  },
  {
    "player_id": 270,
    "consistency_score": 86,
    "injury_risk": 69,
    "contribution_score": 72,
    "market_value": 2500000
  },
  {
    "player_id": 271,
    "consistency_score": 75,
    "injury_risk": 17,
    "contribution_score": 68,
    "market_value": 2500000
  },
  {
    "player_id": 272,
    "consistency_score": 94,
    "injury_risk": 47,
    "contribution_score": 93,
    "market_value": 2500000
  },
  {
    "player_id": 273,
    "consistency_score": 84,
    "injury_risk": 58,
    "contribution_score": 76,
    "market_value": 2500000
  },
  {
    "player_id": 274,
    "consistency_score": 92,
    "injury_risk": 16,
    "contribution_score": 64,
    "market_value": 2500000
  },
  {
    "player_id": 275,
    "consistency_score": 72,
    "injury_risk": 71,
    "contribution_score": 71,
    "market_value": 2500000
  },
  {
    "player_id": 276,
    "consistency_score": 84,
    "injury_risk": 23,
    "contribution_score": 83,
    "market_value": 2500000
  },
  {
    "player_id": 277,
    "consistency_score": 93,
    "injury_risk": 39,
    "contribution_score": 80,
    "market_value": 2500000
  },
  {
    "player_id": 278,
    "consistency_score": 75,
    "injury_risk": 72,
    "contribution_score": 61,
    "market_value": 2500000
  },
  {
    "player_id": 279,
    "consistency_score": 88,
    "injury_risk": 12,
    "contribution_score": 79,
    "market_value": 2500000
  },
  {
    "player_id": 280,
    "consistency_score": 92,
    "injury_risk": 60,
    "contribution_score": 60,
    "market_value": 2500000
  },
  {
    "player_id": 281,
    "consistency_score": 71,
    "injury_risk": 11,
    "contribution_score": 84,
    "market_value": 2500000
  },
  {
    "player_id": 282,
    "consistency_score": 82,
    "injury_risk": 77,
    "contribution_score": 86,
    "market_value": 2500000
  },
  {
    "player_id": 283,
    "consistency_score": 72,
    "injury_risk": 26,
    "contribution_score": 72,
    "market_value": 2500000
  },
  {
    "player_id": 284,
    "consistency_score": 70,
    "injury_risk": 10,
    "contribution_score": 60,
    "market_value": 2500000
  },
  {
    "player_id": 285,
    "consistency_score": 71,
    "injury_risk": 14,
    "contribution_score": 82,
    "market_value": 2500000
  },
  {
    "player_id": 286,
    "consistency_score": 90,
    "injury_risk": 44,
    "contribution_score": 64,
    "market_value": 2500000
  },
  {
    "player_id": 287,
    "consistency_score": 91,
    "injury_risk": 24,
    "contribution_score": 84,
    "market_value": 2500000
  },
  {
    "player_id": 288,
    "consistency_score": 72,
    "injury_risk": 48,
    "contribution_score": 64,
    "market_value": 2500000
  },
  {
    "player_id": 289,
    "consistency_score": 83,
    "injury_risk": 19,
    "contribution_score": 61,
    "market_value": 2500000
  },
  {
    "player_id": 290,
    "consistency_score": 88,
    "injury_risk": 41,
    "contribution_score": 94,
    "market_value": 2500000
  },
  {
    "player_id": 291,
    "consistency_score": 75,
    "injury_risk": 56,
    "contribution_score": 76,
    "market_value": 2500000
  },
  {
    "player_id": 292,
    "consistency_score": 93,
    "injury_risk": 11,
    "contribution_score": 89,
    "market_value": 2500000
  },
  {
    "player_id": 293,
    "consistency_score": 79,
    "injury_risk": 58,
    "contribution_score": 62,
    "market_value": 2500000
  },
  {
    "player_id": 294,
    "consistency_score": 87,
    "injury_risk": 54,
    "contribution_score": 64,
    "market_value": 2500000
  },
  {
    "player_id": 295,
    "consistency_score": 77,
    "injury_risk": 21,
    "contribution_score": 79,
    "market_value": 2500000
  },
  {
    "player_id": 296,
    "consistency_score": 87,
    "injury_risk": 79,
    "contribution_score": 81,
    "market_value": 2500000
  },
  {
    "player_id": 297,
    "consistency_score": 81,
    "injury_risk": 41,
    "contribution_score": 66,
    "market_value": 2500000
  },
  {
    "player_id": 298,
    "consistency_score": 78,
    "injury_risk": 20,
    "contribution_score": 73,
    "market_value": 2500000
  },
  {
    "player_id": 299,
    "consistency_score": 88,
    "injury_risk": 44,
    "contribution_score": 77,
    "market_value": 2500000
  },
  {
    "player_id": 300,
    "consistency_score": 77,
    "injury_risk": 62,
    "contribution_score": 75,
    "market_value": 2500000
  }
];
const player_stats = [
  {
    "player_id": 1,
    "season": "2023/24",
    "matches_played": 17,
    "goals": 8,
    "assists": 12,
    "avg_rating": 8.4
  },
  {
    "player_id": 2,
    "season": "2023/24",
    "matches_played": 17,
    "goals": 0,
    "assists": 15,
    "avg_rating": 7.8
  },
  {
    "player_id": 3,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 2,
    "assists": 8,
    "avg_rating": 7.9
  },
  {
    "player_id": 4,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 3,
    "assists": 3,
    "avg_rating": 8.0
  },
  {
    "player_id": 5,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 7,
    "assists": 6,
    "avg_rating": 7.7
  },
  {
    "player_id": 6,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 0,
    "assists": 11,
    "avg_rating": 8.2
  },
  {
    "player_id": 7,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 2,
    "assists": 12,
    "avg_rating": 8.1
  },
  {
    "player_id": 8,
    "season": "2023/24",
    "matches_played": 10,
    "goals": 7,
    "assists": 9,
    "avg_rating": 8.3
  },
  {
    "player_id": 9,
    "season": "2023/24",
    "matches_played": 21,
    "goals": 18,
    "assists": 9,
    "avg_rating": 8.5
  },
  {
    "player_id": 10,
    "season": "2023/24",
    "matches_played": 18,
    "goals": 29,
    "assists": 6,
    "avg_rating": 8.4
  },
  {
    "player_id": 11,
    "season": "2023/24",
    "matches_played": 33,
    "goals": 9,
    "assists": 0,
    "avg_rating": 8.1
  },
  {
    "player_id": 12,
    "season": "2023/24",
    "matches_played": 17,
    "goals": 10,
    "assists": 8,
    "avg_rating": 7.4
  },
  {
    "player_id": 13,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 8,
    "assists": 12,
    "avg_rating": 7.9
  },
  {
    "player_id": 14,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 1,
    "assists": 12,
    "avg_rating": 7.6
  },
  {
    "player_id": 15,
    "season": "2023/24",
    "matches_played": 33,
    "goals": 3,
    "assists": 15,
    "avg_rating": 7.8
  },
  {
    "player_id": 16,
    "season": "2023/24",
    "matches_played": 31,
    "goals": 6,
    "assists": 1,
    "avg_rating": 8.0
  },
  {
    "player_id": 17,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 30,
    "assists": 2,
    "avg_rating": 8.3
  },
  {
    "player_id": 18,
    "season": "2023/24",
    "matches_played": 10,
    "goals": 26,
    "assists": 3,
    "avg_rating": 9.3
  },
  {
    "player_id": 19,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 26,
    "assists": 9,
    "avg_rating": 9.1
  },
  {
    "player_id": 20,
    "season": "2023/24",
    "matches_played": 29,
    "goals": 21,
    "assists": 6,
    "avg_rating": 9.1
  },
  {
    "player_id": 21,
    "season": "2023/24",
    "matches_played": 25,
    "goals": 0,
    "assists": 10,
    "avg_rating": 9.1
  },
  {
    "player_id": 22,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 6,
    "assists": 3,
    "avg_rating": 8.9
  },
  {
    "player_id": 23,
    "season": "2023/24",
    "matches_played": 25,
    "goals": 10,
    "assists": 3,
    "avg_rating": 9.0
  },
  {
    "player_id": 24,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 11,
    "assists": 1,
    "avg_rating": 8.9
  },
  {
    "player_id": 25,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 26,
    "assists": 15,
    "avg_rating": 8.9
  },
  {
    "player_id": 26,
    "season": "2023/24",
    "matches_played": 21,
    "goals": 3,
    "assists": 10,
    "avg_rating": 8.8
  },
  {
    "player_id": 27,
    "season": "2023/24",
    "matches_played": 14,
    "goals": 5,
    "assists": 3,
    "avg_rating": 8.9
  },
  {
    "player_id": 28,
    "season": "2023/24",
    "matches_played": 36,
    "goals": 2,
    "assists": 4,
    "avg_rating": 8.9
  },
  {
    "player_id": 29,
    "season": "2023/24",
    "matches_played": 18,
    "goals": 2,
    "assists": 10,
    "avg_rating": 8.9
  },
  {
    "player_id": 30,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 4,
    "assists": 2,
    "avg_rating": 9.0
  },
  {
    "player_id": 31,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 5,
    "assists": 15,
    "avg_rating": 8.7
  },
  {
    "player_id": 32,
    "season": "2023/24",
    "matches_played": 16,
    "goals": 0,
    "assists": 9,
    "avg_rating": 8.7
  },
  {
    "player_id": 33,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 28,
    "assists": 12,
    "avg_rating": 9.0
  },
  {
    "player_id": 34,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 23,
    "assists": 14,
    "avg_rating": 8.7
  },
  {
    "player_id": 35,
    "season": "2023/24",
    "matches_played": 10,
    "goals": 29,
    "assists": 4,
    "avg_rating": 8.8
  },
  {
    "player_id": 36,
    "season": "2023/24",
    "matches_played": 36,
    "goals": 5,
    "assists": 0,
    "avg_rating": 8.8
  },
  {
    "player_id": 37,
    "season": "2023/24",
    "matches_played": 17,
    "goals": 0,
    "assists": 2,
    "avg_rating": 8.6
  },
  {
    "player_id": 38,
    "season": "2023/24",
    "matches_played": 14,
    "goals": 2,
    "assists": 7,
    "avg_rating": 8.7
  },
  {
    "player_id": 39,
    "season": "2023/24",
    "matches_played": 13,
    "goals": 5,
    "assists": 8,
    "avg_rating": 8.7
  },
  {
    "player_id": 40,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 1,
    "assists": 13,
    "avg_rating": 8.6
  },
  {
    "player_id": 41,
    "season": "2023/24",
    "matches_played": 28,
    "goals": 8,
    "assists": 9,
    "avg_rating": 8.8
  },
  {
    "player_id": 42,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 1,
    "assists": 8,
    "avg_rating": 8.9
  },
  {
    "player_id": 43,
    "season": "2023/24",
    "matches_played": 23,
    "goals": 8,
    "assists": 9,
    "avg_rating": 8.8
  },
  {
    "player_id": 44,
    "season": "2023/24",
    "matches_played": 21,
    "goals": 2,
    "assists": 8,
    "avg_rating": 8.8
  },
  {
    "player_id": 45,
    "season": "2023/24",
    "matches_played": 10,
    "goals": 7,
    "assists": 11,
    "avg_rating": 8.6
  },
  {
    "player_id": 46,
    "season": "2023/24",
    "matches_played": 23,
    "goals": 9,
    "assists": 1,
    "avg_rating": 8.3
  },
  {
    "player_id": 47,
    "season": "2023/24",
    "matches_played": 27,
    "goals": 0,
    "assists": 10,
    "avg_rating": 8.6
  },
  {
    "player_id": 48,
    "season": "2023/24",
    "matches_played": 14,
    "goals": 0,
    "assists": 1,
    "avg_rating": 8.5
  },
  {
    "player_id": 49,
    "season": "2023/24",
    "matches_played": 29,
    "goals": 7,
    "assists": 14,
    "avg_rating": 8.8
  },
  {
    "player_id": 50,
    "season": "2023/24",
    "matches_played": 25,
    "goals": 14,
    "assists": 1,
    "avg_rating": 8.6
  },
  {
    "player_id": 51,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 11,
    "assists": 1,
    "avg_rating": 8.6
  },
  {
    "player_id": 52,
    "season": "2023/24",
    "matches_played": 35,
    "goals": 3,
    "assists": 7,
    "avg_rating": 8.5
  },
  {
    "player_id": 53,
    "season": "2023/24",
    "matches_played": 29,
    "goals": 1,
    "assists": 2,
    "avg_rating": 8.4
  },
  {
    "player_id": 54,
    "season": "2023/24",
    "matches_played": 13,
    "goals": 4,
    "assists": 5,
    "avg_rating": 8.4
  },
  {
    "player_id": 55,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 9,
    "assists": 14,
    "avg_rating": 8.8
  },
  {
    "player_id": 56,
    "season": "2023/24",
    "matches_played": 15,
    "goals": 9,
    "assists": 11,
    "avg_rating": 8.6
  },
  {
    "player_id": 57,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 18,
    "assists": 12,
    "avg_rating": 8.7
  },
  {
    "player_id": 58,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 10,
    "assists": 8,
    "avg_rating": 8.2
  },
  {
    "player_id": 59,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 26,
    "assists": 6,
    "avg_rating": 8.3
  },
  {
    "player_id": 60,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 18,
    "assists": 5,
    "avg_rating": 8.0
  },
  {
    "player_id": 61,
    "season": "2023/24",
    "matches_played": 15,
    "goals": 10,
    "assists": 10,
    "avg_rating": 8.2
  },
  {
    "player_id": 62,
    "season": "2023/24",
    "matches_played": 13,
    "goals": 8,
    "assists": 13,
    "avg_rating": 8.1
  },
  {
    "player_id": 63,
    "season": "2023/24",
    "matches_played": 33,
    "goals": 14,
    "assists": 2,
    "avg_rating": 7.9
  },
  {
    "player_id": 64,
    "season": "2023/24",
    "matches_played": 20,
    "goals": 1,
    "assists": 10,
    "avg_rating": 7.8
  },
  {
    "player_id": 65,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 1,
    "assists": 15,
    "avg_rating": 7.9
  },
  {
    "player_id": 66,
    "season": "2023/24",
    "matches_played": 20,
    "goals": 5,
    "assists": 13,
    "avg_rating": 8.0
  },
  {
    "player_id": 67,
    "season": "2023/24",
    "matches_played": 10,
    "goals": 4,
    "assists": 4,
    "avg_rating": 8.3
  },
  {
    "player_id": 68,
    "season": "2023/24",
    "matches_played": 35,
    "goals": 4,
    "assists": 7,
    "avg_rating": 8.2
  },
  {
    "player_id": 69,
    "season": "2023/24",
    "matches_played": 21,
    "goals": 20,
    "assists": 14,
    "avg_rating": 7.7
  },
  {
    "player_id": 70,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 22,
    "assists": 3,
    "avg_rating": 7.5
  },
  {
    "player_id": 71,
    "season": "2023/24",
    "matches_played": 36,
    "goals": 4,
    "assists": 6,
    "avg_rating": 7.9
  },
  {
    "player_id": 72,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 6,
    "assists": 13,
    "avg_rating": 7.8
  },
  {
    "player_id": 73,
    "season": "2023/24",
    "matches_played": 33,
    "goals": 8,
    "assists": 12,
    "avg_rating": 7.9
  },
  {
    "player_id": 74,
    "season": "2023/24",
    "matches_played": 29,
    "goals": 0,
    "assists": 14,
    "avg_rating": 7.5
  },
  {
    "player_id": 75,
    "season": "2023/24",
    "matches_played": 17,
    "goals": 17,
    "assists": 3,
    "avg_rating": 7.7
  },
  {
    "player_id": 76,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 28,
    "assists": 7,
    "avg_rating": 7.6
  },
  {
    "player_id": 77,
    "season": "2023/24",
    "matches_played": 16,
    "goals": 26,
    "assists": 2,
    "avg_rating": 7.4
  },
  {
    "player_id": 78,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 0,
    "assists": 6,
    "avg_rating": 8.5
  },
  {
    "player_id": 79,
    "season": "2023/24",
    "matches_played": 16,
    "goals": 2,
    "assists": 14,
    "avg_rating": 8.6
  },
  {
    "player_id": 80,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 2,
    "assists": 15,
    "avg_rating": 8.5
  },
  {
    "player_id": 81,
    "season": "2023/24",
    "matches_played": 10,
    "goals": 0,
    "assists": 2,
    "avg_rating": 8.4
  },
  {
    "player_id": 82,
    "season": "2023/24",
    "matches_played": 13,
    "goals": 1,
    "assists": 4,
    "avg_rating": 8.5
  },
  {
    "player_id": 83,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 21,
    "assists": 5,
    "avg_rating": 8.6
  },
  {
    "player_id": 84,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 5,
    "assists": 15,
    "avg_rating": 8.5
  },
  {
    "player_id": 85,
    "season": "2023/24",
    "matches_played": 18,
    "goals": 5,
    "assists": 8,
    "avg_rating": 8.4
  },
  {
    "player_id": 86,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 5,
    "assists": 13,
    "avg_rating": 8.2
  },
  {
    "player_id": 87,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 5,
    "assists": 6,
    "avg_rating": 8.7
  },
  {
    "player_id": 88,
    "season": "2023/24",
    "matches_played": 28,
    "goals": 8,
    "assists": 10,
    "avg_rating": 8.6
  },
  {
    "player_id": 89,
    "season": "2023/24",
    "matches_played": 29,
    "goals": 17,
    "assists": 11,
    "avg_rating": 8.0
  },
  {
    "player_id": 90,
    "season": "2023/24",
    "matches_played": 16,
    "goals": 29,
    "assists": 2,
    "avg_rating": 8.4
  },
  {
    "player_id": 91,
    "season": "2023/24",
    "matches_played": 18,
    "goals": 4,
    "assists": 3,
    "avg_rating": 8.2
  },
  {
    "player_id": 92,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 8,
    "assists": 13,
    "avg_rating": 8.3
  },
  {
    "player_id": 93,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 0,
    "assists": 6,
    "avg_rating": 8.3
  },
  {
    "player_id": 94,
    "season": "2023/24",
    "matches_played": 29,
    "goals": 10,
    "assists": 9,
    "avg_rating": 8.4
  },
  {
    "player_id": 95,
    "season": "2023/24",
    "matches_played": 25,
    "goals": 7,
    "assists": 14,
    "avg_rating": 8.3
  },
  {
    "player_id": 96,
    "season": "2023/24",
    "matches_played": 20,
    "goals": 28,
    "assists": 7,
    "avg_rating": 8.3
  },
  {
    "player_id": 97,
    "season": "2023/24",
    "matches_played": 20,
    "goals": 6,
    "assists": 12,
    "avg_rating": 8.2
  },
  {
    "player_id": 98,
    "season": "2023/24",
    "matches_played": 16,
    "goals": 27,
    "assists": 7,
    "avg_rating": 8.3
  },
  {
    "player_id": 99,
    "season": "2023/24",
    "matches_played": 35,
    "goals": 9,
    "assists": 10,
    "avg_rating": 8.5
  },
  {
    "player_id": 100,
    "season": "2023/24",
    "matches_played": 18,
    "goals": 1,
    "assists": 2,
    "avg_rating": 8.5
  },
  {
    "player_id": 101,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 9,
    "assists": 7,
    "avg_rating": 8.4
  },
  {
    "player_id": 102,
    "season": "2023/24",
    "matches_played": 14,
    "goals": 1,
    "assists": 4,
    "avg_rating": 8.4
  },
  {
    "player_id": 103,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 30,
    "assists": 7,
    "avg_rating": 8.4
  },
  {
    "player_id": 104,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 1,
    "assists": 1,
    "avg_rating": 8.7
  },
  {
    "player_id": 105,
    "season": "2023/24",
    "matches_played": 25,
    "goals": 6,
    "assists": 6,
    "avg_rating": 8.5
  },
  {
    "player_id": 106,
    "season": "2023/24",
    "matches_played": 31,
    "goals": 4,
    "assists": 12,
    "avg_rating": 8.3
  },
  {
    "player_id": 107,
    "season": "2023/24",
    "matches_played": 10,
    "goals": 4,
    "assists": 6,
    "avg_rating": 8.4
  },
  {
    "player_id": 108,
    "season": "2023/24",
    "matches_played": 11,
    "goals": 10,
    "assists": 1,
    "avg_rating": 8.2
  },
  {
    "player_id": 109,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 7,
    "assists": 6,
    "avg_rating": 8.3
  },
  {
    "player_id": 110,
    "season": "2023/24",
    "matches_played": 11,
    "goals": 0,
    "assists": 7,
    "avg_rating": 8.3
  },
  {
    "player_id": 111,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 13,
    "assists": 8,
    "avg_rating": 8.4
  },
  {
    "player_id": 112,
    "season": "2023/24",
    "matches_played": 16,
    "goals": 2,
    "assists": 15,
    "avg_rating": 8.3
  },
  {
    "player_id": 113,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 7,
    "assists": 15,
    "avg_rating": 8.5
  },
  {
    "player_id": 114,
    "season": "2023/24",
    "matches_played": 15,
    "goals": 10,
    "assists": 3,
    "avg_rating": 8.3
  },
  {
    "player_id": 115,
    "season": "2023/24",
    "matches_played": 16,
    "goals": 4,
    "assists": 14,
    "avg_rating": 8.4
  },
  {
    "player_id": 116,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 8,
    "assists": 1,
    "avg_rating": 8.4
  },
  {
    "player_id": 117,
    "season": "2023/24",
    "matches_played": 23,
    "goals": 0,
    "assists": 6,
    "avg_rating": 8.4
  },
  {
    "player_id": 118,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 20,
    "assists": 10,
    "avg_rating": 8.3
  },
  {
    "player_id": 119,
    "season": "2023/24",
    "matches_played": 13,
    "goals": 6,
    "assists": 6,
    "avg_rating": 8.5
  },
  {
    "player_id": 120,
    "season": "2023/24",
    "matches_played": 14,
    "goals": 17,
    "assists": 1,
    "avg_rating": 8.3
  },
  {
    "player_id": 121,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 12,
    "assists": 14,
    "avg_rating": 8.3
  },
  {
    "player_id": 122,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 1,
    "assists": 0,
    "avg_rating": 8.6
  },
  {
    "player_id": 123,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 7,
    "assists": 6,
    "avg_rating": 8.7
  },
  {
    "player_id": 124,
    "season": "2023/24",
    "matches_played": 28,
    "goals": 10,
    "assists": 3,
    "avg_rating": 8.4
  },
  {
    "player_id": 125,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 6,
    "assists": 1,
    "avg_rating": 8.5
  },
  {
    "player_id": 126,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 10,
    "assists": 7,
    "avg_rating": 8.5
  },
  {
    "player_id": 127,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 10,
    "assists": 3,
    "avg_rating": 8.4
  },
  {
    "player_id": 128,
    "season": "2023/24",
    "matches_played": 24,
    "goals": 24,
    "assists": 3,
    "avg_rating": 8.5
  },
  {
    "player_id": 129,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 22,
    "assists": 2,
    "avg_rating": 8.4
  },
  {
    "player_id": 130,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 24,
    "assists": 3,
    "avg_rating": 8.3
  },
  {
    "player_id": 131,
    "season": "2023/24",
    "matches_played": 13,
    "goals": 4,
    "assists": 4,
    "avg_rating": 8.3
  },
  {
    "player_id": 132,
    "season": "2023/24",
    "matches_played": 33,
    "goals": 1,
    "assists": 14,
    "avg_rating": 8.3
  },
  {
    "player_id": 133,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 0,
    "assists": 11,
    "avg_rating": 8.3
  },
  {
    "player_id": 134,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 6,
    "assists": 10,
    "avg_rating": 8.4
  },
  {
    "player_id": 135,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 10,
    "assists": 7,
    "avg_rating": 8.5
  },
  {
    "player_id": 136,
    "season": "2023/24",
    "matches_played": 17,
    "goals": 4,
    "assists": 0,
    "avg_rating": 8.4
  },
  {
    "player_id": 137,
    "season": "2023/24",
    "matches_played": 24,
    "goals": 1,
    "assists": 13,
    "avg_rating": 8.2
  },
  {
    "player_id": 138,
    "season": "2023/24",
    "matches_played": 28,
    "goals": 4,
    "assists": 13,
    "avg_rating": 8.2
  },
  {
    "player_id": 139,
    "season": "2023/24",
    "matches_played": 11,
    "goals": 12,
    "assists": 7,
    "avg_rating": 8.1
  },
  {
    "player_id": 140,
    "season": "2023/24",
    "matches_played": 28,
    "goals": 30,
    "assists": 15,
    "avg_rating": 8.2
  },
  {
    "player_id": 141,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 4,
    "assists": 7,
    "avg_rating": 8.5
  },
  {
    "player_id": 142,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 2,
    "assists": 11,
    "avg_rating": 8.3
  },
  {
    "player_id": 143,
    "season": "2023/24",
    "matches_played": 16,
    "goals": 3,
    "assists": 3,
    "avg_rating": 8.3
  },
  {
    "player_id": 144,
    "season": "2023/24",
    "matches_played": 13,
    "goals": 1,
    "assists": 14,
    "avg_rating": 8.2
  },
  {
    "player_id": 145,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 10,
    "assists": 7,
    "avg_rating": 8.2
  },
  {
    "player_id": 146,
    "season": "2023/24",
    "matches_played": 28,
    "goals": 4,
    "assists": 15,
    "avg_rating": 8.4
  },
  {
    "player_id": 147,
    "season": "2023/24",
    "matches_played": 21,
    "goals": 20,
    "assists": 8,
    "avg_rating": 8.2
  },
  {
    "player_id": 148,
    "season": "2023/24",
    "matches_played": 17,
    "goals": 1,
    "assists": 13,
    "avg_rating": 8.1
  },
  {
    "player_id": 149,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 0,
    "assists": 2,
    "avg_rating": 8.3
  },
  {
    "player_id": 150,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 6,
    "assists": 5,
    "avg_rating": 8.4
  },
  {
    "player_id": 151,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 9,
    "assists": 7,
    "avg_rating": 8.3
  },
  {
    "player_id": 152,
    "season": "2023/24",
    "matches_played": 14,
    "goals": 0,
    "assists": 3,
    "avg_rating": 8.4
  },
  {
    "player_id": 153,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 1,
    "assists": 11,
    "avg_rating": 8.5
  },
  {
    "player_id": 154,
    "season": "2023/24",
    "matches_played": 24,
    "goals": 6,
    "assists": 4,
    "avg_rating": 8.3
  },
  {
    "player_id": 155,
    "season": "2023/24",
    "matches_played": 33,
    "goals": 1,
    "assists": 9,
    "avg_rating": 8.4
  },
  {
    "player_id": 156,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 10,
    "assists": 2,
    "avg_rating": 8.3
  },
  {
    "player_id": 157,
    "season": "2023/24",
    "matches_played": 31,
    "goals": 6,
    "assists": 4,
    "avg_rating": 8.4
  },
  {
    "player_id": 158,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 1,
    "assists": 12,
    "avg_rating": 8.6
  },
  {
    "player_id": 159,
    "season": "2023/24",
    "matches_played": 35,
    "goals": 7,
    "assists": 1,
    "avg_rating": 8.6
  },
  {
    "player_id": 160,
    "season": "2023/24",
    "matches_played": 28,
    "goals": 6,
    "assists": 11,
    "avg_rating": 8.2
  },
  {
    "player_id": 161,
    "season": "2023/24",
    "matches_played": 27,
    "goals": 21,
    "assists": 5,
    "avg_rating": 8.3
  },
  {
    "player_id": 162,
    "season": "2023/24",
    "matches_played": 28,
    "goals": 9,
    "assists": 3,
    "avg_rating": 8.7
  },
  {
    "player_id": 163,
    "season": "2023/24",
    "matches_played": 25,
    "goals": 7,
    "assists": 15,
    "avg_rating": 8.3
  },
  {
    "player_id": 164,
    "season": "2023/24",
    "matches_played": 18,
    "goals": 4,
    "assists": 5,
    "avg_rating": 8.1
  },
  {
    "player_id": 165,
    "season": "2023/24",
    "matches_played": 33,
    "goals": 4,
    "assists": 8,
    "avg_rating": 8.1
  },
  {
    "player_id": 166,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 5,
    "assists": 4,
    "avg_rating": 8.1
  },
  {
    "player_id": 167,
    "season": "2023/24",
    "matches_played": 15,
    "goals": 0,
    "assists": 6,
    "avg_rating": 8.3
  },
  {
    "player_id": 168,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 12,
    "assists": 8,
    "avg_rating": 8.2
  },
  {
    "player_id": 169,
    "season": "2023/24",
    "matches_played": 20,
    "goals": 1,
    "assists": 9,
    "avg_rating": 8.4
  },
  {
    "player_id": 170,
    "season": "2023/24",
    "matches_played": 25,
    "goals": 3,
    "assists": 11,
    "avg_rating": 8.4
  },
  {
    "player_id": 171,
    "season": "2023/24",
    "matches_played": 18,
    "goals": 3,
    "assists": 0,
    "avg_rating": 8.2
  },
  {
    "player_id": 172,
    "season": "2023/24",
    "matches_played": 28,
    "goals": 2,
    "assists": 9,
    "avg_rating": 7.0
  },
  {
    "player_id": 173,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 5,
    "assists": 15,
    "avg_rating": 7.0
  },
  {
    "player_id": 174,
    "season": "2023/24",
    "matches_played": 14,
    "goals": 3,
    "assists": 3,
    "avg_rating": 7.0
  },
  {
    "player_id": 175,
    "season": "2023/24",
    "matches_played": 27,
    "goals": 1,
    "assists": 13,
    "avg_rating": 7.0
  },
  {
    "player_id": 176,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 3,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 177,
    "season": "2023/24",
    "matches_played": 35,
    "goals": 9,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 178,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 3,
    "assists": 14,
    "avg_rating": 7.0
  },
  {
    "player_id": 179,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 9,
    "assists": 13,
    "avg_rating": 7.0
  },
  {
    "player_id": 180,
    "season": "2023/24",
    "matches_played": 27,
    "goals": 5,
    "assists": 9,
    "avg_rating": 7.0
  },
  {
    "player_id": 181,
    "season": "2023/24",
    "matches_played": 31,
    "goals": 10,
    "assists": 1,
    "avg_rating": 7.0
  },
  {
    "player_id": 182,
    "season": "2023/24",
    "matches_played": 11,
    "goals": 6,
    "assists": 4,
    "avg_rating": 7.0
  },
  {
    "player_id": 183,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 2,
    "assists": 3,
    "avg_rating": 7.0
  },
  {
    "player_id": 184,
    "season": "2023/24",
    "matches_played": 35,
    "goals": 2,
    "assists": 5,
    "avg_rating": 7.0
  },
  {
    "player_id": 185,
    "season": "2023/24",
    "matches_played": 20,
    "goals": 0,
    "assists": 5,
    "avg_rating": 7.0
  },
  {
    "player_id": 186,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 0,
    "assists": 0,
    "avg_rating": 7.0
  },
  {
    "player_id": 187,
    "season": "2023/24",
    "matches_played": 16,
    "goals": 7,
    "assists": 9,
    "avg_rating": 7.0
  },
  {
    "player_id": 188,
    "season": "2023/24",
    "matches_played": 14,
    "goals": 8,
    "assists": 2,
    "avg_rating": 7.0
  },
  {
    "player_id": 189,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 7,
    "assists": 2,
    "avg_rating": 7.0
  },
  {
    "player_id": 190,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 4,
    "assists": 15,
    "avg_rating": 7.0
  },
  {
    "player_id": 191,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 6,
    "assists": 6,
    "avg_rating": 7.0
  },
  {
    "player_id": 192,
    "season": "2023/24",
    "matches_played": 18,
    "goals": 4,
    "assists": 6,
    "avg_rating": 7.0
  },
  {
    "player_id": 193,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 8,
    "assists": 2,
    "avg_rating": 7.0
  },
  {
    "player_id": 194,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 0,
    "assists": 4,
    "avg_rating": 7.0
  },
  {
    "player_id": 195,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 3,
    "assists": 4,
    "avg_rating": 7.0
  },
  {
    "player_id": 196,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 3,
    "assists": 12,
    "avg_rating": 7.0
  },
  {
    "player_id": 197,
    "season": "2023/24",
    "matches_played": 20,
    "goals": 1,
    "assists": 15,
    "avg_rating": 7.0
  },
  {
    "player_id": 198,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 4,
    "assists": 3,
    "avg_rating": 7.0
  },
  {
    "player_id": 199,
    "season": "2023/24",
    "matches_played": 11,
    "goals": 2,
    "assists": 0,
    "avg_rating": 7.0
  },
  {
    "player_id": 200,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 3,
    "assists": 5,
    "avg_rating": 7.0
  },
  {
    "player_id": 201,
    "season": "2023/24",
    "matches_played": 11,
    "goals": 8,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 202,
    "season": "2023/24",
    "matches_played": 13,
    "goals": 6,
    "assists": 13,
    "avg_rating": 7.0
  },
  {
    "player_id": 203,
    "season": "2023/24",
    "matches_played": 28,
    "goals": 3,
    "assists": 11,
    "avg_rating": 7.0
  },
  {
    "player_id": 204,
    "season": "2023/24",
    "matches_played": 33,
    "goals": 6,
    "assists": 12,
    "avg_rating": 7.0
  },
  {
    "player_id": 205,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 5,
    "assists": 9,
    "avg_rating": 7.0
  },
  {
    "player_id": 206,
    "season": "2023/24",
    "matches_played": 11,
    "goals": 5,
    "assists": 12,
    "avg_rating": 7.0
  },
  {
    "player_id": 207,
    "season": "2023/24",
    "matches_played": 18,
    "goals": 8,
    "assists": 1,
    "avg_rating": 7.0
  },
  {
    "player_id": 208,
    "season": "2023/24",
    "matches_played": 18,
    "goals": 5,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 209,
    "season": "2023/24",
    "matches_played": 21,
    "goals": 4,
    "assists": 5,
    "avg_rating": 7.0
  },
  {
    "player_id": 210,
    "season": "2023/24",
    "matches_played": 21,
    "goals": 8,
    "assists": 15,
    "avg_rating": 7.0
  },
  {
    "player_id": 211,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 4,
    "assists": 5,
    "avg_rating": 7.0
  },
  {
    "player_id": 212,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 3,
    "assists": 0,
    "avg_rating": 7.0
  },
  {
    "player_id": 213,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 7,
    "assists": 8,
    "avg_rating": 7.0
  },
  {
    "player_id": 214,
    "season": "2023/24",
    "matches_played": 14,
    "goals": 7,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 215,
    "season": "2023/24",
    "matches_played": 21,
    "goals": 9,
    "assists": 1,
    "avg_rating": 7.0
  },
  {
    "player_id": 216,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 9,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 217,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 5,
    "assists": 3,
    "avg_rating": 7.0
  },
  {
    "player_id": 218,
    "season": "2023/24",
    "matches_played": 35,
    "goals": 0,
    "assists": 15,
    "avg_rating": 7.0
  },
  {
    "player_id": 219,
    "season": "2023/24",
    "matches_played": 21,
    "goals": 7,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 220,
    "season": "2023/24",
    "matches_played": 11,
    "goals": 10,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 221,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 7,
    "assists": 6,
    "avg_rating": 7.0
  },
  {
    "player_id": 222,
    "season": "2023/24",
    "matches_played": 31,
    "goals": 5,
    "assists": 6,
    "avg_rating": 7.0
  },
  {
    "player_id": 223,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 0,
    "assists": 13,
    "avg_rating": 7.0
  },
  {
    "player_id": 224,
    "season": "2023/24",
    "matches_played": 29,
    "goals": 1,
    "assists": 8,
    "avg_rating": 7.0
  },
  {
    "player_id": 225,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 6,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 226,
    "season": "2023/24",
    "matches_played": 13,
    "goals": 5,
    "assists": 0,
    "avg_rating": 7.0
  },
  {
    "player_id": 227,
    "season": "2023/24",
    "matches_played": 23,
    "goals": 2,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 228,
    "season": "2023/24",
    "matches_played": 36,
    "goals": 1,
    "assists": 5,
    "avg_rating": 7.0
  },
  {
    "player_id": 229,
    "season": "2023/24",
    "matches_played": 31,
    "goals": 3,
    "assists": 12,
    "avg_rating": 7.0
  },
  {
    "player_id": 230,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 9,
    "assists": 9,
    "avg_rating": 7.0
  },
  {
    "player_id": 231,
    "season": "2023/24",
    "matches_played": 29,
    "goals": 7,
    "assists": 2,
    "avg_rating": 7.0
  },
  {
    "player_id": 232,
    "season": "2023/24",
    "matches_played": 25,
    "goals": 7,
    "assists": 12,
    "avg_rating": 7.0
  },
  {
    "player_id": 233,
    "season": "2023/24",
    "matches_played": 36,
    "goals": 3,
    "assists": 2,
    "avg_rating": 7.0
  },
  {
    "player_id": 234,
    "season": "2023/24",
    "matches_played": 24,
    "goals": 1,
    "assists": 1,
    "avg_rating": 7.0
  },
  {
    "player_id": 235,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 4,
    "assists": 15,
    "avg_rating": 7.0
  },
  {
    "player_id": 236,
    "season": "2023/24",
    "matches_played": 36,
    "goals": 5,
    "assists": 4,
    "avg_rating": 7.0
  },
  {
    "player_id": 237,
    "season": "2023/24",
    "matches_played": 13,
    "goals": 4,
    "assists": 11,
    "avg_rating": 7.0
  },
  {
    "player_id": 238,
    "season": "2023/24",
    "matches_played": 20,
    "goals": 10,
    "assists": 5,
    "avg_rating": 7.0
  },
  {
    "player_id": 239,
    "season": "2023/24",
    "matches_played": 14,
    "goals": 5,
    "assists": 15,
    "avg_rating": 7.0
  },
  {
    "player_id": 240,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 9,
    "assists": 4,
    "avg_rating": 7.0
  },
  {
    "player_id": 241,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 3,
    "assists": 12,
    "avg_rating": 7.0
  },
  {
    "player_id": 242,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 5,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 243,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 2,
    "assists": 2,
    "avg_rating": 7.0
  },
  {
    "player_id": 244,
    "season": "2023/24",
    "matches_played": 33,
    "goals": 6,
    "assists": 12,
    "avg_rating": 7.0
  },
  {
    "player_id": 245,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 3,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 246,
    "season": "2023/24",
    "matches_played": 15,
    "goals": 1,
    "assists": 0,
    "avg_rating": 7.0
  },
  {
    "player_id": 247,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 3,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 248,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 0,
    "assists": 8,
    "avg_rating": 7.0
  },
  {
    "player_id": 249,
    "season": "2023/24",
    "matches_played": 31,
    "goals": 4,
    "assists": 14,
    "avg_rating": 7.0
  },
  {
    "player_id": 250,
    "season": "2023/24",
    "matches_played": 36,
    "goals": 6,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 251,
    "season": "2023/24",
    "matches_played": 20,
    "goals": 9,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 252,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 0,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 253,
    "season": "2023/24",
    "matches_played": 16,
    "goals": 4,
    "assists": 3,
    "avg_rating": 7.0
  },
  {
    "player_id": 254,
    "season": "2023/24",
    "matches_played": 20,
    "goals": 3,
    "assists": 1,
    "avg_rating": 7.0
  },
  {
    "player_id": 255,
    "season": "2023/24",
    "matches_played": 13,
    "goals": 6,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 256,
    "season": "2023/24",
    "matches_played": 24,
    "goals": 6,
    "assists": 12,
    "avg_rating": 7.0
  },
  {
    "player_id": 257,
    "season": "2023/24",
    "matches_played": 25,
    "goals": 0,
    "assists": 4,
    "avg_rating": 7.0
  },
  {
    "player_id": 258,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 4,
    "assists": 9,
    "avg_rating": 7.0
  },
  {
    "player_id": 259,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 2,
    "assists": 2,
    "avg_rating": 7.0
  },
  {
    "player_id": 260,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 10,
    "assists": 1,
    "avg_rating": 7.0
  },
  {
    "player_id": 261,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 0,
    "assists": 6,
    "avg_rating": 7.0
  },
  {
    "player_id": 262,
    "season": "2023/24",
    "matches_played": 11,
    "goals": 1,
    "assists": 9,
    "avg_rating": 7.0
  },
  {
    "player_id": 263,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 9,
    "assists": 0,
    "avg_rating": 7.0
  },
  {
    "player_id": 264,
    "season": "2023/24",
    "matches_played": 31,
    "goals": 8,
    "assists": 9,
    "avg_rating": 7.0
  },
  {
    "player_id": 265,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 10,
    "assists": 4,
    "avg_rating": 7.0
  },
  {
    "player_id": 266,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 0,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 267,
    "season": "2023/24",
    "matches_played": 29,
    "goals": 4,
    "assists": 2,
    "avg_rating": 7.0
  },
  {
    "player_id": 268,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 9,
    "assists": 11,
    "avg_rating": 7.0
  },
  {
    "player_id": 269,
    "season": "2023/24",
    "matches_played": 25,
    "goals": 5,
    "assists": 15,
    "avg_rating": 7.0
  },
  {
    "player_id": 270,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 6,
    "assists": 13,
    "avg_rating": 7.0
  },
  {
    "player_id": 271,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 6,
    "assists": 13,
    "avg_rating": 7.0
  },
  {
    "player_id": 272,
    "season": "2023/24",
    "matches_played": 34,
    "goals": 6,
    "assists": 14,
    "avg_rating": 7.0
  },
  {
    "player_id": 273,
    "season": "2023/24",
    "matches_played": 23,
    "goals": 1,
    "assists": 0,
    "avg_rating": 7.0
  },
  {
    "player_id": 274,
    "season": "2023/24",
    "matches_played": 11,
    "goals": 7,
    "assists": 2,
    "avg_rating": 7.0
  },
  {
    "player_id": 275,
    "season": "2023/24",
    "matches_played": 15,
    "goals": 8,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 276,
    "season": "2023/24",
    "matches_played": 17,
    "goals": 3,
    "assists": 11,
    "avg_rating": 7.0
  },
  {
    "player_id": 277,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 10,
    "assists": 13,
    "avg_rating": 7.0
  },
  {
    "player_id": 278,
    "season": "2023/24",
    "matches_played": 23,
    "goals": 8,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 279,
    "season": "2023/24",
    "matches_played": 30,
    "goals": 6,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 280,
    "season": "2023/24",
    "matches_played": 17,
    "goals": 3,
    "assists": 5,
    "avg_rating": 7.0
  },
  {
    "player_id": 281,
    "season": "2023/24",
    "matches_played": 21,
    "goals": 1,
    "assists": 15,
    "avg_rating": 7.0
  },
  {
    "player_id": 282,
    "season": "2023/24",
    "matches_played": 10,
    "goals": 5,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 283,
    "season": "2023/24",
    "matches_played": 22,
    "goals": 5,
    "assists": 15,
    "avg_rating": 7.0
  },
  {
    "player_id": 284,
    "season": "2023/24",
    "matches_played": 11,
    "goals": 3,
    "assists": 7,
    "avg_rating": 7.0
  },
  {
    "player_id": 285,
    "season": "2023/24",
    "matches_played": 35,
    "goals": 4,
    "assists": 5,
    "avg_rating": 7.0
  },
  {
    "player_id": 286,
    "season": "2023/24",
    "matches_played": 27,
    "goals": 3,
    "assists": 8,
    "avg_rating": 7.0
  },
  {
    "player_id": 287,
    "season": "2023/24",
    "matches_played": 37,
    "goals": 0,
    "assists": 8,
    "avg_rating": 7.0
  },
  {
    "player_id": 288,
    "season": "2023/24",
    "matches_played": 12,
    "goals": 4,
    "assists": 8,
    "avg_rating": 7.0
  },
  {
    "player_id": 289,
    "season": "2023/24",
    "matches_played": 14,
    "goals": 5,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 290,
    "season": "2023/24",
    "matches_played": 25,
    "goals": 0,
    "assists": 11,
    "avg_rating": 7.0
  },
  {
    "player_id": 291,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 4,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 292,
    "season": "2023/24",
    "matches_played": 38,
    "goals": 9,
    "assists": 14,
    "avg_rating": 7.0
  },
  {
    "player_id": 293,
    "season": "2023/24",
    "matches_played": 36,
    "goals": 6,
    "assists": 1,
    "avg_rating": 7.0
  },
  {
    "player_id": 294,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 9,
    "assists": 11,
    "avg_rating": 7.0
  },
  {
    "player_id": 295,
    "season": "2023/24",
    "matches_played": 19,
    "goals": 4,
    "assists": 9,
    "avg_rating": 7.0
  },
  {
    "player_id": 296,
    "season": "2023/24",
    "matches_played": 33,
    "goals": 4,
    "assists": 10,
    "avg_rating": 7.0
  },
  {
    "player_id": 297,
    "season": "2023/24",
    "matches_played": 33,
    "goals": 9,
    "assists": 5,
    "avg_rating": 7.0
  },
  {
    "player_id": 298,
    "season": "2023/24",
    "matches_played": 17,
    "goals": 0,
    "assists": 14,
    "avg_rating": 7.0
  },
  {
    "player_id": 299,
    "season": "2023/24",
    "matches_played": 32,
    "goals": 2,
    "assists": 9,
    "avg_rating": 7.0
  },
  {
    "player_id": 300,
    "season": "2023/24",
    "matches_played": 26,
    "goals": 4,
    "assists": 4,
    "avg_rating": 7.0
  }
];

// Add historical data dynamically
players.forEach(p => {
  ['2022/2023', '2021/2022'].forEach(season => {
    // Check if exists
    if (!player_stats.some(s => s.player_id === p.id && s.season === season)) {
      // Generate random stats
      const matches = Math.floor(Math.random() * 20) + 15;
      const goals = p.position === 'FW' ? Math.floor(Math.random() * 15) : (p.position === 'MF' ? Math.floor(Math.random() * 8) : Math.floor(Math.random() * 2));
      const assists = p.position === 'MF' ? Math.floor(Math.random() * 12) : Math.floor(Math.random() * 4);
      const ratingVar = (Math.random() * 1.4) - 0.7; // +/- 0.7
      let avg_rating = (p.rating / 10) + ratingVar;
      if (avg_rating > 10) avg_rating = 10;
      if (avg_rating < 1) avg_rating = 1;

      player_stats.push({
        player_id: p.id,
        season: season,
        matches_played: matches,
        goals: goals,
        assists: assists,
        avg_rating: Number(avg_rating.toFixed(1))
      });
    }
  });
});

module.exports = { players, metrics, player_stats };
