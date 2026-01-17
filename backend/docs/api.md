Teams

GET /api/team
GET /api/team/:id
POST /api/team
PUT /api/team/:id
DELETE /api/team/:id
GET /api/team/stats/:team_id
GET /api/team/season-stats/:team_id

Squad

GET /api/squad?team_id=:team_id
GET /api/squad/:id
POST /api/squad
PUT /api/squad/:id
DELETE /api/squad/:id
GET /api/squad/summary/:team_id
GET /api/squad/best11/:team_id
GET /api/squad/average-rating/:team_id

Fixtures

GET /api/fixtures?team_id=:team_id
GET /api/fixture/:id
POST /api/fixture
PUT /api/fixture/:id
DELETE /api/fixture/:id
GET /api/fixtures/upcoming/:team_id
GET /api/fixtures/played/:team_id

Matches

GET /api/matches?team_id=:team_id
GET /api/match/:id
POST /api/match
PUT /api/match/:id
DELETE /api/match/:id
GET /api/matches/details/:match_id
GET /api/matches/lineup/:match_id
POST /api/matches/lineup
PUT /api/matches/lineup/:id
DELETE /api/matches/lineup/:id
