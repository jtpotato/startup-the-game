# Startup: The Game

## Initial Concept

A web game that consists of two random spin the wheels
one wheel is labeled "Product type", the second wheel is labeled "Target audience".

The goal of the game is to come up with a startup idea based on the two random selections from the wheels.

Product types prefilled in the wheel are: "OF", "website builder", "course", "wellness (physical)", "learning app", "agi", "dropship", "wellness (software)", "gpt wrapper", "server host", "pdf", "edtech", "robotics", "distributor????", "fintech", "agentic ai".

Target audiences prefilled in the wheel are: "students", "founders", "coders", "military", "hr people", "infra", "content creators", "teachers/educators", "twitter users", "parents", "government", "sales/advertising", "other agentic ais (e.g. mcp)", "sam altman and oliver mulherin", "techbros", "cryptobros", "far left? (extremely)", "real estate", "psychologists/psychiatrists", "lawyers", "songwriters", "artists", "engineers", "b2b", "the very far right", "pets", "couples", "tcg players".

Players can input their own product types and target audiences to be added to the wheels.

"Generate idea" button spins both wheels and displays the selected product type and target audience.

Available are textboxes for the player. These textboxes are "Name", "Description/what it does", "What problem does it solve", "Elevator pitch". The textboxes are locked until 15 seconds after the selections are made. (Display a countdown timer)

Players use these 15 seconds to brainstorm. After 15 seconds, the textboxes are unlocked. The players have up to 5 minutes to fill out the textboxes with their startup idea. (Display a countdown timer)

Players can then submit their ideas to a board where it is saved in localStorage.

Players can also clear the board to start fresh.

The player can then spin the wheels again to come up with a new idea.
Once the player is done with the game, they can download a summary of their startup ideas in a text file.

## feat: splitscreen multiplayer mode

In splitscreen multiplayer mode, two players can play against each other on the same device.
Each player has their own set of wheels and text boxes.
Players take turns spinning the wheels and coming up with startup ideas based on the selections.
The game keeps track of each player's ideas and displays them side by side for comparison.
at the end of each round, players can vote on which idea they think is better.
The player with the most votes at the end of the game wins.
players are able to choose how many rounds they want to play.
At the end of the rounds, each player has to produce a YC-style one-pager for the winning idea
An ai who acts as the yc investor to decide the winner based on creativity, feasibility, and market potential.
