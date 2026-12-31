export const categories = {
  "party-games": {
    name: "Party Games",
    short: "Party",
    desc: "Quick, fun games for 4+ players. Perfect for game nights and gatherings.",
    icon: "🎉"
  },
  "strategy": {
    name: "Strategy Games",
    short: "Strategy",
    desc: "Classic gateway games that blend depth with approachable rules.",
    icon: "♟️"
  },
  "family": {
    name: "Family Games",
    short: "Family",
    desc: "Games that work for kids and adults alike. Easy to learn, hard to put down.",
    icon: "👨‍👩‍👧‍👦"
  },
  "two-player": {
    name: "2-Player Games",
    short: "2-Player",
    desc: "Head-to-head games designed specifically for two. Great for couples.",
    icon: "⚔️"
  },
  "card-games": {
    name: "Card Games",
    short: "Card",
    desc: "Small box, big fun. Portable games that pack a punch.",
    icon: "🃏"
  },
  "cooperative": {
    name: "Cooperative Games",
    short: "Co-Op",
    desc: "Work together or lose together. Team up against the game itself.",
    icon: "🤝"
  },
  "solo": {
    name: "Solo Games",
    short: "Solo",
    desc: "Great games that play just as well alone. Perfect for quiet nights in.",
    icon: "🎲"
  }
};

