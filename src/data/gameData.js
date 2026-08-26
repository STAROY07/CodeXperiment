// Complete CodeXperiment Game Data: Worlds, Levels, Mini-Games, Quizzes, Badges, and CEP Data

export const WORLDS = [
  {
    id: 'world-1',
    number: 1,
    title: 'HTML Lab',
    tagline: 'Structure the Digital Universe',
    color: '#FF6B35', // Vibrant Orange
    glowColor: 'rgba(255, 107, 53, 0.4)',
    bgGradient: 'from-orange-500/20 to-amber-500/5',
    icon: 'Atom',
    mascotMessage: 'Welcome to the HTML Lab! HTML is like the skeleton of a webpage. Let’s snap the bones together!',
    levels: [
      {
        id: 'w1-l1',
        number: 1,
        title: 'Meet the HTML Tags',
        subtitle: 'Tag Match Challenge',
        type: 'tag-match',
        xpReward: 100,
        coinReward: 40,
        mascotTip: 'HTML tags are like containers! Match the tag to what it actually creates on screen.',
        hints: [
          'Tags usually look like <tagname> with angle brackets.',
          'Think of <h1> as Heading 1 (huge text) and <p> as Paragraph (story text).',
          '<button> makes something clickable, and <img> shows a picture!'
        ]
      },
      {
        id: 'w1-l2',
        number: 2,
        title: 'Build Your Scientist Card',
        subtitle: 'Character Profile Creator',
        type: 'character-builder',
        xpReward: 120,
        coinReward: 50,
        mascotTip: 'Let’s construct your scientific identity badge using real HTML building blocks!',
        hints: [
          'Every webpage character needs a heading tag <h1> for their name.',
          'Add a <p> tag to write your scientist superpower.',
          'Use a <button> tag to create a power-activation trigger!'
        ]
      },
      {
        id: 'w1-l3',
        number: 3,
        title: 'The Missing Tag Hunt',
        subtitle: 'HTML Detective',
        type: 'tag-hunt',
        xpReward: 140,
        coinReward: 60,
        mascotTip: 'Uh oh! Some tags vanished in the reactor! Find the missing tag to repair the screen.',
        hints: [
          'Look at what is invisible in the preview right now.',
          'If the image is missing, you need an <img> tag.',
          'Remember opening tags have closing tags like <h1>...</h1> or <p>...</p>!'
        ]
      },
      {
        id: 'w1-l4',
        number: 4,
        title: 'HTML Boss: Space Station Portal',
        subtitle: 'Recreate the Launchpad',
        type: 'boss-html',
        xpReward: 200,
        coinReward: 100,
        badgeUnlocked: 'badge-html-hero',
        mascotTip: 'Final Boss of HTML Lab! Put all your tags together to build a complete Space Station page!',
        hints: [
          'Start with an <h1> heading for the Space Station title.',
          'Add a <p> description about the mission.',
          'Include an <img> for the spaceship and a <button>Launch Rocket</button>!'
        ]
      }
    ]
  },
  {
    id: 'world-2',
    number: 2,
    title: 'CSS Studio',
    tagline: 'Paint & Style the Metaverse',
    color: '#00D2FF', // Electric Blue / Cyan
    glowColor: 'rgba(0, 210, 255, 0.4)',
    bgGradient: 'from-cyan-500/20 to-blue-500/5',
    icon: 'Palette',
    mascotMessage: 'HTML built the laboratory, but CSS makes it glow, shimmer, and explode with color! Let’s style it up!',
    levels: [
      {
        id: 'w2-l1',
        number: 1,
        title: 'The Neon Color Lab',
        subtitle: 'Potion Color Mixing',
        type: 'color-lab',
        xpReward: 120,
        coinReward: 50,
        mascotTip: 'Use CSS color and background-color properties to illuminate our chemical test beakers!',
        hints: [
          'CSS uses `color` to change text color.',
          'Use `background-color` to fill the entire beaker liquid with color!',
          'Try values like `cyan`, `#ff0055`, or `rgb(0, 255, 128)`.'
        ]
      },
      {
        id: 'w2-l2',
        number: 2,
        title: 'Style It! Power Button',
        subtitle: 'Button Makeover Challenge',
        type: 'button-style',
        xpReward: 140,
        coinReward: 60,
        mascotTip: 'Turn a plain, boring gray button into an epic glowing arcade button with borders and padding!',
        hints: [
          'Add `border-radius: 20px;` to make the corners round and bouncy!',
          'Use `padding: 12px 24px;` to give the button room to breathe.',
          'Add `font-size: 20px;` and `font-weight: bold;` for punchy text!'
        ]
      },
      {
        id: 'w2-l3',
        number: 3,
        title: 'The Layout Puzzle (Flexbox)',
        subtitle: 'Energy Core Aligner',
        type: 'layout-puzzle',
        xpReward: 160,
        coinReward: 70,
        mascotTip: 'Flexbox is like magnetic force fields! Align the energy batteries in the chamber with CSS.',
        hints: [
          'Set `display: flex;` on the parent container to activate flex powers.',
          'Use `justify-content: center;` or `space-between;` to spread items horizontally.',
          'Use `align-items: center;` to center them vertically.'
        ]
      },
      {
        id: 'w2-l4',
        number: 4,
        title: 'CSS Boss: Cyberpunk Badge',
        subtitle: 'Master Stylist Test',
        type: 'boss-css',
        xpReward: 220,
        coinReward: 120,
        badgeUnlocked: 'badge-css-artist',
        mascotTip: 'Boss Level! Combine colors, borders, shadows, and flexbox to design a futuristic gamer badge!',
        hints: [
          'Give the card a dark gradient background with rounded borders.',
          'Add a glowing `box-shadow: 0 0 20px rgba(0, 210, 255, 0.6);`.',
          'Use flexbox to align the avatar image next to the player stats!'
        ]
      }
    ]
  },
  {
    id: 'world-3',
    number: 3,
    title: 'JavaScript Arena',
    tagline: 'Bring Webpages to Life',
    color: '#FFD700', // Electric Gold / Yellow
    glowColor: 'rgba(255, 215, 0, 0.4)',
    bgGradient: 'from-amber-500/20 to-yellow-500/5',
    icon: 'Zap',
    mascotMessage: 'JavaScript is the magic brain of the web! When you click, hover, or score points, JS makes it happen!',
    levels: [
      {
        id: 'w3-l1',
        number: 1,
        title: 'Variables & The Magic Button',
        subtitle: 'Storing Energy Values',
        type: 'js-variables',
        xpReward: 140,
        coinReward: 60,
        mascotTip: 'Variables are like labeled boxes where we store player scores, names, and superpower counts!',
        hints: [
          'Create a variable with `let energy = 100;` or `let playerName = "Nova";`.',
          'You can increase values like `energy = energy + 10;`.',
          'Watch the energy meter update when the variable changes!'
        ]
      },
      {
        id: 'w3-l2',
        number: 2,
        title: 'Functions: The Spellbook',
        subtitle: 'Action Commands',
        type: 'js-functions',
        xpReward: 160,
        coinReward: 70,
        mascotTip: 'A function is a reusable recipe of instructions that runs whenever you call its name!',
        hints: [
          'Define a function with `function activateShield() { ... }`.',
          'Inside the curly braces `{ }`, write what should happen.',
          'Call the function when a button is clicked!'
        ]
      },
      {
        id: 'w3-l3',
        number: 3,
        title: 'Event Listeners & Reactions',
        subtitle: 'DOM Magic',
        type: 'js-events',
        xpReward: 180,
        coinReward: 80,
        mascotTip: 'Events listen for user actions! When a user clicks, hovers, or types, your code springs to life!',
        hints: [
          'Use `button.addEventListener("click", () => { ... });`.',
          'Change text dynamically using `element.textContent = "Power Activated!";`.',
          'Trigger mascot animations and confetti!'
        ]
      },
      {
        id: 'w3-l4',
        number: 4,
        title: 'JS Boss: Clicker Reactor Mini-Game',
        subtitle: 'Build an Interactive Game',
        type: 'boss-js',
        xpReward: 250,
        coinReward: 150,
        badgeUnlocked: 'badge-js-ninja',
        mascotTip: 'Boss Level! Code a real interactive clicker game with score multipliers and particle triggers!',
        hints: [
          'Track the score in a variable: `let score = 0;`.',
          'Listen for clicks on the reactor core button.',
          'Update the score display on every click and trigger a level upgrade at 10 clicks!'
        ]
      }
    ]
  },
  {
    id: 'world-4',
    number: 4,
    title: 'Bug Hunter',
    tagline: 'Scan, Detect & Destroy Errors',
    color: '#FF3366', // Laser Red / Crimson
    glowColor: 'rgba(255, 51, 102, 0.4)',
    bgGradient: 'from-rose-500/20 to-red-500/5',
    icon: 'Bug',
    mascotMessage: 'Red Alert! Digital cyber-bugs have invaded the code mainframe! Use your scanner to find and squash them!',
    levels: [
      {
        id: 'w4-l1',
        number: 1,
        title: 'The Broken Tag Escape',
        subtitle: 'HTML Tag Mismatch',
        type: 'bug-hunt-level',
        xpReward: 150,
        coinReward: 70,
        bugType: 'Unclosed <h1> tag',
        brokenCode: '<h1>Welcome to CodeXperiment<h1>\n<p>Explore the cyber lab!</p>',
        targetSolution: '<h1>Welcome to CodeXperiment</h1>\n<p>Explore the cyber lab!</p>',
        codeType: 'html',
        mascotTip: 'Look closely at the closing heading tag. Does something look different from standard closing tags?',
        hints: [
          'Look at line 1: `<h1>Welcome to CodeXperiment<h1>`.',
          'Closing tags need a forward slash `/` before the tag name.',
          'Change the second `<h1>` to `</h1>`!'
        ]
      },
      {
        id: 'w4-l2',
        number: 2,
        title: 'The Missing CSS Semicolon',
        subtitle: 'Style Breakdown',
        type: 'bug-hunt-level',
        xpReward: 170,
        coinReward: 80,
        bugType: 'Missing semicolon in CSS rule',
        brokenCode: '.cyber-button {\n  background-color: #00ffcc\n  color: #000000;\n  padding: 15px 30px;\n}',
        targetSolution: '.cyber-button {\n  background-color: #00ffcc;\n  color: #000000;\n  padding: 15px 30px;\n}',
        codeType: 'css',
        mascotTip: 'CSS statements must always end with a semicolon `;` like a sentence ends with a period!',
        hints: [
          'Check line 2: `background-color: #00ffcc`.',
          'Notice how line 3 ends with `;` but line 2 does not?',
          'Add `;` at the end of `#00ffcc;` to fix the style engine!'
        ]
      },
      {
        id: 'w4-l3',
        number: 3,
        title: 'The Silent JS Typo',
        subtitle: 'Broken Click Event',
        type: 'bug-hunt-level',
        xpReward: 190,
        coinReward: 90,
        bugType: 'Typo in addEventListener',
        brokenCode: 'let btn = document.getElementById("launch-btn");\nbtn.addEventListner("click", function() {\n  alert("Rocket Launched!");\n});',
        targetSolution: 'let btn = document.getElementById("launch-btn");\nbtn.addEventListener("click", function() {\n  alert("Rocket Launched!");\n});',
        codeType: 'js',
        mascotTip: 'Computers are very picky with spelling! Find the missing letter in the method name.',
        hints: [
          'Look at the word `addEventListner` on line 2.',
          'Listener is spelled with an "e": L-i-s-t-e-n-e-r.',
          'Change `addEventListner` to `addEventListener`!'
        ]
      },
      {
        id: 'w4-l4',
        number: 4,
        title: 'Bug Hunter Boss: The Corrupted Terminal',
        subtitle: 'Multi-Bug System Crash',
        type: 'bug-hunt-level',
        xpReward: 260,
        coinReward: 150,
        badgeUnlocked: 'badge-bug-hunter',
        bugType: 'Multiple HTML/CSS bugs combined',
        brokenCode: '<div class="terminal">\n  <h2>SYSTEM ONLINE</h2>\n  <p>Status: OK<p>\n  <button class="reboot-btn">REBOOT</button>\n</div>',
        targetSolution: '<div class="terminal">\n  <h2>SYSTEM ONLINE</h2>\n  <p>Status: OK</p>\n  <button class="reboot-btn">REBOOT</button>\n</div>',
        codeType: 'html',
        mascotTip: 'The mainframe core has crashed! Find all broken tags to reboot the server!',
        hints: [
          'Check line 3 carefully.',
          'The paragraph tag ends with `<p>` instead of `</p>`.',
          'Fix `<p>Status: OK</p>` and click Run to reboot!'
        ]
      }
    ]
  },
  {
    id: 'world-5',
    number: 5,
    title: 'Web Builder',
    tagline: 'Craft Real-World Websites',
    color: '#A855F7', // Neon Purple / Violet
    glowColor: 'rgba(168, 85, 247, 0.4)',
    bgGradient: 'from-purple-500/20 to-indigo-500/5',
    icon: 'Layout',
    mascotMessage: 'You are now an Architect! Combine HTML, CSS, and JS side-by-side to build real websites with live previews!',
    levels: [
      {
        id: 'w5-l1',
        number: 1,
        title: 'Project 1: Sci-Fi Gamer Profile Card',
        subtitle: 'Hero Card Showcase',
        type: 'web-builder-project',
        xpReward: 200,
        coinReward: 100,
        projectType: 'profile-card',
        starterHtml: '<div class="profile-card">\n  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Nova" alt="Avatar" class="avatar" />\n  <h1>Cyber Nova</h1>\n  <p class="role">Level 10 Code Wizard</p>\n  <div class="stats">\n    <span>⚡ 950 XP</span>\n    <span>🪙 420 Coins</span>\n  </div>\n  <button id="boost-btn">BOOST POWER 🚀</button>\n</div>',
        starterCss: '.profile-card {\n  background: linear-gradient(135deg, #1e1b4b, #312e81);\n  border: 2px solid #818cf8;\n  border-radius: 20px;\n  padding: 24px;\n  text-align: center;\n  color: #ffffff;\n  max-width: 320px;\n  margin: 20px auto;\n  box-shadow: 0 10px 25px rgba(0,0,0,0.5);\n}\n.avatar {\n  width: 90px;\n  height: 90px;\n  border-radius: 50%;\n  border: 3px solid #38bdf8;\n}\n.role {\n  color: #38bdf8;\n  font-size: 14px;\n  font-weight: bold;\n}\n.stats {\n  display: flex;\n  justify-content: space-around;\n  margin: 15px 0;\n  padding: 10px;\n  background: rgba(255,255,255,0.08);\n  border-radius: 10px;\n}\n#boost-btn {\n  background: #38bdf8;\n  color: #0f172a;\n  border: none;\n  padding: 10px 20px;\n  font-weight: bold;\n  border-radius: 25px;\n  cursor: pointer;\n  transition: 0.2s;\n}\n#boost-btn:hover {\n  transform: scale(1.08);\n  background: #7dd3fc;\n}',
        starterJs: 'const btn = document.getElementById("boost-btn");\nbtn.addEventListener("click", () => {\n  btn.textContent = "⚡ POWER MAXED! ⚡";\n  btn.style.backgroundColor = "#4ade80";\n});',
        requirements: [
          { text: 'Has an <h1> with player name', test: (html) => html.includes('<h1') },
          { text: 'Has an avatar image tag <img>', test: (html) => html.includes('<img') },
          { text: 'Has a boost button with click handler', test: (html, css, js) => html.includes('id="boost-btn"') && js.includes('addEventListener') },
          { text: 'Has custom CSS border-radius styling', test: (html, css) => css.includes('border-radius') }
        ],
        mascotTip: 'Customise your gamer card! Change the name, colors, and button message, then run live preview!',
        hints: [
          'Change the name inside `<h1>YourName</h1>`.',
          'Experiment with different background colors in the CSS tab.',
          'Click the Boost button in the live preview to test your JS!'
        ]
      },
      {
        id: 'w5-l2',
        number: 2,
        title: 'Project 2: Cosmic Pizza Landing Page',
        subtitle: 'Food Truck Webpage',
        type: 'web-builder-project',
        xpReward: 220,
        coinReward: 110,
        projectType: 'restaurant-page',
        starterHtml: '<header class="hero">\n  <h1>🍕 Galaxy Pizza Planet 🚀</h1>\n  <p>The freshest asteroid-baked pizzas in the solar system!</p>\n  <button class="order-btn" onclick="orderPizza()">ORDER NOW</button>\n</header>\n<section class="menu">\n  <div class="pizza-item">\n    <h3>⭐ Meteor Margherita</h3>\n    <p>Cosmic cheese & solar basil</p>\n    <span class="price">$12</span>\n  </div>\n  <div class="pizza-item">\n    <h3>🔥 Supernova Pepperoni</h3>\n    <p>Fiery spices from Mars</p>\n    <span class="price">$15</span>\n  </div>\n</section>',
        starterCss: 'body { font-family: sans-serif; background: #0b0f19; color: white; padding: 20px; }\n.hero { text-align: center; padding: 30px 10px; background: linear-gradient(135deg, #e11d48, #be123c); border-radius: 16px; margin-bottom: 20px; }\n.order-btn { background: #fbbf24; border: none; padding: 12px 28px; font-weight: bold; border-radius: 20px; cursor: pointer; }\n.menu { display: flex; gap: 15px; justify-content: center; flex-wrap: wrap; }\n.pizza-item { background: #1e293b; padding: 15px; border-radius: 12px; border: 1px solid #334155; width: 160px; text-align: center; }\n.price { display: inline-block; margin-top: 8px; color: #4ade80; font-weight: bold; font-size: 18px; }',
        starterJs: 'function orderPizza() {\n  alert("🚀 Pizza dispatched at warp speed! Delivery in 5 mins.");\n}',
        requirements: [
          { text: 'Includes header with <h1> title', test: (html) => html.includes('<h1') },
          { text: 'Contains at least two pizza menu items', test: (html) => (html.match(/pizza-item/g) || []).length >= 2 },
          { text: 'Has an order button with JS alert action', test: (html, css, js) => js.includes('alert') || html.includes('onclick') },
          { text: 'Uses flexbox menu layout', test: (html, css) => css.includes('display: flex') }
        ],
        mascotTip: 'Build a delicious galaxy restaurant page! Add new toppings and pizza specials in the code!',
        hints: [
          'Add a 3rd pizza card by copying one of the `.pizza-item` divs!',
          'Change the header gradient color to match your favorite planet.',
          'Click the Order button to see the spaceship delivery alert!'
        ]
      },
      {
        id: 'w5-l3',
        number: 3,
        title: 'Project 3: Robot Pet Companion Page',
        subtitle: 'Interactive Pet Dashboard',
        type: 'web-builder-project',
        xpReward: 250,
        coinReward: 130,
        badgeUnlocked: 'badge-web-builder',
        projectType: 'pet-dashboard',
        starterHtml: '<div class="pet-station">\n  <h1 id="pet-name">🤖 RoboPuppy</h1>\n  <div id="pet-mood" class="pet-avatar">⚡ (Happy) ⚡</div>\n  <div class="battery-bar"><div id="battery-fill" style="width: 80%;"></div></div>\n  <p>Battery: <span id="battery-text">80%</span></p>\n  <div class="controls">\n    <button id="feed-btn">FEED POWER ⚡</button>\n    <button id="play-btn">PLAY FETCH 🎾</button>\n  </div>\n</div>',
        starterCss: '.pet-station { background: #0f172a; border: 2px solid #06b6d4; border-radius: 20px; padding: 24px; text-align: center; color: white; max-width: 340px; margin: auto; }\n.pet-avatar { font-size: 32px; padding: 20px; background: rgba(6, 182, 212, 0.1); border-radius: 12px; margin: 15px 0; border: 1px dashed #06b6d4; }\n.battery-bar { background: #334155; height: 16px; border-radius: 8px; overflow: hidden; margin: 10px 0; }\n#battery-fill { background: #22c55e; height: 100%; transition: width 0.3s ease; }\n.controls { display: flex; gap: 10px; justify-content: center; margin-top: 15px; }\nbutton { background: #06b6d4; border: none; color: black; font-weight: bold; padding: 10px 14px; border-radius: 12px; cursor: pointer; }',
        starterJs: 'let battery = 80;\nconst fill = document.getElementById("battery-fill");\nconst text = document.getElementById("battery-text");\nconst mood = document.getElementById("pet-mood");\n\ndocument.getElementById("feed-btn").addEventListener("click", () => {\n  battery = Math.min(100, battery + 15);\n  fill.style.width = battery + "%";\n  text.textContent = battery + "%";\n  mood.textContent = "⚡ (SUPER CHARGED!) ⚡";\n});\n\ndocument.getElementById("play-btn").addEventListener("click", () => {\n  battery = Math.max(10, battery - 10);\n  fill.style.width = battery + "%";\n  text.textContent = battery + "%";\n  mood.textContent = "🎾 (Zoomies Mode!) 🎾";\n});',
        requirements: [
          { text: 'Has battery indicator bar', test: (html) => html.includes('battery-bar') },
          { text: 'Has feed button and play button', test: (html) => html.includes('feed-btn') && html.includes('play-btn') },
          { text: 'JavaScript updates both mood and battery value', test: (html, css, js) => js.includes('battery') && js.includes('textContent') }
        ],
        mascotTip: 'An interactive virtual cyber-pet! Try feeding and playing with RoboPuppy in the preview!',
        hints: [
          'Change the pet name to whatever you want!',
          'Add a new button for "SLEEP 💤" that restores battery slowly.',
          'Use CSS animations to make the pet avatar bounce!'
        ]
      }
    ]
  },
  {
    id: 'world-6',
    number: 6,
    title: 'Web Master',
    tagline: 'Independent Web Engineering',
    color: '#10B981', // Emerald / Gold Grandmaster
    glowColor: 'rgba(16, 185, 129, 0.4)',
    bgGradient: 'from-emerald-500/20 to-teal-500/5',
    icon: 'Crown',
    mascotMessage: 'Welcome to the Hall of Masters! Here, you write real code from scratch with target reference designs and an automated grader!',
    levels: [
      {
        id: 'w6-l1',
        number: 1,
        title: 'Master Challenge: Futuristic Event Pass',
        subtitle: 'Independent Build Challenge',
        type: 'web-master-challenge',
        xpReward: 350,
        coinReward: 200,
        badgeUnlocked: 'badge-web-master',
        targetDescription: 'Create a Cyber-Con VIP Pass with a title, ticket holder badge, glowing QR/scan button, and interactive counter showing tickets remaining.',
        referenceHtml: '<div class="ticket">\n  <div class="badge">VIP ACCESS</div>\n  <h2>CYBER-CON 2099</h2>\n  <p>Commander: <strong>Alex Starling</strong></p>\n  <div class="pass-code">CODE: #994-CYBER</div>\n  <button id="claim-btn">CLAIM TICKET (5 Left)</button>\n</div>',
        referenceCss: '.ticket {\n  background: #020617;\n  border: 2px dashed #10b981;\n  padding: 24px;\n  border-radius: 16px;\n  color: white;\n  max-width: 300px;\n  margin: auto;\n  text-align: center;\n  box-shadow: 0 0 25px rgba(16, 185, 129, 0.3);\n}\n.badge {\n  background: #10b981;\n  color: #020617;\n  font-weight: 900;\n  padding: 4px 12px;\n  display: inline-block;\n  border-radius: 20px;\n  font-size: 12px;\n}\n#claim-btn {\n  margin-top: 15px;\n  background: #10b981;\n  border: none;\n  color: #020617;\n  padding: 10px 20px;\n  font-weight: bold;\n  border-radius: 8px;\n  cursor: pointer;\n}',
        referenceJs: 'let tickets = 5;\nconst btn = document.getElementById("claim-btn");\nbtn.addEventListener("click", () => {\n  if (tickets > 0) {\n    tickets--;\n    btn.textContent = tickets > 0 ? `CLAIM TICKET (${tickets} Left)` : "SOLD OUT!";\n  }\n});',
        gradingCriteria: [
          { name: 'HTML Structure (Heading, Container, Button)', weight: 30, test: (html) => html.includes('<h') && html.includes('<button') && html.includes('<div') },
          { name: 'CSS Styling (Borders, Backgrounds, Colors)', weight: 35, test: (html, css) => css.includes('background') && css.includes('border') && css.includes('color') },
          { name: 'JavaScript Interactivity (Event listener & State update)', weight: 35, test: (html, css, js) => js.includes('addEventListener') && (js.includes('textContent') || js.includes('innerHTML') || js.includes('alert')) }
        ],
        hints: [
          'Structure your HTML with a container div, a heading `<h2>`, and a `<button>` with an ID.',
          'Style your ticket with a dark background, a glowing green border, and bold font.',
          'Attach an event listener to the button to decrease ticket count on click.'
        ]
      }
    ]
  }
];

