
import json
import random

# --- FENERBAHÇE KADROSU (1-17) ---
players = [
  { "id": 1, "name": "Dominik Livakovic", "position": "GK", "age": 29, "rating": 84, "nationality": "hr", "salary": 2500000, "role": "first_eleven" },
  { "id": 2, "name": "Bright Osayi-Samuel", "position": "DF", "age": 26, "rating": 78, "nationality": "ng", "salary": 1800000, "role": "first_eleven" },
  { "id": 3, "name": "Rodrigo Becao", "position": "DF", "age": 28, "rating": 79, "nationality": "br", "salary": 2000000, "role": "first_eleven" },
  { "id": 4, "name": "Alexander Djiku", "position": "DF", "age": 29, "rating": 80, "nationality": "gh", "salary": 2200000, "role": "first_eleven" },
  { "id": 5, "name": "Jayden Oosterwolde", "position": "DF", "age": 23, "rating": 77, "nationality": "nl", "salary": 1500000, "role": "first_eleven" },
  { "id": 6, "name": "Fred", "position": "MF", "age": 31, "rating": 82, "nationality": "br", "salary": 4500000, "role": "first_eleven" },
  { "id": 7, "name": "Sofyan Amrabat", "position": "MF", "age": 27, "rating": 81, "nationality": "ma", "salary": 3500000, "role": "first_eleven" },
  { "id": 8, "name": "Sebastian Szymanski", "position": "MF", "age": 25, "rating": 83, "nationality": "pl", "salary": 3000000, "role": "first_eleven" },
  { "id": 9, "name": "Dusan Tadic", "position": "FW", "age": 35, "rating": 85, "nationality": "rs", "salary": 4200000, "role": "first_eleven" },
  { "id": 10, "name": "Edin Dzeko", "position": "FW", "age": 38, "rating": 84, "nationality": "ba", "salary": 4000000, "role": "first_eleven" },
  { "id": 11, "name": "Allan Saint-Maximin", "position": "FW", "age": 27, "rating": 81, "nationality": "fr", "salary": 5000000, "role": "first_eleven" },
  { "id": 12, "name": "Irfan Can Egribayat", "position": "GK", "age": 25, "rating": 74, "nationality": "tr", "salary": 800000, "role": "reserve" },
  { "id": 13, "name": "Caglar Soyuncu", "position": "DF", "age": 28, "rating": 79, "nationality": "tr", "salary": 3000000, "role": "reserve" },
  { "id": 14, "name": "Mert Muldur", "position": "DF", "age": 25, "rating": 76, "nationality": "tr", "salary": 1200000, "role": "reserve" },
  { "id": 15, "name": "Ismail Yuksek", "position": "MF", "age": 25, "rating": 78, "nationality": "tr", "salary": 1000000, "role": "reserve" },
  { "id": 16, "name": "Irfan Can Kahveci", "position": "MF", "age": 28, "rating": 80, "nationality": "tr", "salary": 2500000, "role": "reserve" },
  { "id": 17, "name": "Youssef En-Nesyri", "position": "FW", "age": 27, "rating": 83, "nationality": "ma", "salary": 4000000, "role": "reserve" }
]