export const games = [
  // === PARTY GAMES ===
  { slug: "codenames", name: "Codenames", category: "party-games", players: "4-8", playtime: 15, age: 14, rating: 7.7, complexity: 1.2, price: 24.97, asin: "B0FJMQB63N", images: ["/images/codenames.jpg", "/images/codenames-1.jpg", "/images/codenames-2.jpg", "/images/codenames-3.jpg"], tag: "best-seller",
    desc: "The word association party game that took the world by storm. Split into two teams, spymasters give one-word clues to guide their teammates to the right words, but watch out for the assassin.",
    why: "Easy to teach, plays up to 8, always different. Best party game for non-gamers." },
  { slug: "codenames-pictures", name: "Codenames: Pictures", category: "party-games", players: "4-8", playtime: 15, age: 10, rating: 7.1, complexity: 1.2, price: 24.99, asin: "B0FQJBWY98", images: [], tag: "best-seller",
    desc: "The same one-word clue game, but the cards are strange little images instead of words. Two teams race to describe pictures with a single clue and avoid the assassin square.",
    why: "The version for groups that have memorized the word list, or tables with younger readers. Images are harder to describe than words." },
  { slug: "wavelength", name: "Wavelength", category: "party-games", players: "2-12", playtime: 30, age: 14, rating: 7.8, complexity: 1.4, price: 32.00, asin: "B07T446163", images: ["/images/wavelength.jpg"], tag: "award-winner",
    desc: "A mind-reading party game where you try to guess where your teammate is pointing on a hidden spectrum. Hot to cold, easy to hard, the tension is real.",
    why: "Perfect for groups that love conversation and debate. Every round is different." },
  { slug: "herd-mentality", name: "Herd Mentality", category: "party-games", players: "4-20", playtime: 20, age: 10, rating: 7.4, complexity: 1.1, price: 24.99, asin: "B093HBBMPT", images: ["/images/herd-mentality.jpg"], tag: "budget",
    desc: "You get points for thinking like the majority. The twist? If your answer is unique, you get nothing. Don't be the pink cow.",
    why: "Hilarious with big groups. The only game where copying answers is the smart play." },
  { slug: "blank-slate", name: "Blank Slate", category: "party-games", players: "3-8", playtime: 25, age: 8, rating: 7.5, complexity: 1.1, price: 24.97, asin: "B07G2VHPRW", images: ["/images/blank-slate.jpg"], tag: "budget",
    desc: "A word association game where you pick a cue card and write a word that completes the phrase. Match with another player to score.",
    why: "Simple enough for kids, fun enough for adults. Great icebreaker." },
  { slug: "sushi-go", name: "Sushi Go!", category: "party-games", players: "2-5", playtime: 15, age: 8, rating: 7.1, complexity: 1.2, price: 11.99, asin: "B00J57VU44", images: ["/images/sushi-go.jpg", "/images/sushi-go-2.jpg", "/images/sushi-go-3.jpg", "/images/sushi-go-4.jpg"], tag: "budget",
    desc: "A fast-paced card drafting game where you're trying to grab the best combination of sushi dishes before they pass by. Think 7 Wonders, but simpler and cuter.",
    why: "Under $12, plays in 15 minutes, and adorable. Best value in board gaming." },

  { slug: "sushi-go-party", name: "Sushi Go Party!", category: "party-games", players: "2-8", playtime: 20, age: 8, rating: 7.4, complexity: 1.4, price: 21.99, asin: "B01CETNKE2", images: [], tag: "best-seller",
    desc: "The deluxe Sushi Go! with a menu you build before each game. Choose from 20+ card types, keep the same pick-and-pass draft, and play up to 8 people out of one big tin.",
    why: "The upgrade for game nights that run six or more. The menu changes between sessions, so it never plays the same way twice." },

  { slug: "just-one", name: "Just One (2025 Refresh)", category: "party-games", players: "3-7", playtime: 20, age: 8, rating: 7.8, complexity: 1.1, price: 24.99, asin: "B0FB6MQ3WB", images: ["/images/just-one.jpg"], tag: "award-winner",
    desc: "A cooperative word association game where everyone helps one player guess a secret word. The catch? If any two players write the same clue, both clues are discarded. Simple, brilliant, and tense.",
    why: "Won Spiel des Jahres 2019 for a reason. Cooperative so nobody gets singled out. Best with 5-7." },

  { slug: "decrypto", name: "Decrypto", category: "party-games", players: "3-8", playtime: 30, age: 12, rating: 8.0, complexity: 2.0, price: 24.99, asin: "B07BB4ND6J", images: ["/images/decrypto.jpg"], tag: "award-winner",
    desc: "A word deduction game where two teams encrypt secret words while trying to intercept the other team's clues. Each clue must stay subtle enough that your partner gets it, but loose enough that the enemy cannot crack your code.",
    why: "The deeper sibling of Codenames. More tension, no instant elimination, and the best pick for groups that want to actually think." },
  { slug: "telestrations", name: "Telestrations (6 Player 2nd Edition)", category: "party-games", players: "4-6", playtime: 30, age: 11, rating: 7.1, complexity: 1.0, price: 24.99, asin: "B0055DGXA8", images: ["/images/telestrations.jpg", "/images/telestrations-2.jpg", "/images/telestrations-3.jpg"], tag: "best-seller",
    desc: "A friendly drawing and guessing game, essentially telephone with doodles. Every player starts with a word, secretly draws it, passes the sketch, guesses what it is, then passes again. By the time the book comes around, the original word is a distant memory and everyone is laughing.",
    why: "The best big-group icebreaker. Nobody gets singled out, every player is busy every round, and terrible drawing skills make it funnier, not worse." },
  { slug: "king-of-tokyo", name: "King of Tokyo (New Edition)", category: "party-games", players: "2-6", playtime: 30, age: 8, rating: 7.6, complexity: 1.4, price: 43.47, asin: "B01F46RPS4", images: ["/images/king-of-tokyo.jpg"], tag: "best-seller",
    desc: "A Yahtzee-style dice game where giant monsters battle for control of Tokyo. Roll six dice three times, punch the monster in the city, heal outside it, and hoard energy to buy power cards. First to 20 victory points or last monster standing wins.",
    why: "The gateway dice game. Ten minute teach, huge laughs, and it never wears out its welcome at a full table." },
  { slug: "camel-up", name: "Camel Up (Second Edition)", category: "party-games", players: "2-8", playtime: 30, age: 8, rating: 7.3, complexity: 1.4, price: 41.98, asin: "B09KWZMXLX", images: [], tag: "award-winner",
    desc: "A betting and racing party game where camels stack on top of each other and nobody can predict the finish. Roll a die to move a camel, place a bet, or drop a tile, then watch the whole table react. Spiel des Jahres winner.",
    why: "The best game for a mixed group of five or more. Everyone stays involved every round, and the chaos is the point." },

  // === STRATEGY ===
  { slug: "catan", name: "Catan (6th Edition)", category: "strategy", players: "3-4", playtime: 75, age: 10, rating: 7.2, complexity: 2.0, price: 34.98, asin: "B0DYK1ZH2D", images: ["/images/catan.jpg", "/images/catan-2.png", "/images/catan-3.png", "/images/catan-4.png"], tag: "best-seller",
    desc: "The game that launched modern board gaming. Trade, build, and settle on the island of Catan. Dice rolls determine resources, but your strategy determines who wins.",
    why: "The perfect gateway game. If you want one game to start your collection, this is it." },
  { slug: "carcassonne", name: "Carcassonne", category: "strategy", players: "2-5", playtime: 35, age: 7, rating: 7.4, complexity: 1.9, price: 34.99, asin: "B00NX627HW", images: ["/images/carcassonne.jpg"], tag: "best-seller",
    desc: "Draw a tile, place it, claim it with a meeple. The classic tile-laying game where one quiet decision per turn builds a shared medieval world of cities, roads, and fields.",
    why: "The purest gateway game. Ten seconds to learn, a lifetime to master, and it never overstays its welcome." },
  { slug: "carcassonne-hunters-and-gatherers", name: "Carcassonne: Hunters and Gatherers", category: "strategy", players: "2-5", playtime: 40, age: 8, rating: 7.1, complexity: 1.9, price: 32.00, asin: "B00008URUP", images: [], tag: "premium",
    desc: "A stand-alone Stone Age take on Carcassonne. Hunters lie in the meadows, gatherers stand in the forests, fishers work the rivers, and huts score off the fish in a river system. Each player gets 5 tribe members and 2 huts, and its 79 tiles do not mix with the base game.",
    why: "The best alternative for a table that has played the original 50 times. Different terrain, same elegant one-tile-per-turn rhythm." },
  { slug: "ticket-to-ride", name: "Ticket to Ride (2025 Refresh)", category: "strategy", players: "2-5", playtime: 45, age: 8, rating: 7.5, complexity: 1.9, price: 39.99, asin: "B0F8PKN4B7", images: ["/images/ticket-to-ride.jpg"], tag: "best-seller",
    desc: "Build train routes across America. Connect cities, complete destination tickets, and block your opponents. Simple to learn, impossible to master.",
    why: "The most successful modern board game for a reason. Routes, risk, and rail-building fun. Refreshed in 2025 with new art, bigger cards, and 33 destination tickets." },

  { slug: "ticket-to-ride-europe", name: "Ticket to Ride: Europe (2026 Refresh)", category: "strategy", players: "2-5", playtime: 50, age: 8, rating: 7.5, complexity: 2.0, price: 39.99, asin: "B0GKBFFRBW", images: [], tag: "best-seller",
    desc: "The European map adds tunnels, ferries, and train stations on top of the classic route-building. Slightly deeper than the base game, just as easy to teach.",
    why: "The upgrade for groups that already know the base game. Tunnels and stations add real decisions without much extra reading." },

  { slug: "ticket-to-ride-first-journey", name: "Ticket to Ride: First Journey", category: "family", players: "2-4", playtime: 30, age: 6, rating: 7.0, complexity: 1.1, price: 31.99, asin: "B0HF9MRQTG", images: [], tag: "budget",
    desc: "A kid-friendly version of Ticket to Ride with a shorter map and simpler tickets. Connect cities across North America without the long reading.",
    why: "The best way to pull a 6-year-old into the hobby. Same core idea as the grown-up game, half the rules." },
  { slug: "azul", name: "Azul", category: "strategy", players: "2-4", playtime: 40, age: 8, rating: 7.9, complexity: 1.8, price: 31.99, asin: "B0719HFT6H", images: ["/images/azul.jpg", "/images/azul-2.png", "/images/azul-3.png", "/images/azul-4.png"], tag: "award-winner",
    desc: "A stunning tile-laying game inspired by Portuguese azulejo tiles. Draft beautiful ceramic tiles and place them on your board. Gorgeous components, sharp strategy.",
    why: "Looks amazing on the table, plays fast, and the 'take that' moments are brutal." },
  { slug: "azul-summer-pavilion", name: "Azul: Summer Pavilion", category: "strategy", players: "2-4", playtime: 45, age: 8, rating: 7.5, complexity: 2.0, price: 39.99, asin: "B07XPSBCPD", images: [], tag: "premium",
    desc: "The third Azul, and the most forgiving one. Same pick and place bones as the original, but the board is looser, the wild tiles let you finish more rows, and a bad round is a scratch instead of a knockout.",
    why: "The best Azul for two players. It keeps the tension and drops the knockout blows, so a bad round is a scratch instead of a lost game." },

  { slug: "cascadia", name: "Cascadia", category: "strategy", players: "1-4", playtime: 35, age: 10, rating: 8.0, complexity: 1.9, price: 39.99, asin: "B08ZLBJ45S", images: ["/images/cascadia.jpg"], tag: "award-winner",
    desc: "A captivating tile-laying game about building ecosystems. Place habitat tiles and wildlife tokens to create the most harmonious Pacific Northwest environment.",
    why: "The definition of 'easy to learn, hard to master.' Also plays solo." },
  { slug: "calico", name: "Calico", category: "strategy", players: "1-4", playtime: 35, age: 10, rating: 7.5, complexity: 2.1, price: 42.45, asin: "B08B53WGWX", images: ["/images/calico.jpg"], tag: "award-winner",
    desc: "A quilt and cats tile puzzle from the makers of Cascadia. Draft patch tiles, build color groups to earn buttons, and attract cats by matching patterns on a board that fills to the last space.",
    why: "Tighter and more punishing than Cascadia. Best for players who enjoy a puzzle that punishes one bad placement." },
  { slug: "wingspan", name: "Wingspan", category: "strategy", players: "1-5", playtime: 55, age: 10, rating: 8.1, complexity: 2.5, price: 55.00, asin: "B07YQ641NQ", images: ["/images/wingspan.jpg", "/images/wingspan-1.jpg", "/images/wingspan-2.jpg", "/images/wingspan-3.jpg"], tag: "premium",
    desc: "An engine-building game where you attract birds to your preserve. Each bird has unique abilities and habitat requirements. Stunning artwork, relaxing vibe.",
    why: "The most beautiful game on this list. Deep enough for veterans, inviting for newcomers." },
  { slug: "wyrmspan", name: "Wyrmspan", category: "strategy", players: "1-5", playtime: 90, age: 14, rating: 8.0, complexity: 2.9, price: 59.99, asin: "B0CJXNW71N", images: [], tag: "premium",
    desc: "The dragon version of Wingspan from Stonemaier Games. Excavate a cave system, walk an adventurer meeple down it to wake the dragons roosting there, and hatch young dragons that grow into stronger ones. 183 dragon cards, deeper combos, longer turns.",
    why: "The next step up for a table that loves Wingspan and wants more crunch. Designed by Connie Vogelmann, developed by Elizabeth Hargrave." },
  { slug: "7-wonders", name: "7 Wonders (New Edition)", category: "strategy", players: "3-7", playtime: 30, age: 10, rating: 7.7, complexity: 2.3, price: 47.99, asin: "B08F65MX4L", images: ["/images/7-wonders.jpg"], tag: "best-seller",
    desc: "The legendary card-drafting game. 3 to 7 players build their ancient civilization from a passing hand of cards, each round picking one to keep and sending the rest around the table. Three ages of build, trade, and quiet denial. Won the 2011 Kennerspiel des Jahres.",
    why: "The game that made drafting mainstream. 30 minutes, everyone plays at once, nobody waits. The step up from casual to real strategy." },

  { slug: "dominion", name: "Dominion (Second Edition)", category: "strategy", players: "2-4", playtime: 30, age: 13, rating: 7.7, complexity: 2.2, price: 44.99, asin: "B00KLQPU3O", images: ["/images/dominion.jpg"], tag: "award-winner",
    desc: "The game that invented deck-building. Every player starts with the same ten cards and buys more from the kingdom row, thinning and upgrading their deck each turn. First to the most victory points when the piles run dry wins. An entire genre grew from this one box.",
    why: "The purest deck-builder ever made. Two minutes to teach, a lifetime to fail at, and it hits perfectly at three players." },

  { slug: "everdell", name: "Everdell (3rd Edition)", category: "strategy", players: "1-4", playtime: 80, age: 13, rating: 8.0, complexity: 2.8, price: 69.99, asin: "B09ZWQTTNR", images: ["/images/everdell.jpg"], tag: "premium",
    desc: "A breathtaking worker placement game set in a woodland valley. Through the four seasons of a single year, place your critter workers to gather resources, build a city of creatures and constructions, and prepare for the hard winter before the moon rises.",
    why: "The prettiest heavy-ish game on the shelf. You are done learning it fast, then the combos pull you back every single game. Best at exactly 4." },

  { slug: "sagrada", name: "Sagrada", category: "strategy", players: "1-4", playtime: 40, age: 10, rating: 7.5, complexity: 1.9, price: 43.49, asin: "B0GL8SJRFC", images: [], tag: "award-winner",
    desc: "A dice-drafting puzzle where you build a stained glass window out of colored dice. Every space on your board restricts what fits, and public plus secret objectives decide the most beautiful window.",
    why: "The dice take on Azul. Sharp, quiet, and gorgeous on the table. My pick for the nights Azul starts to feel solved." },

  // === FAMILY ===
  { slug: "splendor", name: "Splendor", category: "family", players: "2-4", playtime: 30, age: 10, rating: 7.5, complexity: 1.9, price: 31.99, asin: "B00IZEUFIA", images: ["/images/splendor.jpg", "/images/splendor-2.png", "/images/splendor-3.png"], tag: "best-seller",
    desc: "Collect gem tokens, buy development cards, and attract nobles to your court. Simple mechanics with satisfying strategic depth.",
    why: "30 minutes, easy rules, but every game feels different. Family favorite." },
  { slug: "kingdomino", name: "Kingdomino", category: "family", players: "2-4", playtime: 20, age: 8, rating: 7.4, complexity: 1.2, price: 19.95, asin: "B01N3A4070", images: ["/images/kingdomino.jpg"], tag: "budget",
    desc: "Draft domino tiles to build your kingdom. Each tile has two terrain types, match them strategically to score big. Quick, clever, and addictive.",
    why: "Gold standard for family games. Cheap, fast, fun for all ages." },
  { slug: "knitting-circle", name: "Knitting Circle", category: "family", players: "1-4", playtime: 35, age: 10, rating: 7.4, complexity: 1.8, price: 31.00, asin: "B0F8LNR6K8", images: ["/images/knitting-circle.jpg"], tag: "budget",
    desc: "A standalone follow-up to Calico. Players are knitters laying yarn tiles into patterns, chasing the coziest project on the table. Same cozy spatial puzzle, easier scoring, cheaper box.",
    why: "The gentlest way into the Calico family of tile puzzles, and the cheapest." },
  { slug: "sequence", name: "Sequence", category: "family", players: "2-12", playtime: 30, age: 7, rating: 7.0, complexity: 1.3, price: 14.97, asin: "B00000IVAK", images: ["/images/sequence.jpg"], tag: "budget",
    desc: "A classic strategy game combining cards and board. Play a card, place a chip. Get five in a row and you win. Simple tension that keeps everyone engaged.",
    why: "Plays up to 12. Grandma-friendly. Proven for 40+ years." },
  { slug: "castle-combo", name: "Castle Combo", category: "family", players: "2-5", playtime: 25, age: 8, rating: 7.6, complexity: 1.5, price: 25.99, asin: "B0DHWGS11S", images: ["/images/castle-combo.jpg"], tag: "budget",
    desc: "A charming tableau-building game where you construct medieval castles. Draft cards, build combos, and watch your kingdom grow. Quick to learn, satisfying to play.",
    why: "2026's breakout family hit. Try it on Board Game Arena first." },
  { slug: "quake", name: "Quacks Board Game", category: "family", players: "2-4", playtime: 45, age: 10, rating: 7.8, complexity: 2.0, price: 39.40, asin: "B0F4SRMRG9", images: ["/images/quacks.jpg"], tag: "award-winner",
    desc: "A push-your-luck bag-building game. Draw ingredients from your bag to brew potions. Draw too many white cherries and your potion explodes. Tense, hilarious, and addictive.",
    why: "Every pull is a gamble. The 'push your luck' mechanic keeps everyone engaged." },
  { slug: "dixit", name: "Dixit", category: "family", players: "3-6", playtime: 30, age: 8, rating: 7.4, complexity: 1.2, price: 29.99, asin: "B005PX1L2I", images: ["/images/dixit.jpg"], tag: "award-winner",
    desc: "A storytelling game of imagination. One player gives a cryptic clue about a dreamlike card, others play cards that match the clue, and everyone guesses which card belongs to the storyteller. Beautiful art, infinite creativity.",
    why: "Spiel des Jahres winner. Works with creative kids and adults alike. Every game is different." },
  { slug: "wingspan-pocket", name: "Wingspan Pocket", category: "family", players: "1-5", playtime: 30, age: 8, rating: 7.9, complexity: 2.0, price: 20.00, asin: "B0H7YNXCYG", images: [], tag: "budget",
    desc: "Wingspan shrunk into a small box. You activate a single row of cards per turn, and the bird powers are printed as icons instead of sentences. Stand-alone game, and its cards do not mix with the base box.",
    why: "The version that lives in a bag. Same bird-collecting feeling in 30 minutes, for about $20." },

  // === 2-PLAYER ===
  { slug: "patchwork", name: "Patchwork", category: "two-player", players: "2", playtime: 25, age: 8, rating: 7.7, complexity: 1.5, price: 29.85, asin: "B0FPXTLZ21", images: ["/images/patchwork.jpg", "/images/patchwork-2.jpg"], tag: "best-seller",
    desc: "A two-player tetris-like game where you piece together a quilt. Buy patches with buttons, place them strategically, and cover your board efficiently.",
    why: "Best 2-player game ever made. Period. Perfect date night game." },
  { slug: "7-wonders-duel", name: "7 Wonders Duel", category: "two-player", players: "2", playtime: 30, age: 10, rating: 8.2, complexity: 2.2, price: 29.59, asin: "B014DMSTXK", images: ["/images/7-wonders-duel.jpg", "/images/7-wonders-duel-2.png", "/images/7-wonders-duel-3.png"], tag: "best-seller",
    desc: "The two-player version of the classic 7 Wonders. Draft cards in a pyramid formation, build structures, and compete for military and scientific supremacy.",
    why: "Better than the original 7 Wonders. Tense, strategic, and deeply satisfying." },
  { slug: "fox-in-the-forest", name: "Fox in the Forest", category: "two-player", players: "2", playtime: 20, age: 10, rating: 7.3, complexity: 1.9, price: 15.99, asin: "B06XP7ZDH1", images: ["/images/fox-forest.jpg"], tag: "budget",
    desc: "A trick-taking card game designed specifically for two players. Special powers on every card, and winning too many tricks is just as dangerous as winning too few.",
    why: "Under $15, plays in 20 minutes, and the 'avoid winning' mechanic is brilliant." },
  { slug: "jaipur", name: "Jaipur", category: "two-player", players: "2", playtime: 30, age: 12, rating: 7.5, complexity: 1.5, price: 26.58, asin: "B07SRMXRZB", images: ["/images/jaipur.jpg"], tag: "budget",
    desc: "A fast-paced trading game set in the bustling city of Jaipur. Buy and sell goods, earn bonuses for sets, and outsmart your opponent in the marketplace.",
    why: "The quintessential 2-player card game. Quick rounds, big decisions." },
  { slug: "lost-cities", name: "Lost Cities", category: "two-player", players: "2", playtime: 30, age: 10, rating: 7.3, complexity: 1.5, price: 20.38, asin: "B07KLWPHFF", images: ["/images/lost-cities.jpg"], tag: "budget",
    desc: "A risk-management card game about exploration. Invest in expeditions, manage your hand, and decide when to cut your losses. Push your luck across five ancient cities.",
    why: "Reiner Knizia's masterpiece. Elegant, tense, and endlessly replayable." },
  { slug: "hanamikoji", name: "Hanamikoji", category: "two-player", players: "2", playtime: 20, age: 10, rating: 7.5, complexity: 1.7, price: 24.99, asin: "B08FN3V5CD", images: [], tag: "award-winner",
    desc: "A beautifully crafted card game set in a geisha house. Win the favor of geishas by playing sets of cards. Four action slots but only four moves per round. Every decision is agonizing.",
    why: "The most elegant 2-player card game ever made. 7 actions per game, infinite depth." },
  { slug: "splendor-duel", name: "Splendor Duel", category: "two-player", players: "2", playtime: 30, age: 10, rating: 7.7, complexity: 2.0, price: 32.99, asin: "B0BF57RNPC", images: [], tag: "best-seller",
    desc: "The two-player rebuild of Splendor, remade from the ground up by Marc Andre and Bruno Cathala. Same gems and engine-building core, tighter board, and three separate ways to win instead of one.",
    why: "Fixes the thing the base game does worst: two-player Splendor has no tension. This one has plenty." },
  { slug: "hive-pocket", name: "Hive Pocket", category: "two-player", players: "2", playtime: 20, age: 9, rating: 7.5, complexity: 1.9, price: 33.11, asin: "B0079L0EKY", images: ["/images/hive-pocket.jpg"], tag: "budget",
    desc: "A boardless abstract game made of chunky insect tiles. Ants circle the hive, beetles climb, spiders jump three spaces, and the first queen surrounded loses. Waterproof tiles, no board, fits in a jacket pocket.",
    why: "The best travel game I own. No board, no cards, and the tiles survive a beach bag." },
  { slug: "onitama", name: "Onitama", category: "two-player", players: "2", playtime: 15, age: 8, rating: 7.4, complexity: 1.7, price: 29.99, asin: "B01C05HZB4", images: ["/images/onitama.jpg"], tag: "hidden-gem",
    desc: "A chess-like duel decided by five movement cards. Each player holds two, one sits face up across the board, and the card you use goes to your opponent. Capture the other master or walk yours to the far temple arch.",
    why: "A chess feel in 15 minutes with zero dice. The cheapest pure-skill game that still feels alive." },
  { slug: "quoridor", name: "Quoridor", category: "two-player", players: "2-4", playtime: 15, age: 8, rating: 6.9, complexity: 2.0, price: 37.99, asin: "B00001NTXN", images: ["/images/quoridor.jpg"], tag: "classic",
    desc: "A 9x9 board, one pawn each, and ten wooden fences apiece. Move one square or drop a fence that costs your opponent three turns. The catch: you may never fully block a path.",
    why: "Two rules and a lifetime of arguments. The fence you place decides more than the moves you make." },
  { slug: "santorini", name: "Santorini", category: "two-player", players: "2-4", playtime: 20, age: 8, rating: 7.3, complexity: 1.7, price: 49.99, asin: "B0DWTZ1313", images: ["/images/santorini.jpg"], tag: "award-winner",
    desc: "A 3D tower race on a Greek island. Each player has two workers: move one, then build a block or a dome. Get a worker up to the third level to win, and pick one of 32 god powers to break a rule in your favor.",
    why: "The abstract that non-gamers ask to play again. Looks like a centerpiece and teaches in three minutes." },
  { slug: "codenames-duet", name: "Codenames: Duet", category: "two-player", players: "2", playtime: 30, age: 11, rating: 7.4, complexity: 1.4, price: 21.24, asin: "B0FJMNPGXM", images: ["/images/codenames-duet.jpg"], tag: "budget",
    desc: "The two-player cooperative version of Codenames. You and your partner see opposite sides of the same key card and take turns giving one-word clues. Cover all 15 agents before the 9 timer tokens run out, and do not touch the assassin.",
    why: "The best way to play Codenames with two. Tight, quiet, and it makes you read your partner's mind." },

  // === CARD GAMES ===
  { slug: "love-letter", name: "Love Letter", category: "card-games", players: "2-4", playtime: 20, age: 10, rating: 7.4, complexity: 1.2, price: 15.99, asin: "B0F2J8DVHH", images: ["/images/love-letter.jpg"], tag: "budget",
    desc: "A deduction game of risk and luck with only 16 cards. Deliver a love letter to the princess while eliminating rival suitors. Tiny box, huge fun.",
    why: "16 cards. $16. 20 minutes. The best game-per-dollar ratio in board gaming." },
  { slug: "the-crew", name: "The Crew: The Quest for Planet Nine", category: "card-games", players: "2-5", playtime: 20, age: 10, rating: 7.8, complexity: 2.0, price: 14.95, asin: "B084GP7X3P", images: ["/images/the-crew.jpg", "/images/the-crew-2.jpg", "/images/the-crew-3.jpg", "/images/the-crew-4.jpg"], tag: "award-winner",
    desc: "A cooperative trick-taking game set in space. Each mission has unique objectives, you must communicate without talking and win the right tricks together.",
    why: "The game that redefined trick-taking. Co-op, campaign-based, and incredibly clever." },
  { slug: "uno", name: "Uno", category: "card-games", players: "2-10", playtime: 15, age: 7, rating: 6.0, complexity: 1.0, price: 11.82, asin: "B07P6MZPK3", images: ["/images/uno.jpg"], tag: "budget",
    desc: "The classic family card game that needs no introduction. Match colors and numbers, use action cards to mess with opponents, and never forget to yell 'UNO!'",
    why: "Under $12, everyone knows the rules, and it never gets old." },
  { slug: "skull-king", name: "Skull King", category: "card-games", players: "2-8", playtime: 45, age: 10, rating: 7.4, complexity: 1.7, price: 19.99, asin: "B00CK1EJG8", images: ["/images/skull-king.jpg"], tag: "budget",
    desc: "A trick-taking game with pirates, mermaids, and the terrifying Skull King himself. Bid how many tricks you'll win, then try to hit your target exactly.",
    why: "The best bidding trick-taking game since Spades. Perfect for 4-6 players." },
  { slug: "star-realms", name: "Star Realms", category: "card-games", players: "2", playtime: 20, age: 12, rating: 7.5, complexity: 2.0, price: 17.95, asin: "B00HRGMPIU", images: ["/images/star-realms.jpg"], tag: "budget",
    desc: "A fast-paced deck-building card game. Buy ships and bases, then attack your opponent directly. Combos chain into devastating turns. Plays in 20 minutes.",
    why: "Best deck-building game for the price. Portable, fast, and deep." },
  { slug: "coup", name: "Coup", category: "card-games", players: "2-6", playtime: 15, age: 10, rating: 7.1, complexity: 1.5, price: 16.99, asin: "B00GDI4HX4", images: ["/images/coup.jpg"], tag: "award-winner",
    desc: "A social deduction game of bluffing and bribery. You hold two influence cards with unique powers. Bluff, bribe, and call out other players before they take you down. A 15 minute game of pure tension.",
    why: "The ultimate bluffing game. Pocket-sized, fast, and every round ends in betrayal." },
  { slug: "sea-salt-and-paper", name: "Sea Salt & Paper", category: "card-games", players: "2-4", playtime: 30, age: 8, rating: 7.6, complexity: 1.5, price: 17.95, asin: "B0CFMY3SW2", images: [], tag: "budget",
    desc: "A small deck of origami-style ocean cards. Collect pairs, trigger card effects, and call Stop once your hand is worth 7 points.",
    why: "Best small card game for two to four. Fits in a coat pocket, plays in half an hour, and the Stop call is pure nerve." },

  // === COOPERATIVE ===
  { slug: "5-minute-dungeon", name: "5-Minute Dungeon", category: "cooperative", players: "2-5", playtime: 25, age: 8, rating: 7.0, complexity: 1.3, price: 29.74, asin: "B09HV7H5D2", images: [], tag: "budget",
    desc: "A real-time cooperative card game where the whole dungeon runs on a five minute timer. Everyone plays a hero with a small deck, slapping down matching symbols to beat monsters while a free timer app calls out events. Run out of time and the table loses together.",
    why: "No turn order, so nobody waits. The fastest way to show a new group what a co-op game feels like." },
  { slug: "sky-team", name: "Sky Team", category: "cooperative", players: "2", playtime: 20, age: 12, rating: 7.9, complexity: 2.0, price: 32.99, asin: "B0CHD8RCSJ", images: [], tag: "award-winner",
    desc: "A two-player cooperative dice game about landing an airliner. Pilot and co-pilot each roll four dice behind a screen, then place them in silence on a cockpit panel: axis, engines, flaps, gear, radio and brakes. Seven rounds, twenty airports.",
    why: "Spiel des Jahres 2024 and the first strictly two-player winner. Tense, quick, and it teaches you to read a partner instead of talking over them." },
  { slug: "pandemic", name: "Pandemic", category: "cooperative", players: "2-4", playtime: 45, age: 8, rating: 7.6, complexity: 2.5, price: 39.99, asin: "B00A2HD40E", images: ["/images/pandemic.jpg"], tag: "best-seller",
    desc: "Work together to stop global outbreaks. Each player has a unique role: medic, scientist, dispatcher. You must cure four diseases before time runs out.",
    why: "The gateway co-op game. Tension, teamwork, and that 'one more game' feeling." },
  { slug: "pandemic-hot-zone-north-america", name: "Pandemic: Hot Zone - North America", category: "cooperative", players: "2-4", playtime: 30, age: 8, rating: 7.0, complexity: 2.0, price: 17.89, asin: "B084ZZDSZY", images: [], tag: "budget",
    desc: "A faster, cheaper Pandemic. The same disease-fighting teamwork on a smaller map: cure three diseases before too many outbreaks hit North America. Standalone game, not an expansion.",
    why: "The cheapest way to try Pandemic. 30 minutes, 2 to 4 players, and it teaches the same core loop." },
  { slug: "forbidden-island", name: "Forbidden Island", category: "cooperative", players: "2-4", playtime: 30, age: 10, rating: 7.1, complexity: 1.7, price: 20.99, asin: "B003D7F4YY", images: ["/images/forbidden-island.jpg", "/images/forbidden-island-2.jpg", "/images/forbidden-island-3.jpg", "/images/forbidden-island-4.jpg"], tag: "budget",
    desc: "A cooperative race against time. Collect ancient treasures from a sinking island before it disappears. The island sinks more every turn, tension builds fast.",
    why: "Pandemic's little brother. Cheaper, faster, but just as tense." },
  { slug: "horrified", name: "Horrified", category: "cooperative", players: "1-5", playtime: 60, age: 10, rating: 7.6, complexity: 2.3, price: 39.99, asin: "B07QQHTD4Q", images: ["/images/horrified.jpg"], tag: "award-winner",
    desc: "A cooperative monster-fighting game where you team up against classic movie monsters. Dracula, Frankenstein, the Mummy, each has unique mechanics.",
    why: "The best entry-level co-op. Theme is perfect, difficulty scales well." },
  { slug: "mysterium", name: "Mysterium", category: "cooperative", players: "2-7", playtime: 45, age: 10, rating: 7.5, complexity: 1.8, price: 42.47, asin: "B0F4YNPYQM", images: ["/images/mysterium.jpg"], tag: "award-winner",
    desc: "One player is a ghost communicating through surreal dream cards. The others are psychics trying to solve a murder. Beautiful art, unique mechanics, no two games are alike.",
    why: "The cooperative Clue. Gorgeous components, great for creative groups." },
  { slug: "castle-panic", name: "Castle Panic", category: "cooperative", players: "1-6", playtime: 45, age: 7, rating: 7.0, complexity: 1.8, price: 34.95, asin: "B0B3LGW2KH", images: ["/images/castle-panic.jpg"], tag: "budget",
    desc: "Defend your castle against waves of monsters. Play cards to hit, arrow, and bash approaching threats before they destroy your walls. Made for kids and adults to play together.",
    why: "Great with kids. Co-op so no one gets eliminated. Real tension." },
  { slug: "the-grizzled", name: "The Grizzled", category: "cooperative", players: "2-5", playtime: 30, age: 14, rating: 7.2, complexity: 2.0, price: 24.98, asin: "B013PZYV3S", images: ["/images/grizzled.jpg"], tag: "budget",
    desc: "A cooperative card game set in World War I. You are soldiers in the trenches. Every round brings new threats and trauma cards. Communication is limited. Survive until the armistice together.",
    why: "The most thematically rich co-op card game. Hard, emotional, and unique." },

  // === SOLO ===
  { slug: "wingspan-solo", name: "Wingspan (Solo Mode)", category: "solo", players: "1", playtime: 45, age: 10, rating: 8.1, complexity: 2.5, price: 55.00, asin: "B07YQ641NQ", images: ["/images/wingspan.jpg"], tag: "premium",
    desc: "Play the full Wingspan experience solo against an automa opponent. The bird engine-building is just as satisfying alone, and the automa is surprisingly smart.",
    why: "Best solo mode in modern gaming. Relaxing, strategic, and beautiful." },
  { slug: "sprawlopolis", name: "Sprawlopolis", category: "solo", players: "1-2", playtime: 20, age: 8, rating: 7.4, complexity: 2.0, price: 12.99, asin: "B0DP3H8S4N", images: ["/images/sprawlopolis.jpg"], tag: "budget",
    desc: "A tiny wallet game with huge depth. Build a city by placing cards, each with scoring conditions. 18 cards, infinite combinations. The ultimate travel solo game.",
    why: "Fits in your pocket. 20 minute plays. Infinite replayability. $13." },
  { slug: "friday", name: "Friday", category: "solo", players: "1", playtime: 25, age: 14, rating: 7.2, complexity: 2.2, price: 19.95, asin: "B006NCVC6A", images: ["/images/friday.png"], tag: "budget",
    desc: "A solitaire deck-building game set on a desert island. You are Friday, helping Robinson survive by fighting hazards with a deck of cards you constantly trim and upgrade. Brutal, clever, and endlessly replayable.",
    why: "The $20 deck builder that taught me how to lose well. Rules in ten minutes, punishing in a good way." },
  { slug: "final-girl", name: "Final Girl", category: "solo", players: "1", playtime: 45, age: 14, rating: 8.1, complexity: 2.6, price: 24.75, asin: "B09N8R6296", images: ["/images/final-girl.jpg"], tag: "award-winner",
    desc: "A solo horror movie game. Play as the final girl trying to survive a slasher killer. Each scenario feels like a different movie. High tension, big decisions, brutal outcomes.",
    why: "The gold standard for solo gaming. Every game tells a story." },
  { slug: "under-falling-skies", name: "Under Falling Skies", category: "solo", players: "1", playtime: 30, age: 10, rating: 8.1, complexity: 2.3, price: 29.99, asin: "B08HGS1QYT", images: ["/images/under-falling-skies.jpg", "/images/under-falling-skies-2.png", "/images/under-falling-skies-3.png", "/images/under-falling-skies-4.png"], tag: "award-winner",
    desc: "A dice placement game where you defend Earth from alien invasion. Each dice pip becomes a ship or research action. Campaign mode adds persistent upgrades and story.",
    why: "Best pure solo game. Dice placement meets tower defense. Campaign is brilliant." },
  { slug: "spirit-island", name: "Spirit Island", category: "solo", players: "1-4", playtime: 90, age: 13, rating: 8.5, complexity: 4.0, price: 57.33, asin: "B01MUHP51S", images: ["/images/spirit-island.jpg", "/images/spirit-island-2.jpg", "/images/spirit-island-3.jpg", "/images/spirit-island-4.jpg"], tag: "premium",
    desc: "The ultimate solo puzzle. Play as a nature spirit defending your island from colonizers. Unique powers, deep strategy, and every game is a brain-burning challenge.",
    why: "The most respected solo game on BGG (8.5 rating). Not for beginners, but unmatched depth." },

  // === DECK-BUILDING (added 2026-12-24) ===
  { slug: "the-quest-for-el-dorado", name: "The Quest for El Dorado", category: "family", players: "2-4", playtime: 45, age: 10, rating: 7.6, complexity: 1.9, price: 39.99, asin: "B0BPML8599", images: ["/images/the-quest-for-el-dorado.jpg"], tag: "best-seller",
    desc: "A race through jungle, river and desert where your deck is your movement. Play cards with matching terrain symbols to push your explorer toward El Dorado, and delete weak cards at base camps. Reiner Knizia's family-weight deck builder.",
    why: "The easiest deck builder to teach a whole family. The board does the explaining, and the race gives every turn a point." },
  { slug: "hero-realms", name: "Hero Realms", category: "card-games", players: "2-4", playtime: 25, age: 12, rating: 7.5, complexity: 1.9, price: 23.25, asin: "B01JEN17W8", images: ["/images/hero-realms.jpg"], tag: "budget",
    desc: "The fantasy follow-up to Star Realms. Start with 50 health and a 10-card deck, buy champions and spells from a 5-card market, and attack until one player is left standing. 144 cards, 20 to 30 minutes.",
    why: "Same one-sentence turn as Star Realms, but built for 2 to 4 players and it costs under $25." },
  { slug: "clank-catacombs", name: "Clank! Catacombs", category: "strategy", players: "2-4", playtime: 90, age: 13, rating: 8.2, complexity: 2.5, price: 60.0, asin: "B0B4V3LST6", images: ["/images/clank-catacombs.jpg"], tag: "premium",
    desc: "A standalone Clank! adventure with a dungeon you build as you explore. Deck-build your way through tile-laying catacombs, grab treasure, and escape before the dragon's Clank bag kills you. 183 cards, 45 to 90 minutes.",
    why: "The most thematic deck builder here, and the one that turns the mechanic into a chase. Best as a third game, not a first." }
];

// --- Image safety (added Oct 5): only keep image paths whose file actually exists.
// Prevents broken <img> on live pages when an image was never generated.
import fs from "node:fs";
import path from "node:path";

const PUBLIC_ROOT = path.join(process.cwd(), "public");

function fileExists(p) {
  if (typeof p !== "string" || !p.startsWith("/")) return false;
  try {
    return fs.existsSync(path.join(PUBLIC_ROOT, p));
  } catch {
    return false;
  }
}

for (const g of games) {
  if (Array.isArray(g.images)) {
    g.images = g.images.filter(fileExists);
  }
  if (g.image && !fileExists(g.image)) {
    g.image = "";
  }
}

/** First usable image for a game, or "" when none exists. */
export const imgOf = (g) => {
  if (!g) return "";
  if (Array.isArray(g.images) && g.images.length) return g.images[0];
  return g.image || "";
};