// All Badges in CodeXperiment
export const BADGES = [
  {
    id: 'badge-first-step',
    name: 'Lab Initiate',
    description: 'Completed your very first experiment in CodeXperiment!',
    icon: 'Sparkles',
    color: '#00D2FF',
    unlockedAt: 'w1-l1'
  },
  {
    id: 'badge-html-hero',
    name: 'HTML Hero',
    description: 'Mastered the structural elements of web architecture!',
    icon: 'Atom',
    color: '#FF6B35',
    unlockedAt: 'w1-l4'
  },
  {
    id: 'badge-css-artist',
    name: 'CSS Artist',
    description: 'Styled beautiful neon interfaces and dynamic layouts!',
    icon: 'Palette',
    color: '#00D2FF',
    unlockedAt: 'w2-l4'
  },
  {
    id: 'badge-js-ninja',
    name: 'JS Ninja',
    description: 'Brought webpages to life with variables, functions, and events!',
    icon: 'Zap',
    color: '#FFD700',
    unlockedAt: 'w3-l4'
  },
  {
    id: 'badge-bug-hunter',
    name: 'Bug Exterminator',
    description: 'Detected, diagnosed, and squashed cyber bugs with laser precision!',
    icon: 'Bug',
    color: '#FF3366',
    unlockedAt: 'w4-l4'
  },
  {
    id: 'badge-web-builder',
    name: 'Web Builder',
    description: 'Assembled complete interactive web pages with live previews!',
    icon: 'Layout',
    color: '#A855F7',
    unlockedAt: 'w5-l3'
  },
  {
    id: 'badge-web-master',
    name: 'Web Grandmaster',
    description: 'Achieved mastery by engineering complete web experiences from scratch!',
    icon: 'Crown',
    color: '#10B981',
    unlockedAt: 'w6-l1'
  }
];

