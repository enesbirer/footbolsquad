const mockPlayers = [
  // 1. Galatasaray (11 Starters + 6 Subs)
  { id: 1, name: 'Muslera', position: 'GK', rating: 99, team_id: 1, team_name: 'Galatasaray', age: 37, image: 'https://tmssl.akamaized.net/images/portrait/header/58088-1668500289.jpg' },
  { id: 2, name: 'Kaan Ayhan', position: 'DF', rating: 77, team_id: 1, team_name: 'Galatasaray', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/119030-1662000000.jpg' },
  { id: 3, name: 'Nelsson', position: 'DF', rating: 80, team_id: 1, team_name: 'Galatasaray', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/58088-1668500289.jpg' },
  { id: 4, name: 'Abdülkerim', position: 'DF', rating: 80, team_id: 1, team_name: 'Galatasaray', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/256950-1662000000.jpg' },
  { id: 5, name: 'Köhn', position: 'DF', rating: 76, team_id: 1, team_name: 'Galatasaray', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/391807-1662000000.jpg' },
  { id: 6, name: 'Torreira', position: 'MF', rating: 83, team_id: 1, team_name: 'Galatasaray', age: 28, image: 'https://tmssl.akamaized.net/images/portrait/header/318077-1662000000.jpg' },
  { id: 7, name: 'Demirbay', position: 'MF', rating: 78, team_id: 1, team_name: 'Galatasaray', age: 30, image: 'https://tmssl.akamaized.net/images/portrait/header/85906-1662000000.jpg' },
  { id: 8, name: 'Mertens', position: 'MF', rating: 82, team_id: 1, team_name: 'Galatasaray', age: 36, image: 'https://tmssl.akamaized.net/images/portrait/header/44998-1662000000.jpg' },
  { id: 9, name: 'Barış Alper', position: 'FW', rating: 78, team_id: 1, team_name: 'Galatasaray', age: 23, image: 'https://tmssl.akamaized.net/images/portrait/header/58088-1668500289.jpg' },
  { id: 10, name: 'Kerem A.', position: 'FW', rating: 79, team_id: 1, team_name: 'Galatasaray', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/318077-1662000000.jpg' },
  { id: 11, name: 'Icardi', position: 'FW', rating: 88, team_id: 1, team_name: 'Galatasaray', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/68863-1695025732.jpg' },
  // Subs
  { id: 12, name: 'Günay', position: 'GK', rating: 72, team_id: 1, team_name: 'Galatasaray', age: 32, image: 'https://tmssl.akamaized.net/images/portrait/header/113652-1662000000.jpg' },
  { id: 13, name: 'Sanchez', position: 'DF', rating: 81, team_id: 1, team_name: 'Galatasaray', age: 27, image: 'https://tmssl.akamaized.net/images/portrait/header/401537-1694000000.jpg' },
  { id: 14, name: 'Berkan', position: 'MF', rating: 74, team_id: 1, team_name: 'Galatasaray', age: 26, image: 'https://tmssl.akamaized.net/images/portrait/header/595020-1662000000.jpg' },
  { id: 15, name: 'Zaha', position: 'FW', rating: 82, team_id: 1, team_name: 'Galatasaray', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/146810-1695026266.jpg' },
  { id: 16, name: 'Tete', position: 'FW', rating: 76, team_id: 1, team_name: 'Galatasaray', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/552097-1662000000.jpg' },
  { id: 17, name: 'Vinicius', position: 'FW', rating: 75, team_id: 1, team_name: 'Galatasaray', age: 28, image: 'https://tmssl.akamaized.net/images/portrait/header/371998-1662000000.jpg' },

  // 2. Fenerbahçe (11 Starters + 6 Subs)
  { id: 21, name: 'Livakovic', position: 'GK', rating: 82, team_id: 2, team_name: 'Fenerbahçe', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/205927-1692900000.jpg' },
  { id: 22, name: 'Osayi-Samuel', position: 'DF', rating: 78, team_id: 2, team_name: 'Fenerbahçe', age: 26, image: 'https://tmssl.akamaized.net/images/portrait/header/332299-1662000000.jpg' },
  { id: 23, name: 'Becao', position: 'DF', rating: 80, team_id: 2, team_name: 'Fenerbahçe', age: 28, image: 'https://tmssl.akamaized.net/images/portrait/header/363820-1662000000.jpg' },
  { id: 24, name: 'Djiku', position: 'DF', rating: 79, team_id: 2, team_name: 'Fenerbahçe', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/257805-1695028285.jpg' },
  { id: 25, name: 'Ferdi', position: 'DF', rating: 82, team_id: 2, team_name: 'Fenerbahçe', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/366960-1695027585.jpg' },
  { id: 26, name: 'İsmail Yüksek', position: 'MF', rating: 77, team_id: 2, team_name: 'Fenerbahçe', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/696881-1662000000.jpg' },
  { id: 27, name: 'Fred', position: 'MF', rating: 83, team_id: 2, team_name: 'Fenerbahçe', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/191614-1692000000.jpg' },
  { id: 28, name: 'Szymanski', position: 'MF', rating: 81, team_id: 2, team_name: 'Fenerbahçe', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/420836-1695027885.jpg' },
  { id: 29, name: 'İrfan Can', position: 'MF', rating: 80, team_id: 2, team_name: 'Fenerbahçe', age: 28, image: 'https://tmssl.akamaized.net/images/portrait/header/264426-1662000000.jpg' },
  { id: 30, name: 'Tadic', position: 'FW', rating: 85, team_id: 2, team_name: 'Fenerbahçe', age: 35, image: 'https://tmssl.akamaized.net/images/portrait/header/36139-1695028085.jpg' },
  { id: 31, name: 'Dzeko', position: 'FW', rating: 84, team_id: 2, team_name: 'Fenerbahçe', age: 38, image: 'https://tmssl.akamaized.net/images/portrait/header/28396-1687000000.jpg' },
  // Subs
  { id: 32, name: 'İrfan Can E.', position: 'GK', rating: 73, team_id: 2, team_name: 'Fenerbahçe', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/378406-1662000000.jpg' },
  { id: 33, name: 'Çağlar', position: 'DF', rating: 79, team_id: 2, team_name: 'Fenerbahçe', age: 27, image: 'https://tmssl.akamaized.net/images/portrait/header/312290-1662000000.jpg' },
  { id: 34, name: 'Oosterwolde', position: 'DF', rating: 75, team_id: 2, team_name: 'Fenerbahçe', age: 22, image: 'https://tmssl.akamaized.net/images/portrait/header/603384-1662000000.jpg' },
  { id: 35, name: 'Mert Hakan', position: 'MF', rating: 74, team_id: 2, team_name: 'Fenerbahçe', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/264426-1662000000.jpg' },
  { id: 36, name: 'Cengiz Ünder', position: 'FW', rating: 79, team_id: 2, team_name: 'Fenerbahçe', age: 26, image: 'https://tmssl.akamaized.net/images/portrait/header/340254-1662000000.jpg' },
  { id: 37, name: 'Batshuayi', position: 'FW', rating: 80, team_id: 2, team_name: 'Fenerbahçe', age: 30, image: 'https://tmssl.akamaized.net/images/portrait/header/173312-1662000000.jpg' },

  // 3. Beşiktaş (11 Starters + 6 Subs)
  { id: 41, name: 'Mert Günok', position: 'GK', rating: 78, team_id: 3, team_name: 'Beşiktaş', age: 34, image: 'https://tmssl.akamaized.net/images/portrait/header/45516-1662000000.jpg' },
  { id: 42, name: 'Svensson', position: 'DF', rating: 76, team_id: 3, team_name: 'Beşiktaş', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/192843-1662000000.jpg' },
  { id: 43, name: 'Colley', position: 'DF', rating: 77, team_id: 3, team_name: 'Beşiktaş', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/256667-1662000000.jpg' },
  { id: 44, name: 'Necip Uysal', position: 'DF', rating: 74, team_id: 3, team_name: 'Beşiktaş', age: 33, image: 'https://tmssl.akamaized.net/images/portrait/header/56534-1662000000.jpg' },
  { id: 45, name: 'Masuaku', position: 'DF', rating: 76, team_id: 3, team_name: 'Beşiktaş', age: 30, image: 'https://tmssl.akamaized.net/images/portrait/header/173312-1662000000.jpg' },
  { id: 46, name: 'Al-Musrati', position: 'MF', rating: 79, team_id: 3, team_name: 'Beşiktaş', age: 28, image: 'https://tmssl.akamaized.net/images/portrait/header/387431-1695028485.jpg' },
  { id: 47, name: 'Gedson', position: 'MF', rating: 80, team_id: 3, team_name: 'Beşiktaş', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/358114-1662628489.jpg' },
  { id: 48, name: 'Muci', position: 'MF', rating: 77, team_id: 3, team_name: 'Beşiktaş', age: 23, image: 'https://tmssl.akamaized.net/images/portrait/header/655883-1707000000.jpg' },
  { id: 49, name: 'Rashica', position: 'FW', rating: 79, team_id: 3, team_name: 'Beşiktaş', age: 27, image: 'https://tmssl.akamaized.net/images/portrait/header/335811-1662000000.jpg' },
  { id: 50, name: 'Semih', position: 'FW', rating: 77, team_id: 3, team_name: 'Beşiktaş', age: 18, image: 'https://tmssl.akamaized.net/images/portrait/header/937860-1704000000.jpg' },
  { id: 51, name: 'Aboubakar', position: 'FW', rating: 78, team_id: 3, team_name: 'Beşiktaş', age: 32, image: 'https://tmssl.akamaized.net/images/portrait/header/335811-1662000000.jpg' },
  // Subs
  { id: 52, name: 'Ersin', position: 'GK', rating: 74, team_id: 3, team_name: 'Beşiktaş', age: 23, image: 'https://tmssl.akamaized.net/images/portrait/header/56534-1662000000.jpg' },
  { id: 53, name: 'Amartey', position: 'DF', rating: 75, team_id: 3, team_name: 'Beşiktaş', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/256667-1662000000.jpg' },
  { id: 54, name: 'Onur Bulut', position: 'DF', rating: 75, team_id: 3, team_name: 'Beşiktaş', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/173312-1662000000.jpg' },
  { id: 55, name: 'Salih Uçan', position: 'MF', rating: 76, team_id: 3, team_name: 'Beşiktaş', age: 30, image: 'https://tmssl.akamaized.net/images/portrait/header/171452-1662000000.jpg' },
  { id: 56, name: 'Ghezzal', position: 'FW', rating: 78, team_id: 3, team_name: 'Beşiktaş', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/335811-1662000000.jpg' },
  { id: 57, name: 'Muleka', position: 'FW', rating: 74, team_id: 3, team_name: 'Beşiktaş', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/335811-1662000000.jpg' },

  // 4. Real Madrid
  { id: 61, name: 'Courtois', position: 'GK', rating: 90, team_id: 4, team_name: 'Real Madrid', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/108390-1662000000.jpg' },
  { id: 62, name: 'Carvajal', position: 'DF', rating: 84, team_id: 4, team_name: 'Real Madrid', age: 32, image: 'https://tmssl.akamaized.net/images/portrait/header/138927-1662000000.jpg' },
  { id: 63, name: 'Rüdiger', position: 'DF', rating: 85, team_id: 4, team_name: 'Real Madrid', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/86202-1662000000.jpg' },
  { id: 64, name: 'Militao', position: 'DF', rating: 85, team_id: 4, team_name: 'Real Madrid', age: 26, image: 'https://tmssl.akamaized.net/images/portrait/header/341577-1662000000.jpg' },
  { id: 65, name: 'Mendy', position: 'DF', rating: 82, team_id: 4, team_name: 'Real Madrid', age: 28, image: 'https://tmssl.akamaized.net/images/portrait/header/157495-1662000000.jpg' },
  { id: 66, name: 'Tchouameni', position: 'MF', rating: 84, team_id: 4, team_name: 'Real Madrid', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/640428-1662000000.jpg' },
  { id: 67, name: 'Kroos', position: 'MF', rating: 86, team_id: 4, team_name: 'Real Madrid', age: 34, image: 'https://tmssl.akamaized.net/images/portrait/header/31909-1662000000.jpg' },
  { id: 68, name: 'Valverde', position: 'MF', rating: 88, team_id: 4, team_name: 'Real Madrid', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/369081-1662000000.jpg' },
  { id: 69, name: 'Bellingham', position: 'MF', rating: 90, team_id: 4, team_name: 'Real Madrid', age: 20, image: 'https://tmssl.akamaized.net/images/portrait/header/581678-1693987823.jpg' },
  { id: 70, name: 'Vinicius Jr', position: 'FW', rating: 89, team_id: 4, team_name: 'Real Madrid', age: 23, image: 'https://tmssl.akamaized.net/images/portrait/header/371998-1662000000.jpg' },
  { id: 71, name: 'Rodrygo', position: 'FW', rating: 85, team_id: 4, team_name: 'Real Madrid', age: 23, image: 'https://tmssl.akamaized.net/images/portrait/header/412363-1662000000.jpg' },
  // Subs
  { id: 72, name: 'Lunin', position: 'GK', rating: 82, team_id: 4, team_name: 'Real Madrid', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/412363-1662000000.jpg' },
  { id: 73, name: 'Nacho', position: 'DF', rating: 80, team_id: 4, team_name: 'Real Madrid', age: 34, image: 'https://tmssl.akamaized.net/images/portrait/header/138927-1662000000.jpg' },
  { id: 74, name: 'Vazquez', position: 'DF', rating: 80, team_id: 4, team_name: 'Real Madrid', age: 32, image: 'https://tmssl.akamaized.net/images/portrait/header/138927-1662000000.jpg' },
  { id: 75, name: 'Camavinga', position: 'MF', rating: 84, team_id: 4, team_name: 'Real Madrid', age: 21, image: 'https://tmssl.akamaized.net/images/portrait/header/640428-1662000000.jpg' },
  { id: 76, name: 'Modric', position: 'MF', rating: 87, team_id: 4, team_name: 'Real Madrid', age: 38, image: 'https://tmssl.akamaized.net/images/portrait/header/31909-1662000000.jpg' },
  { id: 77, name: 'Brahim', position: 'FW', rating: 82, team_id: 4, team_name: 'Real Madrid', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/412363-1662000000.jpg' },

  // 5. Barcelona
  { id: 81, name: 'Ter Stegen', position: 'GK', rating: 89, team_id: 5, team_name: 'Barcelona', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/74857-1662000000.jpg' },
  { id: 82, name: 'Kounde', position: 'DF', rating: 84, team_id: 5, team_name: 'Barcelona', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/411975-1662000000.jpg' },
  { id: 83, name: 'Araujo', position: 'DF', rating: 86, team_id: 5, team_name: 'Barcelona', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/480267-1662000000.jpg' },
  { id: 84, name: 'Cubarsi', position: 'DF', rating: 78, team_id: 5, team_name: 'Barcelona', age: 17, image: 'https://tmssl.akamaized.net/images/portrait/header/480267-1662000000.jpg' },
  { id: 85, name: 'Cancelo', position: 'DF', rating: 85, team_id: 5, team_name: 'Barcelona', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/182712-1662000000.jpg' },
  { id: 86, name: 'Christensen', position: 'MF', rating: 83, team_id: 5, team_name: 'Barcelona', age: 27, image: 'https://tmssl.akamaized.net/images/portrait/header/198583-1662000000.jpg' },
  { id: 87, name: 'De Jong', position: 'MF', rating: 87, team_id: 5, team_name: 'Barcelona', age: 26, image: 'https://tmssl.akamaized.net/images/portrait/header/326330-1662000000.jpg' },
  { id: 88, name: 'Gündogan', position: 'MF', rating: 86, team_id: 5, team_name: 'Barcelona', age: 33, image: 'https://tmssl.akamaized.net/images/portrait/header/53622-1662000000.jpg' },
  { id: 89, name: 'Yamal', position: 'FW', rating: 80, team_id: 5, team_name: 'Barcelona', age: 16, image: 'https://tmssl.akamaized.net/images/portrait/header/937958-1704000000.jpg' },
  { id: 90, name: 'Raphinha', position: 'FW', rating: 84, team_id: 5, team_name: 'Barcelona', age: 27, image: 'https://tmssl.akamaized.net/images/portrait/header/53622-1662000000.jpg' },
  { id: 91, name: 'Lewandowski', position: 'FW', rating: 90, team_id: 5, team_name: 'Barcelona', age: 35, image: 'https://tmssl.akamaized.net/images/portrait/header/38253-1662000000.jpg' },
  // Subs
  { id: 92, name: 'Inaki Pena', position: 'GK', rating: 75, team_id: 5, team_name: 'Barcelona', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/74857-1662000000.jpg' },
  { id: 93, name: 'Inigo Martinez', position: 'DF', rating: 81, team_id: 5, team_name: 'Barcelona', age: 32, image: 'https://tmssl.akamaized.net/images/portrait/header/198583-1662000000.jpg' },
  { id: 94, name: 'Fort', position: 'DF', rating: 73, team_id: 5, team_name: 'Barcelona', age: 17, image: 'https://tmssl.akamaized.net/images/portrait/header/182712-1662000000.jpg' },
  { id: 95, name: 'Romeu', position: 'MF', rating: 79, team_id: 5, team_name: 'Barcelona', age: 32, image: 'https://tmssl.akamaized.net/images/portrait/header/326330-1662000000.jpg' },
  { id: 96, name: 'Pedri', position: 'MF', rating: 86, team_id: 5, team_name: 'Barcelona', age: 21, image: 'https://tmssl.akamaized.net/images/portrait/header/683840-1620304992.jpg' },
  { id: 97, name: 'Ferran Torres', position: 'FW', rating: 82, team_id: 5, team_name: 'Barcelona', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/53622-1662000000.jpg' },

  // 6. Liverpool
  { id: 101, name: 'Alisson', position: 'GK', rating: 89, team_id: 6, team_name: 'Liverpool', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/105470-1662000000.jpg' },
  { id: 102, name: 'Alexander-Arnold', position: 'DF', rating: 86, team_id: 6, team_name: 'Liverpool', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/314353-1662000000.jpg' },
  { id: 103, name: 'Konate', position: 'DF', rating: 82, team_id: 6, team_name: 'Liverpool', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/357119-1662000000.jpg' },
  { id: 104, name: 'Van Dijk', position: 'DF', rating: 89, team_id: 6, team_name: 'Liverpool', age: 32, image: 'https://tmssl.akamaized.net/images/portrait/header/139208-1662000000.jpg' },
  { id: 105, name: 'Robertson', position: 'DF', rating: 85, team_id: 6, team_name: 'Liverpool', age: 30, image: 'https://tmssl.akamaized.net/images/portrait/header/234803-1662000000.jpg' },
  { id: 106, name: 'Endo', position: 'MF', rating: 80, team_id: 6, team_name: 'Liverpool', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/113725-1662000000.jpg' },
  { id: 107, name: 'Mac Allister', position: 'MF', rating: 85, team_id: 6, team_name: 'Liverpool', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/532826-1662000000.jpg' },
  { id: 108, name: 'Szoboszlai', position: 'MF', rating: 84, team_id: 6, team_name: 'Liverpool', age: 23, image: 'https://tmssl.akamaized.net/images/portrait/header/451276-1662000000.jpg' },
  { id: 109, name: 'Salah', position: 'FW', rating: 89, team_id: 6, team_name: 'Liverpool', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/148455-1662000000.jpg' },
  { id: 110, name: 'Nunez', position: 'FW', rating: 83, team_id: 6, team_name: 'Liverpool', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/546543-1662000000.jpg' },
  { id: 111, name: 'Diaz', position: 'FW', rating: 84, team_id: 6, team_name: 'Liverpool', age: 27, image: 'https://tmssl.akamaized.net/images/portrait/header/480692-1662000000.jpg' },
  // Subs
  { id: 112, name: 'Kelleher', position: 'GK', rating: 77, team_id: 6, team_name: 'Liverpool', age: 25, image: 'https://tmssl.akamaized.net/images/portrait/header/105470-1662000000.jpg' },
  { id: 113, name: 'Gomez', position: 'DF', rating: 79, team_id: 6, team_name: 'Liverpool', age: 26, image: 'https://tmssl.akamaized.net/images/portrait/header/314353-1662000000.jpg' },
  { id: 114, name: 'Tsimikas', position: 'DF', rating: 78, team_id: 6, team_name: 'Liverpool', age: 27, image: 'https://tmssl.akamaized.net/images/portrait/header/234803-1662000000.jpg' },
  { id: 115, name: 'Jones', position: 'MF', rating: 79, team_id: 6, team_name: 'Liverpool', age: 23, image: 'https://tmssl.akamaized.net/images/portrait/header/451276-1662000000.jpg' },
  { id: 116, name: 'Elliott', position: 'MF', rating: 78, team_id: 6, team_name: 'Liverpool', age: 20, image: 'https://tmssl.akamaized.net/images/portrait/header/532826-1662000000.jpg' },
  { id: 117, name: 'Gakpo', position: 'FW', rating: 82, team_id: 6, team_name: 'Liverpool', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/546543-1662000000.jpg' },

  // 7. Man City
  { id: 121, name: 'Ederson', position: 'GK', rating: 88, team_id: 7, team_name: 'Man City', age: 30, image: 'https://tmssl.akamaized.net/images/portrait/header/238223-1662000000.jpg' },
  { id: 122, name: 'Walker', position: 'DF', rating: 85, team_id: 7, team_name: 'Man City', age: 33, image: 'https://tmssl.akamaized.net/images/portrait/header/95424-1662000000.jpg' },
  { id: 123, name: 'Ruben Dias', position: 'DF', rating: 89, team_id: 7, team_name: 'Man City', age: 26, image: 'https://tmssl.akamaized.net/images/portrait/header/417364-1662000000.jpg' },
  { id: 124, name: 'Stones', position: 'DF', rating: 85, team_id: 7, team_name: 'Man City', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/417364-1662000000.jpg' },
  { id: 125, name: 'Gvardiol', position: 'DF', rating: 83, team_id: 7, team_name: 'Man City', age: 22, image: 'https://tmssl.akamaized.net/images/portrait/header/417364-1662000000.jpg' },
  { id: 126, name: 'Rodri', position: 'MF', rating: 91, team_id: 7, team_name: 'Man City', age: 27, image: 'https://tmssl.akamaized.net/images/portrait/header/417364-1662000000.jpg' },
  { id: 127, name: 'De Bruyne', position: 'MF', rating: 91, team_id: 7, team_name: 'Man City', age: 32, image: 'https://tmssl.akamaized.net/images/portrait/header/88755-1662000000.jpg' },
  { id: 128, name: 'Bernardo', position: 'MF', rating: 88, team_id: 7, team_name: 'Man City', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/241641-1662000000.jpg' },
  { id: 129, name: 'Foden', position: 'FW', rating: 87, team_id: 7, team_name: 'Man City', age: 23, image: 'https://tmssl.akamaized.net/images/portrait/header/406635-1662000000.jpg' },
  { id: 130, name: 'Grealish', position: 'FW', rating: 84, team_id: 7, team_name: 'Man City', age: 28, image: 'https://tmssl.akamaized.net/images/portrait/header/203460-1662000000.jpg' },
  { id: 131, name: 'Haaland', position: 'FW', rating: 92, team_id: 7, team_name: 'Man City', age: 23, image: 'https://tmssl.akamaized.net/images/portrait/header/418560-1662000000.jpg' },
  // Subs
  { id: 132, name: 'Ortega', position: 'GK', rating: 78, team_id: 7, team_name: 'Man City', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/143763-1662000000.jpg' },
  { id: 133, name: 'Ake', position: 'DF', rating: 82, team_id: 7, team_name: 'Man City', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/177476-1662000000.jpg' },
  { id: 134, name: 'Akanji', position: 'DF', rating: 83, team_id: 7, team_name: 'Man City', age: 28, image: 'https://tmssl.akamaized.net/images/portrait/header/284730-1662000000.jpg' },
  { id: 135, name: 'Kovacic', position: 'MF', rating: 83, team_id: 7, team_name: 'Man City', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/51471-1662000000.jpg' },
  { id: 136, name: 'Doku', position: 'FW', rating: 80, team_id: 7, team_name: 'Man City', age: 21, image: 'https://tmssl.akamaized.net/images/portrait/header/543486-1662000000.jpg' },
  { id: 137, name: 'Alvarez', position: 'FW', rating: 85, team_id: 7, team_name: 'Man City', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/576024-1662000000.jpg' },

  // 8. Atletico Madrid
  { id: 141, name: 'Oblak', position: 'GK', rating: 88, team_id: 8, team_name: 'Atletico Madrid', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/121483-1662000000.jpg' },
  { id: 142, name: 'Molina', position: 'DF', rating: 82, team_id: 8, team_name: 'Atletico Madrid', age: 26, image: 'https://tmssl.akamaized.net/images/portrait/header/568165-1662000000.jpg' },
  { id: 143, name: 'Gimenez', position: 'DF', rating: 83, team_id: 8, team_name: 'Atletico Madrid', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/250845-1662000000.jpg' },
  { id: 144, name: 'Witsel', position: 'DF', rating: 80, team_id: 8, team_name: 'Atletico Madrid', age: 35, image: 'https://tmssl.akamaized.net/images/portrait/header/60064-1662000000.jpg' },
  { id: 145, name: 'Hermoso', position: 'DF', rating: 82, team_id: 8, team_name: 'Atletico Madrid', age: 28, image: 'https://tmssl.akamaized.net/images/portrait/header/281769-1662000000.jpg' },
  { id: 146, name: 'Koke', position: 'MF', rating: 83, team_id: 8, team_name: 'Atletico Madrid', age: 32, image: 'https://tmssl.akamaized.net/images/portrait/header/74229-1662000000.jpg' },
  { id: 147, name: 'De Paul', position: 'MF', rating: 84, team_id: 8, team_name: 'Atletico Madrid', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/255901-1662000000.jpg' },
  { id: 148, name: 'Llorente', position: 'MF', rating: 83, team_id: 8, team_name: 'Atletico Madrid', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/282411-1662000000.jpg' },
  { id: 149, name: 'Lino', position: 'MF', rating: 80, team_id: 8, team_name: 'Atletico Madrid', age: 24, image: 'https://tmssl.akamaized.net/images/portrait/header/688758-1662000000.jpg' },
  { id: 150, name: 'Griezmann', position: 'FW', rating: 88, team_id: 8, team_name: 'Atletico Madrid', age: 33, image: 'https://tmssl.akamaized.net/images/portrait/header/125781-1662000000.jpg' },
  { id: 151, name: 'Morata', position: 'FW', rating: 83, team_id: 8, team_name: 'Atletico Madrid', age: 31, image: 'https://tmssl.akamaized.net/images/portrait/header/128223-1662000000.jpg' },
  // Subs
  { id: 152, name: 'Moldovan', position: 'GK', rating: 74, team_id: 8, team_name: 'Atletico Madrid', age: 26, image: 'https://tmssl.akamaized.net/images/portrait/header/121483-1662000000.jpg' },
  { id: 153, name: 'Savic', position: 'DF', rating: 80, team_id: 8, team_name: 'Atletico Madrid', age: 33, image: 'https://tmssl.akamaized.net/images/portrait/header/107010-1662000000.jpg' },
  { id: 154, name: 'Azpilicueta', position: 'DF', rating: 79, team_id: 8, team_name: 'Atletico Madrid', age: 34, image: 'https://tmssl.akamaized.net/images/portrait/header/57500-1662000000.jpg' },
  { id: 155, name: 'Barrios', position: 'MF', rating: 76, team_id: 8, team_name: 'Atletico Madrid', age: 20, image: 'https://tmssl.akamaized.net/images/portrait/header/798952-1662000000.jpg' },
  { id: 156, name: 'Saul', position: 'MF', rating: 78, team_id: 8, team_name: 'Atletico Madrid', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/148928-1662000000.jpg' },
  { id: 157, name: 'Correa', position: 'FW', rating: 81, team_id: 8, team_name: 'Atletico Madrid', age: 29, image: 'https://tmssl.akamaized.net/images/portrait/header/266807-1662000000.jpg' }
];

const mockTeams = [
  { 
    id: 1, 
    team_name: 'Galatasaray', 
    manager: 'Okan Buruk',
    stadium_name: 'RAMS Park', 
    stadium_capacity: 52280, 
    stadium_fill_rate: 94.5,
    budget: 45000000, 
    total_team_value: 230000000, 
    total_salary: 55000000,
    average_age: 26.8, 
    average_rating: 7.9,
    built_year: 2011,
    surface: 'Hibrit Çim',
    dimensions: '105m x 68m',
    vip_suites: 198,
    parking: '2,500 Araç',
    lighting: 'LED Pro',
    main_sponsor: 'Sixt',
    kit_sponsor: 'Puma',
    broadcast_income: 85000000,
    matchday_income: 45000000,
    merch_income: 35000000,
    debt: 250000000,
    foreigners: 14,
    national_players: 8,
    academy: 6,
    avg_contract: '2.5 Yıl',
    injured: 2,
    suspended: 0
  },
  { 
    id: 2, 
    team_name: 'Fenerbahçe', 
    manager: 'Jose Mourinho',
    stadium_name: 'Ülker Stadyumu', 
    stadium_capacity: 47834, 
    stadium_fill_rate: 92.0,
    budget: 50000000, 
    total_team_value: 250000000, 
    total_salary: 60000000,
    average_age: 27.1, 
    average_rating: 8.0,
    built_year: 2006,
    surface: 'Hibrit Çim',
    dimensions: '105m x 68m',
    vip_suites: 64,
    parking: '1,500 Araç',
    lighting: 'Philips LED',
    main_sponsor: 'Otokoç',
    kit_sponsor: 'Puma',
    broadcast_income: 88000000,
    matchday_income: 40000000,
    merch_income: 42000000,
    debt: 300000000,
    foreigners: 15,
    national_players: 9,
    academy: 5,
    avg_contract: '2.8 Yıl',
    injured: 3,
    suspended: 1
  },
  { 
    id: 3, 
    team_name: 'Beşiktaş', 
    manager: 'Giovanni van Bronckhorst',
    stadium_name: 'Tüpraş Stadyumu', 
    stadium_capacity: 42590, 
    stadium_fill_rate: 88.5,
    budget: 35000000, 
    total_team_value: 180000000, 
    total_salary: 45000000,
    average_age: 26.5, 
    average_rating: 7.7,
    built_year: 2016,
    surface: 'Hibrit Çim',
    dimensions: '105m x 68m',
    vip_suites: 147,
    parking: '1,800 Araç',
    lighting: 'LED Arena',
    main_sponsor: 'Rain',
    kit_sponsor: 'Adidas',
    broadcast_income: 75000000,
    matchday_income: 35000000,
    merch_income: 25000000,
    debt: 200000000,
    foreigners: 13,
    national_players: 7,
    academy: 8,
    avg_contract: '2.2 Yıl',
    injured: 4,
    suspended: 0
  },
  { 
    id: 4, 
    team_name: 'Real Madrid', 
    manager: 'Carlo Ancelotti',
    stadium_name: 'Santiago Bernabéu', 
    stadium_capacity: 81044, 
    stadium_fill_rate: 98.2,
    budget: 250000000, 
    total_team_value: 1200000000, 
    total_salary: 300000000,
    average_age: 27.5, 
    average_rating: 9.1,
    built_year: 1947,
    surface: 'Hibrit Çim (Geri Çekilebilir)',
    dimensions: '105m x 68m',
    vip_suites: 245,
    parking: '5,000 Araç',
    lighting: 'LED 360 Scoreboard',
    main_sponsor: 'Emirates',
    kit_sponsor: 'Adidas',
    broadcast_income: 200000000,
    matchday_income: 150000000,
    merch_income: 180000000,
    debt: 100000000,
    foreigners: 18,
    national_players: 6,
    academy: 10,
    avg_contract: '3.5 Yıl',
    injured: 2,
    suspended: 0
  },
  { 
    id: 5, 
    team_name: 'Barcelona', 
    manager: 'Hansi Flick',
    stadium_name: 'Spotify Camp Nou', 
    stadium_capacity: 99354, 
    stadium_fill_rate: 96.0,
    budget: 150000000, 
    total_team_value: 1000000000, 
    total_salary: 250000000,
    average_age: 25.8, 
    average_rating: 8.8,
    built_year: 1957,
    surface: 'Hibrit Çim',
    dimensions: '105m x 68m',
    vip_suites: 120,
    parking: '3,000 Araç',
    lighting: 'LED Pro',
    main_sponsor: 'Spotify',
    kit_sponsor: 'Nike',
    broadcast_income: 145000000,
    matchday_income: 90000000,
    merch_income: 150000000,
    debt: 950000000,
    foreigners: 16,
    national_players: 10,
    academy: 12,
    avg_contract: '3.0 Yıl',
    injured: 5,
    suspended: 1
  },
  { 
    id: 6, 
    team_name: 'Liverpool', 
    manager: 'Arne Slot',
    stadium_name: 'Anfield', 
    stadium_capacity: 61276, 
    stadium_fill_rate: 99.8,
    budget: 100000000, 
    total_team_value: 950000000, 
    total_salary: 180000000,
    average_age: 26.2, 
    average_rating: 8.7,
    built_year: 1884,
    surface: 'Desso GrassMaster',
    dimensions: '101m x 68m',
    vip_suites: 80,
    parking: '1,800 Araç',
    lighting: 'LED HD',
    main_sponsor: 'Standard Chartered',
    kit_sponsor: 'Nike',
    broadcast_income: 160000000,
    matchday_income: 100000000,
    merch_income: 110000000,
    debt: 150000000,
    foreigners: 20,
    national_players: 14,
    academy: 7,
    avg_contract: '3.2 Yıl',
    injured: 4,
    suspended: 0
  },
  { 
    id: 7, 
    team_name: 'Manchester City', 
    manager: 'Pep Guardiola',
    stadium_name: 'Etihad Stadium', 
    stadium_capacity: 53400, 
    stadium_fill_rate: 98.9,
    budget: 200000000, 
    total_team_value: 1300000000, 
    total_salary: 280000000,
    average_age: 26.5, 
    average_rating: 9.0,
    built_year: 2002,
    surface: 'Desso GrassMaster',
    dimensions: '105m x 68m',
    vip_suites: 66,
    parking: '2,800 Araç',
    lighting: 'Smart LED',
    main_sponsor: 'Etihad Airways',
    kit_sponsor: 'Puma',
    broadcast_income: 170000000,
    matchday_income: 80000000,
    merch_income: 130000000,
    debt: 50000000,
    foreigners: 19,
    national_players: 16,
    academy: 5,
    avg_contract: '3.8 Yıl',
    injured: 1,
    suspended: 0
  },
  { 
    id: 8, 
    team_name: 'Atletico Madrid', 
    manager: 'Diego Simeone',
    stadium_name: 'Cívitas Metropolitano', 
    stadium_capacity: 70460, 
    stadium_fill_rate: 93.5,
    budget: 60000000, 
    total_team_value: 550000000, 
    total_salary: 130000000,
    average_age: 28.5, 
    average_rating: 8.3,
    built_year: 2017,
    surface: 'Hibrit Çim',
    dimensions: '105m x 68m',
    vip_suites: 110,
    parking: '4,000 Araç',
    lighting: 'LED Pro',
    main_sponsor: 'Riyadh Air',
    kit_sponsor: 'Nike',
    broadcast_income: 110000000,
    matchday_income: 60000000,
    merch_income: 50000000,
    debt: 450000000,
    foreigners: 18,
    national_players: 11,
    academy: 4,
    avg_contract: '2.8 Yıl',
    injured: 2,
    suspended: 2
  }
];

// League Opponents for Fixture Generation
const LEAGUE_OPPONENTS = {
  1: ['Fenerbahçe', 'Beşiktaş', 'Trabzonspor', 'Adana Demirspor', 'Başakşehir', 'Konyaspor', 'Kayserispor', 'Antalyaspor', 'Kasımpaşa', 'Alanyaspor', 'Sivasspor', 'Rizespor', 'Gaziantep FK', 'Ankaragücü', 'Hatayspor', 'Samsunspor', 'Pendikspor', 'İstanbulspor', 'Karagümrük'], // Süper Lig
  2: ['Galatasaray', 'Beşiktaş', 'Trabzonspor', 'Adana Demirspor', 'Başakşehir', 'Konyaspor', 'Kayserispor', 'Antalyaspor', 'Kasımpaşa', 'Alanyaspor', 'Sivasspor', 'Rizespor', 'Gaziantep FK', 'Ankaragücü', 'Hatayspor', 'Samsunspor', 'Pendikspor', 'İstanbulspor', 'Karagümrük'],
  3: ['Galatasaray', 'Fenerbahçe', 'Trabzonspor', 'Adana Demirspor', 'Başakşehir', 'Konyaspor', 'Kayserispor', 'Antalyaspor', 'Kasımpaşa', 'Alanyaspor', 'Sivasspor', 'Rizespor', 'Gaziantep FK', 'Ankaragücü', 'Hatayspor', 'Samsunspor', 'Pendikspor', 'İstanbulspor', 'Karagümrük'],
  4: ['Barcelona', 'Atletico Madrid', 'Sevilla', 'Valencia', 'Athletic Bilbao', 'Real Sociedad', 'Betis', 'Villarreal', 'Girona', 'Celta Vigo', 'Osasuna', 'Getafe', 'Rayo Vallecano', 'Mallorca', 'Alaves', 'Las Palmas', 'Cadiz', 'Granada', 'Almeria'], // La Liga
  5: ['Real Madrid', 'Atletico Madrid', 'Sevilla', 'Valencia', 'Athletic Bilbao', 'Real Sociedad', 'Betis', 'Villarreal', 'Girona', 'Celta Vigo', 'Osasuna', 'Getafe', 'Rayo Vallecano', 'Mallorca', 'Alaves', 'Las Palmas', 'Cadiz', 'Granada', 'Almeria'],
  8: ['Real Madrid', 'Barcelona', 'Sevilla', 'Valencia', 'Athletic Bilbao', 'Real Sociedad', 'Betis', 'Villarreal', 'Girona', 'Celta Vigo', 'Osasuna', 'Getafe', 'Rayo Vallecano', 'Mallorca', 'Alaves', 'Las Palmas', 'Cadiz', 'Granada', 'Almeria'],
  6: ['Man City', 'Arsenal', 'Man Utd', 'Chelsea', 'Tottenham', 'Aston Villa', 'Newcastle', 'West Ham', 'Brighton', 'Wolves', 'Fulham', 'Bournemouth', 'Crystal Palace', 'Brentford', 'Everton', 'Nottm Forest', 'Luton', 'Burnley', 'Sheffield Utd'], // Premier League
  7: ['Liverpool', 'Arsenal', 'Man Utd', 'Chelsea', 'Tottenham', 'Aston Villa', 'Newcastle', 'West Ham', 'Brighton', 'Wolves', 'Fulham', 'Bournemouth', 'Crystal Palace', 'Brentford', 'Everton', 'Nottm Forest', 'Luton', 'Burnley', 'Sheffield Utd']
};

function generateFixtures(teamId) {
  const opponents = LEAGUE_OPPONENTS[teamId] || LEAGUE_OPPONENTS[1];
  const fixtures = [];
  const totalWeeks = 38;
  const currentWeek = 8; // Simulating we are in week 8

  for (let i = 0; i < totalWeeks; i++) {
     const week = i + 1;
     const opponent = opponents[i % opponents.length];
     const isHome = i % 2 === 0;
     const isPlayed = week <= currentWeek;
     
     // Determine result
     let result = null;
     if (isPlayed) {
        const rand = Math.random();
        result = rand > 0.3 ? 'win' : (rand > 0.15 ? 'draw' : 'loss');
     }

     const date = new Date(2023, 7, 12 + (i * 7)); // Start Aug 12

     fixtures.push({
       id: 1000 + i,
       week: week,
       opponent: opponent,
       home_or_away: isHome ? 'home' : 'away',
       status: isPlayed ? 'played' : 'scheduled',
       result: result,
       match_date: date.toISOString(),
       stadium: isHome ? (mockTeams.find(t => t.id == teamId)?.stadium_name || 'Stadium') : 'Deplasman'
     });
  }
  return fixtures;
}

function handleDbError(err, res, type, req) {
  console.warn(`DB Connection Error (${type}), returning Mock Data.`, err.message);
  
  if (type === 'squad_list') {
      // If req is provided, use it to filter players
      const teamId = (req && req.query && req.query.team_id) ? req.query.team_id : ((req && req.params) ? (req.params.team_id || req.params.id) : 1);
      const data = getSquadByTeamId(teamId);
      return res.json({ success: true, data: data, _isMock: true });
  }
  
  // Generic Mock Data Response
  const mockData = getMockData(type, req);
  if (mockData) {
      return res.json({ success: true, data: mockData, _isMock: true });
  }

  return res.status(500).json({ success: false, message: 'Database Error' });
}

function getSquadByTeamId(teamId) {
  const tid = Number(teamId);
  const players = mockPlayers.filter(p => p.team_id === tid);
  
  // Sort: GK first, then others (simplified)
  // Ensure we identify roles
  return players.map((p, index) => ({
      id: p.id,
      player_id: p.id,
      team_id: tid,
      team_name: p.team_name,
      position: p.position,
      role: index < 11 ? 'first_eleven' : 'substitute',
      player_name: p.name,
      name: p.name, // ADDED for frontend compatibility
      rating: p.rating,
      salary: p.salary || 0,
      image: p.image,
      age: p.age
  }));
}

function getMockData(type, req) {
  // Try to get Team ID from request if possible
  let teamId = (req && req.query && req.query.team_id) ? req.query.team_id : null;
  if (!teamId && req && req.params) {
      teamId = req.params.team_id || req.params.id;
  }
  teamId = Number(teamId || 1);

  switch (type) {
      case 'teams':
          return mockTeams;
      case 'team_info':
          return mockTeams.find(t => t.id === teamId) || mockTeams[0];
      case 'team_stats':
          const team = mockTeams.find(t => t.id === teamId) || mockTeams[0];
          return {
              player_count: team.foreigners + team.national_players, // Approximate
              average_age: team.average_age,
              average_rating: team.average_rating,
              total_salary: team.total_salary
          };
      case 'squad_summary':
          const tSum = mockTeams.find(t => t.id === teamId) || mockTeams[0];
          return {
             player_count: tSum.foreigners + tSum.national_players,
             average_rating: tSum.average_rating,
             average_age: tSum.average_age,
             total_salary: tSum.total_salary
          };
      case 'fixtures_season':
          return generateFixtures(teamId);
      default:
          return null;
  }
}

module.exports = { handleDbError, getSquadByTeamId, getMockData, mockTeams };