# Real players pool to reach 300
real_players = [
    # World Stars
    {"name": "Lionel Messi", "position": "FW", "age": 36, "rating": 93, "nationality": "ar", "salary": 20000000},
    {"name": "Erling Haaland", "position": "FW", "age": 23, "rating": 91, "nationality": "no", "salary": 15000000},
    {"name": "Kylian Mbappe", "position": "FW", "age": 25, "rating": 91, "nationality": "fr", "salary": 18000000},
    {"name": "Kevin De Bruyne", "position": "MF", "age": 32, "rating": 91, "nationality": "be", "salary": 12000000},
    {"name": "Rodri", "position": "MF", "age": 27, "rating": 89, "nationality": "es", "salary": 10000000},
    {"name": "Harry Kane", "position": "FW", "age": 30, "rating": 90, "nationality": "gb-eng", "salary": 11000000},
    {"name": "Vinicius Jr", "position": "FW", "age": 23, "rating": 89, "nationality": "br", "salary": 10000000},
    {"name": "Mohamed Salah", "position": "FW", "age": 32, "rating": 89, "nationality": "eg", "salary": 11000000},
    {"name": "Bernardo Silva", "position": "MF", "age": 29, "rating": 88, "nationality": "pt", "salary": 9000000},
    {"name": "Ruben Dias", "position": "DF", "age": 27, "rating": 89, "nationality": "pt", "salary": 9000000},
    {"name": "Virgil van Dijk", "position": "DF", "age": 32, "rating": 89, "nationality": "nl", "salary": 10000000},
    {"name": "Alisson", "position": "GK", "age": 31, "rating": 89, "nationality": "br", "salary": 8000000},
    {"name": "Thibaut Courtois", "position": "GK", "age": 32, "rating": 90, "nationality": "be", "salary": 9000000},
    {"name": "Jude Bellingham", "position": "MF", "age": 20, "rating": 87, "nationality": "gb-eng", "salary": 8000000},
    {"name": "Luka Modric", "position": "MF", "age": 38, "rating": 87, "nationality": "hr", "salary": 7000000},
    {"name": "Robert Lewandowski", "position": "FW", "age": 35, "rating": 90, "nationality": "pl", "salary": 12000000},
    {"name": "Lautaro Martinez", "position": "FW", "age": 26, "rating": 87, "nationality": "ar", "salary": 8000000},
    {"name": "Antoine Griezmann", "position": "FW", "age": 33, "rating": 88, "nationality": "fr", "salary": 9000000},
    {"name": "Bruno Fernandes", "position": "MF", "age": 29, "rating": 88, "nationality": "pt", "salary": 10000000},
    {"name": "Bukayo Saka", "position": "FW", "age": 22, "rating": 86, "nationality": "gb-eng", "salary": 7000000},
    {"name": "Martin Odegaard", "position": "MF", "age": 25, "rating": 87, "nationality": "no", "salary": 7000000},
    {"name": "Declan Rice", "position": "MF", "age": 25, "rating": 87, "nationality": "gb-eng", "salary": 8000000},
    {"name": "William Saliba", "position": "DF", "age": 23, "rating": 86, "nationality": "fr", "salary": 6000000},
    {"name": "Ederson", "position": "GK", "age": 30, "rating": 88, "nationality": "br", "salary": 7000000},
    {"name": "Marc-Andre ter Stegen", "position": "GK", "age": 32, "rating": 89, "nationality": "de", "salary": 8000000},
    {"name": "Jan Oblak", "position": "GK", "age": 31, "rating": 88, "nationality": "si", "salary": 7000000},
    {"name": "Federico Valverde", "position": "MF", "age": 25, "rating": 88, "nationality": "uy", "salary": 8000000},
    {"name": "Pedri", "position": "MF", "age": 21, "rating": 86, "nationality": "es", "salary": 5000000},
    {"name": "Gavi", "position": "MF", "age": 19, "rating": 83, "nationality": "es", "salary": 4000000},
    {"name": "Jamal Musiala", "position": "MF", "age": 21, "rating": 86, "nationality": "de", "salary": 6000000},
    {"name": "Florian Wirtz", "position": "MF", "age": 21, "rating": 85, "nationality": "de", "salary": 5000000},
    {"name": "Victor Osimhen", "position": "FW", "age": 25, "rating": 88, "nationality": "ng", "salary": 9000000},
    {"name": "Khvicha Kvaratskhelia", "position": "FW", "age": 23, "rating": 86, "nationality": "ge", "salary": 5000000},
    {"name": "Rafael Leao", "position": "FW", "age": 24, "rating": 86, "nationality": "pt", "salary": 7000000},
    {"name": "Theo Hernandez", "position": "DF", "age": 26, "rating": 85, "nationality": "fr", "salary": 6000000},
    {"name": "Achraf Hakimi", "position": "DF", "age": 25, "rating": 84, "nationality": "ma", "salary": 7000000},
    {"name": "Alphonso Davies", "position": "DF", "age": 23, "rating": 84, "nationality": "ca", "salary": 6000000},
    {"name": "Joshua Kimmich", "position": "MF", "age": 29, "rating": 88, "nationality": "de", "salary": 9000000},
    {"name": "Trent Alexander-Arnold", "position": "DF", "age": 25, "rating": 86, "nationality": "gb-eng", "salary": 8000000},
    {"name": "Son Heung-min", "position": "FW", "age": 31, "rating": 87, "nationality": "kr", "salary": 9000000},
    
    # Super Lig
    {"name": "Fernando Muslera", "position": "GK", "age": 37, "rating": 82, "nationality": "uy", "salary": 2500000},
    {"name": "Mauro Icardi", "position": "FW", "age": 31, "rating": 83, "nationality": "ar", "salary": 6000000},
    {"name": "Dries Mertens", "position": "FW", "age": 37, "rating": 80, "nationality": "be", "salary": 2900000},
    {"name": "Lucas Torreira", "position": "MF", "age": 28, "rating": 82, "nationality": "uy", "salary": 2800000},
    {"name": "Davinson Sanchez", "position": "DF", "age": 27, "rating": 81, "nationality": "co", "salary": 3200000},
    {"name": "Kerem Akturkoglu", "position": "FW", "age": 25, "rating": 79, "nationality": "tr", "salary": 1000000},
    {"name": "Baris Alper Yilmaz", "position": "FW", "age": 24, "rating": 78, "nationality": "tr", "salary": 800000},
    {"name": "Victor Nelsson", "position": "DF", "age": 25, "rating": 79, "nationality": "dk", "salary": 1300000},
    {"name": "Gedson Fernandes", "position": "MF", "age": 25, "rating": 80, "nationality": "pt", "salary": 1700000},
    {"name": "Rafa Silva", "position": "MF", "age": 31, "rating": 83, "nationality": "pt", "salary": 3500000},
    {"name": "Ciro Immobile", "position": "FW", "age": 34, "rating": 82, "nationality": "it", "salary": 4000000},
    {"name": "Milot Rashica", "position": "FW", "age": 27, "rating": 77, "nationality": "xk", "salary": 1500000},
    {"name": "Semih Kilicsoy", "position": "FW", "age": 18, "rating": 75, "nationality": "tr", "salary": 500000},
    {"name": "Edin Visca", "position": "FW", "age": 34, "rating": 79, "nationality": "ba", "salary": 1500000},
    {"name": "Trezeguet", "position": "FW", "age": 29, "rating": 78, "nationality": "eg", "salary": 1500000},
    {"name": "Ugurcan Cakir", "position": "GK", "age": 28, "rating": 79, "nationality": "tr", "salary": 1500000},
    {"name": "Stefano Denswil", "position": "DF", "age": 31, "rating": 75, "nationality": "sr", "salary": 1200000},
    {"name": "Krzysztof Piatek", "position": "FW", "age": 28, "rating": 77, "nationality": "pl", "salary": 1800000},
    {"name": "Mario Balotelli", "position": "FW", "age": 33, "rating": 76, "nationality": "it", "salary": 2000000},
    {"name": "Nani", "position": "FW", "age": 37, "rating": 74, "nationality": "pt", "salary": 1000000},

    # La Liga
    {"name": "Dani Carvajal", "position": "DF", "age": 32, "rating": 85, "nationality": "es", "salary": 6000000},
    {"name": "Eder Militao", "position": "DF", "age": 26, "rating": 86, "nationality": "br", "salary": 7000000},
    {"name": "David Alaba", "position": "DF", "age": 31, "rating": 85, "nationality": "at", "salary": 8000000},
    {"name": "Eduardo Camavinga", "position": "MF", "age": 21, "rating": 84, "nationality": "fr", "salary": 5000000},
    {"name": "Aurelien Tchouameni", "position": "MF", "age": 24, "rating": 85, "nationality": "fr", "salary": 6000000},
    {"name": "Rodrygo", "position": "FW", "age": 23, "rating": 86, "nationality": "br", "salary": 8000000},
    {"name": "Ronald Araujo", "position": "DF", "age": 25, "rating": 85, "nationality": "uy", "salary": 5000000},
    {"name": "Jules Kounde", "position": "DF", "age": 25, "rating": 84, "nationality": "fr", "salary": 6000000},
    {"name": "Alejandro Balde", "position": "DF", "age": 20, "rating": 82, "nationality": "es", "salary": 2000000},
    {"name": "Frenkie de Jong", "position": "MF", "age": 27, "rating": 87, "nationality": "nl", "salary": 11000000},
    {"name": "Ilkay Gundogan", "position": "MF", "age": 33, "rating": 86, "nationality": "de", "salary": 9000000},
    {"name": "Lamine Yamal", "position": "FW", "age": 16, "rating": 80, "nationality": "es", "salary": 1000000},
    {"name": "Raphinha", "position": "FW", "age": 27, "rating": 84, "nationality": "br", "salary": 6000000},
    {"name": "Nahuel Molina", "position": "DF", "age": 26, "rating": 82, "nationality": "ar", "salary": 3000000},
    {"name": "Jose Maria Gimenez", "position": "DF", "age": 29, "rating": 83, "nationality": "uy", "salary": 4000000},
    {"name": "Koke", "position": "MF", "age": 32, "rating": 83, "nationality": "es", "salary": 5000000},
    {"name": "Rodrigo De Paul", "position": "MF", "age": 30, "rating": 84, "nationality": "ar", "salary": 5000000},
    {"name": "Marcos Llorente", "position": "MF", "age": 29, "rating": 83, "nationality": "es", "salary": 4500000},
    {"name": "Alvaro Morata", "position": "FW", "age": 31, "rating": 83, "nationality": "es", "salary": 5000000},
    {"name": "Nico Williams", "position": "FW", "age": 21, "rating": 82, "nationality": "es", "salary": 3000000},
    {"name": "Mikel Oyarzabal", "position": "FW", "age": 27, "rating": 83, "nationality": "es", "salary": 4000000},

    # Premier League
    {"name": "Kyle Walker", "position": "DF", "age": 33, "rating": 85, "nationality": "gb-eng", "salary": 7000000},
    {"name": "John Stones", "position": "DF", "age": 30, "rating": 85, "nationality": "gb-eng", "salary": 8000000},
    {"name": "Josko Gvardiol", "position": "DF", "age": 22, "rating": 84, "nationality": "hr", "salary": 6000000},
    {"name": "Mateo Kovacic", "position": "MF", "age": 30, "rating": 84, "nationality": "hr", "salary": 6000000},
    {"name": "Jack Grealish", "position": "FW", "age": 28, "rating": 84, "nationality": "gb-eng", "salary": 9000000},
    {"name": "Phil Foden", "position": "MF", "age": 24, "rating": 87, "nationality": "gb-eng", "salary": 10000000},
    {"name": "Julian Alvarez", "position": "FW", "age": 24, "rating": 85, "nationality": "ar", "salary": 5000000},
    {"name": "Ben White", "position": "DF", "age": 26, "rating": 83, "nationality": "gb-eng", "salary": 5000000},
    {"name": "Gabriel Magalhaes", "position": "DF", "age": 26, "rating": 84, "nationality": "br", "salary": 5000000},
    {"name": "Oleksandr Zinchenko", "position": "DF", "age": 27, "rating": 82, "nationality": "ua", "salary": 4500000},
    {"name": "Thomas Partey", "position": "MF", "age": 30, "rating": 83, "nationality": "gh", "salary": 6000000},
    {"name": "Kai Havertz", "position": "MF", "age": 25, "rating": 83, "nationality": "de", "salary": 8000000},
    {"name": "Gabriel Jesus", "position": "FW", "age": 27, "rating": 84, "nationality": "br", "salary": 8000000},
    {"name": "Gabriel Martinelli", "position": "FW", "age": 22, "rating": 83, "nationality": "br", "salary": 6000000},
    {"name": "Andrew Robertson", "position": "DF", "age": 30, "rating": 85, "nationality": "gb-sct", "salary": 7000000},
    {"name": "Ibrahima Konate", "position": "DF", "age": 25, "rating": 83, "nationality": "fr", "salary": 5000000},
    {"name": "Dominik Szoboszlai", "position": "MF", "age": 23, "rating": 84, "nationality": "hu", "salary": 6000000},
    {"name": "Alexis Mac Allister", "position": "MF", "age": 25, "rating": 84, "nationality": "ar", "salary": 6000000},
    {"name": "Luis Diaz", "position": "FW", "age": 27, "rating": 84, "nationality": "co", "salary": 6000000},
    {"name": "Darwin Nunez", "position": "FW", "age": 24, "rating": 83, "nationality": "uy", "salary": 7000000},
    {"name": "Bruno Guimaraes", "position": "MF", "age": 26, "rating": 85, "nationality": "br", "salary": 6500000},
    {"name": "Alexander Isak", "position": "FW", "age": 24, "rating": 83, "nationality": "se", "salary": 6000000},
    {"name": "Marcus Rashford", "position": "FW", "age": 26, "rating": 83, "nationality": "gb-eng", "salary": 9000000},
    {"name": "Casemiro", "position": "MF", "age": 32, "rating": 86, "nationality": "br", "salary": 11000000},

    # Bundesliga
    {"name": "Manuel Neuer", "position": "GK", "age": 38, "rating": 87, "nationality": "de", "salary": 9000000},
    {"name": "Dayot Upamecano", "position": "DF", "age": 25, "rating": 84, "nationality": "fr", "salary": 6000000},
    {"name": "Kim Min-jae", "position": "DF", "age": 27, "rating": 85, "nationality": "kr", "salary": 7000000},
    {"name": "Matthijs de Ligt", "position": "DF", "age": 24, "rating": 85, "nationality": "nl", "salary": 8000000},
    {"name": "Leon Goretzka", "position": "MF", "age": 29, "rating": 84, "nationality": "de", "salary": 8000000},
    {"name": "Leroy Sane", "position": "FW", "age": 28, "rating": 85, "nationality": "de", "salary": 9000000},
    {"name": "Kingsley Coman", "position": "FW", "age": 27, "rating": 84, "nationality": "fr", "salary": 8000000},
    {"name": "Thomas Muller", "position": "FW", "age": 34, "rating": 83, "nationality": "de", "salary": 9000000},
    {"name": "Lukas Hradecky", "position": "GK", "age": 34, "rating": 83, "nationality": "fi", "salary": 3000000},
    {"name": "Edmond Tapsoba", "position": "DF", "age": 25, "rating": 83, "nationality": "bf", "salary": 3000000},
    {"name": "Jonathan Tah", "position": "DF", "age": 28, "rating": 83, "nationality": "de", "salary": 3500000},
    {"name": "Jeremie Frimpong", "position": "DF", "age": 23, "rating": 84, "nationality": "nl", "salary": 4000000},
    {"name": "Alejandro Grimaldo", "position": "DF", "age": 28, "rating": 85, "nationality": "es", "salary": 4500000},
    {"name": "Granit Xhaka", "position": "MF", "age": 31, "rating": 84, "nationality": "ch", "salary": 5000000},
    {"name": "Exequiel Palacios", "position": "MF", "age": 25, "rating": 82, "nationality": "ar", "salary": 3000000},
    {"name": "Jonas Hofmann", "position": "MF", "age": 31, "rating": 82, "nationality": "de", "salary": 3500000},
    {"name": "Patrik Schick", "position": "FW", "age": 28, "rating": 81, "nationality": "cz", "salary": 4000000},
    {"name": "Victor Boniface", "position": "FW", "age": 23, "rating": 82, "nationality": "ng", "salary": 2000000},
    {"name": "Gregor Kobel", "position": "GK", "age": 26, "rating": 85, "nationality": "ch", "salary": 4000000},
    {"name": "Nico Schlotterbeck", "position": "DF", "age": 24, "rating": 83, "nationality": "de", "salary": 3500000},
    {"name": "Mats Hummels", "position": "DF", "age": 35, "rating": 83, "nationality": "de", "salary": 5000000},
    {"name": "Emre Can", "position": "MF", "age": 30, "rating": 82, "nationality": "de", "salary": 4500000},
    {"name": "Marcel Sabitzer", "position": "MF", "age": 30, "rating": 82, "nationality": "at", "salary": 4500000},
    {"name": "Julian Brandt", "position": "MF", "age": 28, "rating": 84, "nationality": "de", "salary": 5000000},
    {"name": "Donyell Malen", "position": "FW", "age": 25, "rating": 82, "nationality": "nl", "salary": 4000000},
    {"name": "Niclas Fullkrug", "position": "FW", "age": 31, "rating": 81, "nationality": "de", "salary": 3500000},
    {"name": "Lois Openda", "position": "FW", "age": 24, "rating": 83, "nationality": "be", "salary": 4000000},
    {"name": "Xavi Simons", "position": "MF", "age": 21, "rating": 84, "nationality": "nl", "salary": 3000000},
    {"name": "Dani Olmo", "position": "MF", "age": 26, "rating": 83, "nationality": "es", "salary": 5000000},

    # Serie A
    {"name": "Yann Sommer", "position": "GK", "age": 35, "rating": 84, "nationality": "ch", "salary": 3500000},
    {"name": "Alessandro Bastoni", "position": "DF", "age": 25, "rating": 85, "nationality": "it", "salary": 5000000},
    {"name": "Francesco Acerbi", "position": "DF", "age": 36, "rating": 83, "nationality": "it", "salary": 3000000},
    {"name": "Benjamin Pavard", "position": "DF", "age": 28, "rating": 84, "nationality": "fr", "salary": 4500000},
    {"name": "Denzel Dumfries", "position": "DF", "age": 28, "rating": 83, "nationality": "nl", "salary": 3500000},
    {"name": "Federico Dimarco", "position": "DF", "age": 26, "rating": 84, "nationality": "it", "salary": 4000000},
    {"name": "Nicolo Barella", "position": "MF", "age": 27, "rating": 86, "nationality": "it", "salary": 6000000},
    {"name": "Hakan Calhanoglu", "position": "MF", "age": 30, "rating": 86, "nationality": "tr", "salary": 6000000},
    {"name": "Henrikh Mkhitaryan", "position": "MF", "age": 35, "rating": 82, "nationality": "am", "salary": 4000000},
    {"name": "Marcus Thuram", "position": "FW", "age": 26, "rating": 83, "nationality": "fr", "salary": 5000000},
    {"name": "Mike Maignan", "position": "GK", "age": 28, "rating": 87, "nationality": "fr", "salary": 5000000},
    {"name": "Fikayo Tomori", "position": "DF", "age": 26, "rating": 83, "nationality": "gb-eng", "salary": 3500000},
    {"name": "Davide Calabria", "position": "DF", "age": 27, "rating": 81, "nationality": "it", "salary": 2500000},
    {"name": "Ruben Loftus-Cheek", "position": "MF", "age": 28, "rating": 81, "nationality": "gb-eng", "salary": 3500000},
    {"name": "Tijjani Reijnders", "position": "MF", "age": 25, "rating": 81, "nationality": "nl", "salary": 2000000},
    {"name": "Christian Pulisic", "position": "FW", "age": 25, "rating": 83, "nationality": "us", "salary": 4500000},
    {"name": "Olivier Giroud", "position": "FW", "age": 37, "rating": 82, "nationality": "fr", "salary": 4000000},
    {"name": "Wojciech Szczesny", "position": "GK", "age": 34, "rating": 84, "nationality": "pl", "salary": 6000000},
    {"name": "Gleison Bremer", "position": "DF", "age": 27, "rating": 84, "nationality": "br", "salary": 4500000},
    {"name": "Danilo", "position": "DF", "age": 32, "rating": 82, "nationality": "br", "salary": 4500000},
]