// Pre-Test and Post-Test CEP (Community Engagement Project) Quizzes
export const CEP_QUIZZES = {
  preTest: {
    title: 'Pre-Experiment Assessment 🚀',
    subtitle: 'Test your baseline knowledge before playing the game (It’s okay to guess!)',
    questions: [
      {
        id: 'q1',
        question: 'What does HTML do on a webpage?',
        options: [
          'It creates the structure and skeleton of the page',
          'It paints the colors and styles',
          'It connects the computer to the printer',
          'It turns off the internet'
        ],
        correct: 0,
        explanation: 'HTML provides the foundational structure (headings, text, buttons, images).'
      },
      {
        id: 'q2',
        question: 'Which HTML tag creates the largest heading on a webpage?',
        options: [
          '<paragraph>',
          '<h6>',
          '<h1>',
          '<head>'
        ],
        correct: 2,
        explanation: '<h1> represents the main, largest level-1 heading.'
      },
      {
        id: 'q3',
        question: 'What is CSS mainly used for?',
        options: [
          'Solving math equations',
          'Styling, colors, fonts, and layouts',
          'Storing files on a hard drive',
          'Making audio phone calls'
        ],
        correct: 1,
        explanation: 'CSS (Cascading Style Sheets) makes HTML elements beautiful with colors, padding, and animations.'
      },
      {
        id: 'q4',
        question: 'What is the role of JavaScript in web development?',
        options: [
          'Only writing text on screen',
          'Making webpages interactive and responsive to clicks',
          'Designing paper books',
          'Cleaning dust from the keyboard'
        ],
        correct: 1,
        explanation: 'JavaScript gives life to websites by responding to clicks, calculating scores, and moving elements.'
      },
      {
        id: 'q5',
        question: 'What is a "Bug" in computer programming?',
        options: [
          'A real insect inside the computer',
          'A cool cheat code that gives infinite coins',
          'A mistake or error in code that stops it from working properly',
          'A fast internet speed'
        ],
        correct: 2,
        explanation: 'A bug is an error, flaw, or mistake in code that causes unintended results.'
      }
    ]
  },
  postTest: {
    title: 'Post-Experiment Assessment 🏆',
    subtitle: 'Measure your learning progress and unlock your Science & Coding Certificate!',
    questions: [
      {
        id: 'q1',
        question: 'How do you close an HTML tag like <h1>?',
        options: [
          '<h1-close>',
          '</h1>',
          '<\\h1>',
          '[h1]'
        ],
        correct: 1,
        explanation: 'HTML tags close with a forward slash: </h1>.'
      },
      {
        id: 'q2',
        question: 'Which CSS property makes the corners of a button rounded?',
        options: [
          'corner-style: round;',
          'border-radius: 20px;',
          'circle-box: true;',
          'shape: round;'
        ],
        correct: 1,
        explanation: '`border-radius` curves the corners of any HTML box element.'
      },
      {
        id: 'q3',
        question: 'In JavaScript, how do you make an action happen when a button is clicked?',
        options: [
          'button.addEventListener("click", function)',
          'button.doClickWhenPressed()',
          'click.please()',
          'webpage.startClicking()'
        ],
        correct: 0,
        explanation: '`addEventListener("click", ...)` listens for the user click event.'
      },
      {
        id: 'q4',
        question: 'Which CSS system is best for arranging items neatly in rows or columns?',
        options: [
          'display: flex;',
          'layout: line;',
          'arrange: row;',
          'position: side;'
        ],
        correct: 0,
        explanation: 'Flexbox (`display: flex;`) provides flexible arrangement and alignment.'
      },
      {
        id: 'q5',
        question: 'What is the correct flow to build and launch a webpage?',
        options: [
          'Structure (HTML) → Style (CSS) → Interactivity (JS) → Debug',
          'CSS first → then no HTML needed',
          'Delete all code until it works',
          'Only use images without code'
        ],
        correct: 0,
        explanation: 'The industry-standard flow starts with HTML structure, adds CSS styling, applies JS interactivity, and debugs bugs!'
      }
    ]
  }
};