# Merge logic
final_players = players[:]
existing_names = {p['name'] for p in players}
current_id = 18

for p in real_players:
    if p['name'] not in existing_names:
        p['id'] = current_id
        final_players.append(p)
        existing_names.add(p['name'])
        current_id += 1

# Fill until 300
while len(final_players) < 300:
    final_players.append({
        "id": current_id,
        "name": f"Player {current_id}",
        "position": "MF",
        "age": 22,
        "rating": 70,
        "nationality": "un",
        "salary": 500000
    })
    current_id += 1

# Generate Metrics and Stats
metrics = []
player_stats = []

for p in final_players:
    # Metrics
    m = {
        "player_id": p['id'],
        "consistency_score": random.randint(70, 95),
        "injury_risk": random.randint(10, 80),
        "contribution_score": random.randint(60, 95),
        "market_value": p['salary'] * 5  # Simple estimation
    }
    metrics.append(m)

    # Stats
    s = {
        "player_id": p['id'],
        "season": "2023/24",
        "matches_played": random.randint(10, 38),
        "goals": random.randint(0, 30) if p['position'] == 'FW' else random.randint(0, 10),
        "assists": random.randint(0, 15),
        "avg_rating": float(p['rating']) / 10.0
    }
    player_stats.append(s)


# Backend content
backend_content = f"""
const players = {json.dumps(final_players, indent=2)};
const metrics = {json.dumps(metrics, indent=2)};
const player_stats = {json.dumps(player_stats, indent=2)};

module.exports = {{ players, metrics, player_stats }};
"""

# Frontend content
frontend_content = f"""
const players = {json.dumps(final_players, indent=2)};
const metrics = {json.dumps(metrics, indent=2)};
const player_stats = {json.dumps(player_stats, indent=2)};

const DataAPI = {{
  getPlayers: () => players,
  getPlayer: (id) => players.find(p => p.id === Number(id)),
  getMetrics: (id) => metrics.find(m => m.player_id === Number(id)),
  getStats: (id) => player_stats.filter(s => s.player_id === Number(id)),
}};

// Global export
window.DataAPI = DataAPI;
window.mockPlayers = players; // Legacy support if needed
"""

with open('backend_mock_data.js', 'w', encoding='utf-8') as f:
    f.write(backend_content)

with open('frontend_data.js', 'w', encoding='utf-8') as f:
    f.write(frontend_content)

print("Generated files successfully.")