// Teacher Dashboard Cohort Analytics (CEP Engagement Demo Data)
export const TEACHER_COHORT_DATA = {
  cohortName: 'Grade 6 & 7 STEM Lab (Community Outreach)',
  totalStudents: 48,
  activeToday: 42,
  averageLevel: 'Level 4.2',
  averageXP: 840,
  averageCoins: 310,
  beforeAfterSummary: {
    preTestAvg: 38.5, // 38.5%
    postTestAvg: 86.2, // 86.2%
    gainPercent: 47.7 // +47.7% improvement!
  },
  skillBreakdown: [
    { skill: 'HTML Structure & Tags', mastery: 92, before: 42 },
    { skill: 'CSS Styling & Colors', mastery: 88, before: 35 },
    { skill: 'Flexbox Layouts', mastery: 78, before: 24 },
    { skill: 'JavaScript Events & Logic', mastery: 82, before: 28 },
    { skill: 'Debugging & Bug Detection', mastery: 89, before: 31 }
  ],
  commonMistakes: [
    { mistake: 'Forgot closing forward slash in </tag>', count: 34, world: 'HTML Lab' },
    { mistake: 'Missing semicolon ; at end of CSS rule', count: 28, world: 'CSS Studio' },
    { mistake: 'Typo in addEventListener (missing "e")', count: 22, world: 'JS Arena' },
    { mistake: 'Using unquoted text in JS variables', count: 18, world: 'JS Arena' }
  ],
  recentStudentActivity: [
    { name: 'Aarav Sharma', avatar: '🤖', level: 5, xp: 1120, preScore: 40, postScore: 100, badge: 'Web Builder' },
    { name: 'Priya Patel', avatar: '🚀', level: 6, xp: 1450, preScore: 50, postScore: 100, badge: 'Web Master' },
    { name: 'Rohan Gupta', avatar: '🧪', level: 4, xp: 890, preScore: 30, postScore: 80, badge: 'Bug Hunter' },
    { name: 'Ananya Verma', avatar: '👾', level: 5, xp: 1050, preScore: 40, postScore: 90, badge: 'Web Builder' },
    { name: 'Kavya Nair', avatar: '⭐', level: 4, xp: 820, preScore: 30, postScore: 80, badge: 'JS Ninja' },
    { name: 'Zaid Khan', avatar: '⚡', level: 6, xp: 1380, preScore: 45, postScore: 100, badge: 'Web Master' }
  ]
};

// Leaderboard Mock Top Coders
export const LEADERBOARD_USERS = [
  { rank: 1, name: 'Priya P. (CyberNova)', avatar: '🚀', xp: 1450, coins: 520, streak: 8, badge: 'Web Master', color: '#10B981' },
  { rank: 2, name: 'Zaid K. (ByteKing)', avatar: '⚡', xp: 1380, coins: 490, streak: 6, badge: 'Web Master', color: '#00D2FF' },
  { rank: 3, name: 'Aarav S. (CodeRanger)', avatar: '🤖', xp: 1120, coins: 430, streak: 5, badge: 'Web Builder', color: '#A855F7' },
  { rank: 4, name: 'Ananya V. (PixelPulse)', avatar: '👾', xp: 1050, coins: 390, streak: 4, badge: 'Web Builder', color: '#FFD700' },
  { rank: 5, name: 'Rohan G. (BugSquasher)', avatar: '🧪', xp: 890, coins: 320, streak: 3, badge: 'Bug Hunter', color: '#FF3366' },
  { rank: 6, name: 'Kavya N. (StarCoder)', avatar: '⭐', xp: 820, coins: 280, streak: 2, badge: 'JS Ninja', color: '#FF6B35' }
];
