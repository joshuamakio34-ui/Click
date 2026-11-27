import { AppDatabase, Sport } from '../types';

export const DEFAULT_SPORTS: Sport[] = [
  {
    id: 'football',
    name: 'Football',
    category: 'Field & Court',
    rulesSummary:
      'Played by two teams of 11 players (including 1 goalkeeper). Two halves of 30 minutes each for Junior Secondary School (U15) with a 10-minute halftime break. Standard FIFA Laws apply with rolling or 5 permitted substitutions per KSSSA JSS regulations. Offside applies in the attacking half; yellow/red cards govern misconduct.',
    teamSize: '11 a-side (Squad of 18)',
    equipmentList: ['Size 5 Match Footballs', 'Training Cones', 'Bibs (2 Sets)', 'Goal Nets', 'Corner Flags', 'Linesman Flags', 'Whistle & Cards', 'First Aid Kit'],
    fieldDimensions: '90m–110m length × 45m–75m width (JSS standard: 90m × 60m); Goal: 7.32m × 2.44m',
    markingGuide: 'Square corners using 3-4-5 triangle method. Mark touchlines, goal lines, halfway line, 9.15m centre circle, 16.5m penalty box, 5.5m goal area, and 11m penalty spot.',
    markingSteps: [
      'Measure the 90m baseline touchline and place corner pegs A and B.',
      'Use the 3-4-5 rope method (12m, 16m, 20m triangle) at corner A to set a true 90-degree angle for the 60m goal line.',
      'Repeat at corner B and verify diagonal measurements are equal (108.17m for 90m × 60m).',
      'String sisal twine tightly around the perimeter and pour agricultural lime cleanly along the string.',
      'Mark the halfway line at 45m, then draw the 9.15m radius centre circle using a fixed peg and twine.',
      'Measure 16.5m out from each goalpost inside edge and 16.5m into the pitch for the penalty area; mark the penalty spot 11m from goal center.'
    ],
    markingMaterials: ['50m Measuring Tape', 'Sisal Twine (200m)', '8 Wooden Pegs', 'Agricultural Lime / Chalk (25kg bag)', 'Line Marking Wheel or Watering Can', '4 Corner Flags'],
    diagramType: 'football',
    skills: ['Ball Control', 'Short & Long Passing', 'Dribbling & Turns', 'Shooting Accuracy', 'Tackling & Marking', 'Game Positioning'],
    positions: ['Goalkeeper (GK)', 'Right Back (RB)', 'Left Back (LB)', 'Centre Back (CB)', 'Defensive Midfielder (CDM)', 'Central Midfielder (CM)', 'Right Winger (RW)', 'Left Winger (LW)', 'Striker (ST)'],
    links: [
      { title: 'FIFA / KSSSA Basic Passing & Control Drills (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=youth+football+passing+control+drills+shorts', type: 'youtube_short' },
      { title: 'IFAB Laws of the Game Summary', url: 'https://www.google.com/search?q=IFAB+laws+of+the+game+football+rules+summary', type: 'google_link' }
    ]
  },
  {
    id: 'netball',
    name: 'Netball',
    category: 'Field & Court',
    rulesSummary:
      'Played between two teams of 7 players across four 15-minute quarters (or 12-min JSS quarters). Players cannot run with the ball (footwork rule: 1-2 landing) and must release the ball within 3 seconds. Strict 0.9m (3ft) defending distance; only GS and GA may shoot inside the shooting circle.',
    teamSize: '7 a-side (Squad of 12)',
    equipmentList: ['Size 5 Netballs', 'Goal Posts (3.05m high) & Rings', 'Position Bibs (GS, GA, WA, C, WD, GD, GK)', 'Cones', 'Whistle & Stopwatch'],
    fieldDimensions: '30.5m length × 15.25m width; Divided into 3 equal thirds (10.17m each); Goal circle radius: 4.9m',
    markingGuide: 'Divide the 30.5m × 15.25m court into three 10.17m thirds. Mark 4.9m shooting semi-circles at each goal line and 0.9m centre circle.',
    markingSteps: [
      'Lay out the 30.5m × 15.25m rectangle using the 3-4-5 method at all four corners (diagonal = 34.10m).',
      'Divide both 30.5m sidelines into three equal sections of 10.17m and connect across to form transverse lines.',
      'Find the exact center of the court (15.25m × 7.625m) and draw a 0.9m diameter (0.45m radius) centre circle.',
      'At the midpoint of each 15.25m goal line (7.625m), use a 4.9m twine radius to scribe the shooting semi-circle.',
      'Install netball posts centrally on each goal line.'
    ],
    markingMaterials: ['50m Measuring Tape', 'Sisal Twine', 'Wooden Pegs', 'Lime / Court Paint', '4.9m Fixed Radius String'],
    diagramType: 'netball',
    skills: ['Chest & Bounce Passing', 'Footwork & Pivoting', 'Shooting Accuracy', 'Shadow Defending (0.9m)', 'Dodging & Leading', 'Intercepting'],
    positions: ['Goal Shooter (GS)', 'Goal Attack (GA)', 'Wing Attack (WA)', 'Centre (C)', 'Wing Defence (WD)', 'Goal Defence (GD)', 'Goal Keeper (GK)'],
    links: [
      { title: 'Netball Footwork & Shooting Drills (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=netball+footwork+and+shooting+drills+shorts', type: 'youtube_short' },
      { title: 'World Netball Official Rules Guide', url: 'https://www.google.com/search?q=World+Netball+official+rules+positions+zones', type: 'google_link' }
    ]
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    category: 'Field & Court',
    rulesSummary:
      'Two teams of 6 players separated by a net. Matches are best of 3 or 5 sets to 25 points (2-point lead; deciding set to 15). Maximum 3 touches per side before returning over the net; same player cannot hit twice consecutively. Players rotate clockwise on winning serve.',
    teamSize: '6 a-side (Squad of 12)',
    equipmentList: ['Size 5 Volleyballs', 'Volleyball Net & Antennae', 'Posts & Padding', 'Knee Pads', 'Ball Pump & Pressure Gauge', 'Whistle'],
    fieldDimensions: '18m length × 9m width; Attack line 3m from centre line; Net height: 2.43m (Boys) / 2.24m (Girls)',
    markingGuide: 'Mark an 18m × 9m court with a centre line at 9m and attack lines 3m on either side of the centre line. Keep at least 3m free zone around court.',
    markingSteps: [
      'Measure 18m length and 9m width, squaring corners with 3-4-5 triangle (diagonal = 20.12m).',
      'Mark the centre line at 9m across the 9m width where the net posts sit 0.5m–1m outside sidelines.',
      'Measure 3m from the centre line into each half to mark the front-zone attack lines.',
      'Ensure net tension is set to 2.24m for Girls and 2.43m for Boys (or 2.15m for U13 training).'
    ],
    markingMaterials: ['30m Tape Measure', 'Sisal String', 'Lime / Court Tape', 'Net Poles & Guy Ropes', 'Measuring Stick for Net Height'],
    diagramType: 'volleyball',
    skills: ['Underarm Serve', 'Overarm Serve', 'Forearm Pass (Dig)', 'Overhead Set', 'Spiking Approach', 'Blocking Timing'],
    positions: ['Setter (S)', 'Outside Hitter (OH)', 'Middle Blocker (MB)', 'Opposite Hitter (OPP)', 'Libero (L)', 'Defensive Specialist (DS)'],
    links: [
      { title: 'Volleyball Digging & Setting Technique (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=volleyball+passing+setting+technique+shorts', type: 'youtube_short' },
      { title: 'FIVB Volleyball Rules & Rotation Guide', url: 'https://www.google.com/search?q=FIVB+volleyball+rules+rotation+for+schools', type: 'google_link' }
    ]
  },
  {
    id: 'basketball',
    name: 'Basketball',
    category: 'Field & Court',
    rulesSummary:
      'Two teams of 5 players on court. Four quarters of 8–10 minutes. Dribbling required to move with ball; 24-second shot clock (or 30s school clock), 8 seconds to cross half-court, 3 seconds in opponent key. Field goals score 2 points (3 points outside arc); free throws score 1 point.',
    teamSize: '5 a-side (Squad of 12)',
    equipmentList: ['Size 6 (Girls/U13) & Size 7 (Boys) Basketballs', 'Backboards & Hoops (3.05m)', 'Training Cones', 'Bibs', 'Stopwatch & Whistle'],
    fieldDimensions: '28m length × 15m width; Hoop height: 3.05m; 3-point arc radius: 6.75m; Free throw line: 5.8m from endline',
    markingGuide: 'Mark 28m × 15m rectangle, half-court line with 1.8m radius centre circle, 4.9m × 5.8m key/paint, and 6.75m 3-point arc.',
    markingSteps: [
      'Measure and square the 28m × 15m boundary (diagonal = 31.76m).',
      'Draw the division line at 14m and scribe a 1.8m radius centre circle.',
      'Mark the rectangular restricted area (key): 4.9m wide × 5.8m deep from each endline.',
      'Scribe the 1.8m radius free-throw circle centered on the free-throw line.',
      'From a point 1.575m inside the endline (under hoop center), draw the 6.75m 3-point arc meeting parallel corner lines 0.9m from sidelines.'
    ],
    markingMaterials: ['50m Tape', 'Chalk / Court Paint', 'Masking Tape (for tarmac)', 'Radius String (1.8m & 6.75m)', 'Paint Rollers'],
    diagramType: 'basketball',
    skills: ['Ball Handling & Dribbling', 'Chest & Bounce Pass', 'Layup Finishing', 'Jump Shot Form', 'Defensive Slide', 'Rebounding & Box Out'],
    positions: ['Point Guard (PG)', 'Shooting Guard (SG)', 'Small Forward (SF)', 'Power Forward (PF)', 'Centre (C)'],
    links: [
      { title: 'Basketball Layup & Shooting Form (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=basketball+shooting+layup+drills+shorts', type: 'youtube_short' },
      { title: 'FIBA Basketball Rules Simplified', url: 'https://www.google.com/search?q=FIBA+basketball+rules+court+dimensions', type: 'google_link' }
    ]
  },
  {
    id: 'handball',
    name: 'Handball',
    category: 'Field & Court',
    rulesSummary:
      'Two teams of 7 players (6 outfield + 1 goalkeeper). Two 25-minute halves for JSS. Players may take up to 3 steps without dribbling or hold ball for 3 seconds. Only the goalkeeper may enter the 6m goal area; attackers may jump from outside 6m and shoot before landing inside.',
    teamSize: '7 a-side (Squad of 14)',
    equipmentList: ['Size 1 (U13) & Size 2 (U15) Handballs', 'Handball Goals (3m × 2m)', 'Cones', 'Bibs', 'Resin-free Grip Chalk', 'Whistle'],
    fieldDimensions: '40m length × 20m width; Goal: 3m × 2m; Goal area line: 6m arc; Free-throw line: 9m dashed arc; Penalty mark: 7m',
    markingGuide: 'Mark 40m × 20m court, 6m solid goal-area D-arc, 7m penalty spot, and 9m dashed free-throw arc at both ends.',
    markingSteps: [
      'Lay out the 40m × 20m outer court (diagonal = 44.72m) and draw the centre line at 20m.',
      'Position 3m wide goals centrally on each 20m goal line.',
      'Draw a 3m straight line parallel to the goal 6m out, then connect to the goal line with 6m quarter-circle arcs from each goalpost.',
      'Mark the 7m penalty line (1m wide) directly in front of goal center.',
      'Draw the 9m dashed free-throw arc 3m outside the 6m line.'
    ],
    markingMaterials: ['50m Tape Measure', 'Sisal String', 'Lime / Court Paint', 'Pegs', '3m × 2m Goal Frames'],
    diagramType: 'handball',
    skills: ['Overarm Jump Shot', '3-Step Footwork', 'Passing on the Move', 'Defensive Block & Footwork', 'Goalkeeper Reflexes', 'Fast Break'],
    positions: ['Goalkeeper (GK)', 'Left Wing (LW)', 'Left Back (LB)', 'Centre Back (CB)', 'Right Back (RB)', 'Right Wing (RW)', 'Pivot (PV)'],
    links: [
      { title: 'Handball Jump Shot & 3-Step Rule (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=handball+jump+shot+technique+shorts', type: 'youtube_short' },
      { title: 'IHF Handball Rules Guide', url: 'https://www.google.com/search?q=IHF+handball+rules+6m+9m+lines', type: 'google_link' }
    ]
  },
  {
    id: 'rugby',
    name: 'Rugby (7s & 15s)',
    category: 'Field & Court',
    rulesSummary:
      'Kenyan schools compete heavily in Rugby 7s (two 7-min halves) and 15s (two 30-min halves for JSS). The ball must only be passed backwards or laterally; kicking forward is permitted. Scoring: Try (5 pts), Conversion (2 pts), Penalty/Drop Goal (3 pts). Safe waist-or-below tackling strictly enforced.',
    teamSize: '7 a-side (Squad of 12) / 15 a-side (Squad of 22)',
    equipmentList: ['Size 4/5 Rugby Balls', 'H-Shaped Goal Posts', 'Tackle Bags & Hit Shields', 'Tag Belts (for U13 Non-Contact)', 'Cones', 'Corner Flags'],
    fieldDimensions: '100m playing field × 70m width + 10m–22m in-goal areas at each end; Crossbar 3m high, posts 5.6m apart',
    markingGuide: 'Mark 100m try-line to try-line plus 10m in-goal areas (total 120m × 70m). Add 22m lines, 10m dashed lines from halfway, and 5m/15m tramlines.',
    markingSteps: [
      'Lay out total area 120m × 70m (100m pitch + two 10m in-goal dead-ball zones).',
      'Mark solid transverse lines at the try lines (10m from dead-ball lines), 22m lines, and halfway line (60m from dead-ball line).',
      'Mark dashed 10m lines on either side of halfway and dashed 5m lines parallel to each try line.',
      'Mark dashed 5m and 15m lines parallel to both touchlines for lineouts.',
      'Erect H-posts centered on the try lines (posts 5.6m apart, crossbar 3m high).'
    ],
    markingMaterials: ['100m Measuring Tape', 'Sisal String (300m)', '16 Pegs', 'Agricultural Lime (2 bags)', '14 Touchline Flags'],
    diagramType: 'rugby',
    skills: ['Spin & Pop Passing', 'Safe Tackling Technique', 'Ball Presentation & Rucking', 'Evasive Running', 'Lineout Throwing & Catching', 'Place Kicking'],
    positions: ['Prop', 'Hooker', 'Scrum-Half', 'Fly-Half', 'Centre', 'Winger', 'Fullback'],
    links: [
      { title: 'Rugby Safe Tackle & Spin Pass Drills (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=rugby+passing+and+safe+tackling+drills+shorts', type: 'youtube_short' },
      { title: 'World Rugby Laws & JSS Safety Guidelines', url: 'https://www.google.com/search?q=World+Rugby+laws+pitch+dimensions+youth+safety', type: 'google_link' }
    ]
  },
  {
    id: 'hockey',
    name: 'Field Hockey',
    category: 'Field & Court',
    rulesSummary:
      'Two teams of 11 players using J-shaped hockey sticks; only the flat left side of the stick may touch the ball. Goals can only be scored from inside the 14.63m striking circle (D). Dangerous lifting and foot-obstruction result in free hits or penalty corners.',
    teamSize: '11 a-side (Squad of 16)',
    equipmentList: ['Hockey Sticks (34"–36")', 'Dimpled Hockey Balls', 'Goalkeeper Kit (Helmet, Kickers, Leg Guards)', 'Shin Guards & Mouthguards', 'Goals (3.66m × 2.14m)'],
    fieldDimensions: '91.4m length × 55m width; Striking circle (D): 14.63m radius; 22.9m (25-yard) lines; Penalty spot: 6.4m',
    markingGuide: 'Mark 91.4m × 55m pitch, centre line at 45.7m, 22.9m lines, and 14.63m striking circles (plus 5m dashed arc outside D).',
    markingSteps: [
      'Measure and square the 91.4m × 55m pitch (diagonal = 106.67m).',
      'Draw the halfway line at 45.7m and the two 22.9m lines from each backline.',
      'Place 3.66m wide goals centrally on the backlines.',
      'Mark a 3.66m straight line 14.63m out in front of each goal, connected by 14.63m quarter-circle arcs from each goalpost.',
      'Mark the penalty stroke spot 6.4m from goal center and penalty corner marks 5m and 10m from each goalpost.'
    ],
    markingMaterials: ['100m Tape', 'Sisal String', 'Wooden Pegs', 'Agricultural Lime', 'Marking Wheel'],
    diagramType: 'hockey',
    skills: ['Push Pass & Slap Hit', 'Indian Dribble', 'Ball Trapping / Stopping', 'Block & Jab Tackling', 'Striking Circle Shooting', 'Penalty Corner Routine'],
    positions: ['Goalkeeper (GK)', 'Sweeper (SW)', 'Fullback (FB)', 'Halfback (HB)', 'Inner Forward (IF)', 'Wing Forward (WF)', 'Centre Forward (CF)'],
    links: [
      { title: 'Field Hockey Indian Dribble & Push Pass (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=field+hockey+dribbling+push+pass+shorts', type: 'youtube_short' },
      { title: 'FIH Field Hockey Rules Summary', url: 'https://www.google.com/search?q=FIH+field+hockey+rules+dimensions', type: 'google_link' }
    ]
  },
  {
    id: 'athletics',
    name: 'Athletics (Track & Field)',
    category: 'Track & Field',
    rulesSummary:
      'Includes Track sprints (100m, 200m, 400m), middle/long distance (800m, 1500m, 3000m), hurdles, relays (4×100m, 4×400m), and Field events (Long Jump, Triple Jump, High Jump, Shot Put, Discus, Javelin). Athletes must stay in assigned lanes for sprints and pass the baton inside the 30m takeover zone.',
    teamSize: 'Individual & 4-Runner Relay Teams',
    equipmentList: ['Relay Batons', 'Starting Blocks', 'Stopwatches', 'Long Jump Rake & Tape', 'High Jump Mat & Crossbar', 'Shot Put (3kg/4kg)', 'Discus (1kg)', 'Javelin (500g/600g)'],
    fieldDimensions: '400m Standard Oval Track (84.39m straights + 36.5m radius curves; 6–8 lanes @ 1.22m each); Long Jump pit: 9m × 2.75m',
    markingGuide: 'Set two parallel 84.39m straights separated by 73m (2 × 36.5m radius). Scribe concentric 1.22m lanes and stagger 200m/400m starts.',
    markingSteps: [
      'Establish the central rectangle of 84.39m × 73m across your open field and mark the two curve centers 36.5m inward along each 73m end.',
      'Use a 36.5m radius cord from each center point to scribe the inner track border (kerb line = 36.8m running line, total 400m).',
      'Add 6 or 8 concentric lanes spaced at 1.22m width around the oval.',
      'Mark the main 100m home straight finish line and extend back 100m for the 100m start.',
      'Mark 200m and 400m staggered lane starts and 30m relay exchange zones.',
      'Dig and level the Long Jump sand pit (9m × 2.75m) with a 40m runway and take-off board 1m–3m from the sand.'
    ],
    markingMaterials: ['100m Tape Measure', 'Long Steel Wire / Non-stretch Cord (50m)', 'Pegs & Hammer', '3–4 Bags Agricultural Lime', 'Marking Wheel', 'White Sand (for Jump Pit)'],
    diagramType: 'athletics',
    skills: ['Crouch Block Start', 'Max Sprint Mechanics', 'Relay Baton Exchange', 'Pacing & Stamina', 'Long Jump Take-Off', 'Shot Put Glide Technique'],
    positions: ['100m/200m Sprinter', '400m Runner', '800m/1500m Middle Distance', '3000m Distance', 'Relay Specialist', 'Jumper (LJ/HJ)', 'Thrower (Shot/Discus/Javelin)'],
    links: [
      { title: 'Sprint Start & Relay Baton Exchange (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=track+sprint+start+relay+baton+drills+shorts', type: 'youtube_short' },
      { title: 'World Athletics Track & Field Rules', url: 'https://www.google.com/search?q=World+Athletics+400m+track+stagger+rules', type: 'google_link' }
    ]
  },
  {
    id: 'tennis',
    name: 'Lawn Tennis',
    category: 'Racket & Bat',
    rulesSummary:
      'Played as Singles or Doubles. Scoring: Love, 15, 30, 40, Game (Deuce at 40-40 requires 2 consecutive points). Best of 3 sets (6 games per set, tiebreak at 6-6). Serve diagonally from behind the baseline into the opposite service box; ball may bounce at most once.',
    teamSize: 'Singles (1) / Doubles (2)',
    equipmentList: ['Junior/Standard Tennis Rackets', 'Pressurized Tennis Balls', 'Tennis Net & Centre Strap', 'Court Sweeper', 'Cones'],
    fieldDimensions: '23.77m length × 8.23m (Singles) or 10.97m (Doubles) width; Service line 6.4m from net; Net height 0.914m at center',
    markingGuide: 'Mark outer 23.77m × 10.97m doubles court, inset 1.37m singles tramlines, and service boxes 6.4m from the net line.',
    markingSteps: [
      'Square the 23.77m × 10.97m doubles rectangle (diagonal = 26.18m).',
      'Mark parallel singles sidelines 1.37m inside each doubles sideline.',
      'Mark the net line across the middle at 11.885m.',
      'Measure 6.4m on either side of the net line to mark the service lines between the singles sidelines.',
      'Connect the two service lines down the middle with the centre service line and add 10cm centre marks on baselines.'
    ],
    markingMaterials: ['30m Tape Measure', 'Chalk / Acrylic Court Paint', 'String Line', 'Tennis Net & Posts'],
    diagramType: 'tennis',
    skills: ['Forehand Groundstroke', 'Backhand Drive', 'Overarm Serve', 'Net Volley', 'Split-Step Footwork', 'Rally Consistency'],
    positions: ['Singles Player', 'Doubles Net Player', 'Doubles Baseline Player'],
    links: [
      { title: 'Tennis Forehand & Serve Basics (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=tennis+forehand+serve+basics+shorts', type: 'youtube_short' },
      { title: 'ITF Rules of Tennis', url: 'https://www.google.com/search?q=ITF+rules+of+tennis+court+dimensions', type: 'google_link' }
    ]
  },
  {
    id: 'table_tennis',
    name: 'Table Tennis',
    category: 'Racket & Bat',
    rulesSummary:
      'Singles or Doubles played to 11 points per game (best of 5 games, 2-point margin). Serve rotates every 2 points; server must toss ball vertically at least 16cm and strike behind endline so it bounces once on server side then once on receiver side.',
    teamSize: 'Singles (1) / Doubles (2)',
    equipmentList: ['ITTF Table Tennis Tables', 'Table Nets & Clamps', 'Paddles / Bats', '40mm 3-Star Balls', 'Score Flipper'],
    fieldDimensions: 'Table: 2.74m length × 1.525m width × 0.76m height; Net height: 15.25cm; Minimum play room: 9m × 5m',
    markingGuide: 'Ensure playing hall/room allows at least 9m × 5m per table with non-slip floor and 2mm white sidelines/centre line.',
    markingSteps: [
      'Verify table height is 0.76m above floor and playing surface is level.',
      'Check white edge lines (2cm wide) and 3mm centre line dividing table for doubles.',
      'Attach net assembly so net top sits exactly 15.25cm above table and overhangs 15.25cm on each side.',
      'Mark 9m × 5m barrier perimeter around the table to give players safe run-back space.'
    ],
    markingMaterials: ['5m Tape Measure', 'Spirit Level', 'White Floor Tape (for court area)', 'Net Gauge (15.25cm)'],
    diagramType: 'table_tennis',
    skills: ['Shakehand/Penhold Grip', 'Forehand Topspin', 'Backhand Push', 'Short & Spin Serve', 'Footwork & Recovery', 'Smash Finishing'],
    positions: ['Singles Specialist', 'Doubles Partner A', 'Doubles Partner B'],
    links: [
      { title: 'Table Tennis Topspin & Serve Spin (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=table+tennis+serve+topspin+drills+shorts', type: 'youtube_short' },
      { title: 'ITTF Table Tennis Official Rules', url: 'https://www.google.com/search?q=ITF+table+tennis+rules+service+scoring', type: 'google_link' }
    ]
  },
  {
    id: 'badminton',
    name: 'Badminton',
    category: 'Racket & Bat',
    rulesSummary:
      'Rally-point scoring to 21 points (best of 3 games; 2-point lead up to 30). Shuttlecock must be hit below waist on serve and land diagonally inside opponent service court. Singles court is long and narrow; Doubles is short and wide on serve, full width in rally.',
    teamSize: 'Singles (1) / Doubles (2)',
    equipmentList: ['Badminton Rackets', 'Feather/Nylon Shuttlecocks', 'Badminton Net & Poles (1.55m)', 'Court Tape / Paint'],
    fieldDimensions: '13.4m length × 6.1m (Doubles) or 5.18m (Singles) width; Net height: 1.55m at posts, 1.524m at center',
    markingGuide: 'Mark 13.4m × 6.1m outer court, 0.46m side tramlines, 1.98m short service lines from net, and 0.76m doubles back service lines.',
    markingSteps: [
      'Measure and tape/paint the 13.4m × 6.1m rectangle (diagonal = 14.72m).',
      'Mark the net line at 6.7m.',
      'Measure 1.98m from the net line on both sides to mark the short service lines.',
      'Measure 0.76m inward from both baselines for the doubles long service lines.',
      'Mark singles sidelines 0.46m inside the outer doubles sidelines and draw the centre line between short service line and baseline.'
    ],
    markingMaterials: ['20m Tape Measure', '40mm White/Yellow Floor Tape or Paint', 'Net Poles', 'String Line'],
    diagramType: 'badminton',
    skills: ['Overhead Clear', 'Drop Shot', 'Smash Power', 'Low & High Serve', 'Net Kill & Lift', '6-Corner Footwork'],
    positions: ['Singles Player', 'Doubles Front Attacker', 'Doubles Rear Smasher'],
    links: [
      { title: 'Badminton Smash & Footwork (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=badminton+smash+footwork+drills+shorts', type: 'youtube_short' },
      { title: 'BWF Badminton Rules & Court Lines', url: 'https://www.google.com/search?q=BWF+badminton+rules+singles+doubles+lines', type: 'google_link' }
    ]
  },
  {
    id: 'cricket',
    name: 'Cricket',
    category: 'Racket & Bat',
    rulesSummary:
      'Two teams of 11 players (JSS formats: 15 or 20 overs per innings). Bowler delivers 6 legal balls per over toward 3 stumps with bails. Batters score runs by crossing pitches or hitting boundaries (4 runs if bouncing, 6 runs on the full).',
    teamSize: '11 a-side (Squad of 15)',
    equipmentList: ['Junior Cricket Bats (Size 5/6)', 'Leather/Hard Tennis Cricket Balls', '2 Sets of Stumps & Bails', 'Batting Pads, Gloves & Helmets', 'Boundary Cones'],
    fieldDimensions: '20.12m (22 yards) pitch length × 3.05m width; JSS boundary radius: 45m–55m from pitch center; 30-yard (27.43m) inner circle',
    markingGuide: 'Mark the 20.12m × 3.05m central pitch strip with bowling, popping (1.22m in front), and return creases, plus 27.43m fielding circle and 50m boundary.',
    markingSteps: [
      'Select a level central strip and mark two bowling creases 20.12m apart (2.64m wide).',
      'Mark each popping crease 1.22m in front of the bowling crease, extending at least 1.83m on either side of center.',
      'Mark return creases perpendicular from the bowling crease ends back 1.22m.',
      'Use a 27.43m rope from each middle stump to mark the two semicircles joined by parallel lines for the 30-yard fielding circle.',
      'Place boundary cones/rope 45m–55m from the pitch center around the oval.'
    ],
    markingMaterials: ['50m Tape Measure', 'Wooden Pegs & Twine', 'White Chalk/Lime', '27.43m Circle Cord', '30 Boundary Markers/Cones'],
    diagramType: 'cricket',
    skills: ['Straight Drive & Defence', 'Pull & Cut Shots', 'Line & Length Bowling', 'Ground Fielding & Pick-up', 'High Catching', 'Wicketkeeping'],
    positions: ['Opening Batter', 'Middle-Order Batter', 'All-Rounder', 'Fast/Medium Bowler', 'Spin Bowler', 'Wicketkeeper'],
    links: [
      { title: 'Cricket Batting Stance & Bowling Action (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=cricket+batting+bowling+basics+shorts', type: 'youtube_short' },
      { title: 'MCC Laws of Cricket Summary', url: 'https://www.google.com/search?q=cricket+rules+creases+dismissals+for+schools', type: 'google_link' }
    ]
  },
  {
    id: 'swimming',
    name: 'Swimming',
    category: 'Aquatics & Board',
    rulesSummary:
      'Individual strokes (Freestyle, Backstroke, Breaststroke, Butterfly), Individual Medley, and Relays (4×25m or 4×50m). Swimmers must start on whistle/horn, touch wall properly on turns (two-hand simultaneous touch for Breaststroke and Butterfly), and remain in assigned lane.',
    teamSize: 'Individual & 4-Swimmer Relays',
    equipmentList: ['Kickboards', 'Pull Buoys', 'Lane Ropes & Floats', 'Backstroke Flags', 'Stopwatches', 'Lifebuoy & Rescue Pole', 'Goggles & Swim Caps'],
    fieldDimensions: '25m (Short Course) or 50m length × 12.5m–21m width; 6–8 lanes @ 2.5m each; Min depth 1.2m–2.0m',
    markingGuide: 'Verify 25m lane ropes, T-marks on pool bottom 2m from each wall, and overhead backstroke flags 5m from each end wall.',
    markingSteps: [
      'Inspect pool deck for slip hazards and verify minimum water depth markers are clearly painted on coping.',
      'Install floating lane ropes spaced 2.5m apart anchored firmly at each end wall.',
      'Check dark bottom lane T-lines centered in each lane, stopping 2m before end walls.',
      'String backstroke turn flags 1.8m–2.5m above water exactly 5m from both end walls.',
      'Position life-saving equipment and first aid station visibly on pool deck.'
    ],
    markingMaterials: ['Lane Ropes & Tensioners', 'Backstroke Flag Poles & Pennants', 'Starting Blocks', 'Depth Sign Markers', 'Lifesaving Ring & Pole'],
    diagramType: 'swimming',
    skills: ['Freestyle Breathing & Catch', 'Backstroke Body Roll', 'Breaststroke Timing', 'Butterfly Undulation', 'Dive Start & Streamline', 'Flip & Open Turns'],
    positions: ['Freestyle Sprinter', 'Backstroke Specialist', 'Breaststroke Specialist', 'Butterfly Specialist', 'Medley Swimmer', 'Relay Anchor'],
    links: [
      { title: 'Freestyle Breathing & Streamline Push (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=swimming+freestyle+breathing+streamline+shorts', type: 'youtube_short' },
      { title: 'World Aquatics Swimming Rules', url: 'https://www.google.com/search?q=swimming+stroke+rules+turns+schools', type: 'google_link' }
    ]
  },
  {
    id: 'chess',
    name: 'Chess',
    category: 'Aquatics & Board',
    rulesSummary:
      'Played on an 8×8 checkered board (64 squares; white square on right-hand corner). Standard school tournament time control: 25+5 or 30 mins per player using chess clocks. Touch-move rule applies; castling, en passant, and pawn promotion are standard.',
    teamSize: 'Individual / 4-Board School Team',
    equipmentList: ['Staunton Tournament Chess Sets', 'Digital Chess Clocks', 'Notation Scoresheets & Pens', 'Tournament Pairing Sheets'],
    fieldDimensions: 'Board: 8×8 squares (50mm–55mm square size); Table spacing: 1.2m width × 0.8m depth per board',
    markingGuide: 'Arrange boards with white square at each player’s right hand (h1/a8), chess clock on Black’s right (or preference), and 1.2m spacing per table.',
    markingSteps: [
      'Arrange classroom/hall tables in neat rows with 1.5m walking aisles for arbiters.',
      'Place each board so the bottom-right corner square (h1 for White) is light-colored.',
      'Set pieces accurately: Queen on her own color (White Queen on d1, Black Queen on d8).',
      'Position digital clocks on the right side of the Black player and test increment settings.',
      'Place board number cards (Board 1 to Board 4) clearly on each table.'
    ],
    markingMaterials: ['Tournament Boards & Pieces', 'Chess Clocks', 'Table Number Cards', 'Scoresheets & Pens'],
    diagramType: 'chess_draughts',
    skills: ['Opening Principles', 'Tactical Forks & Pins', 'King Safety & Castling', 'Endgame Pawn Promotion', 'Time Management', 'Algebraic Notation'],
    positions: ['Board 1 (Captain)', 'Board 2', 'Board 3', 'Board 4', 'Reserve'],
    links: [
      { title: 'Chess Opening Principles & Tactics (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=chess+opening+principles+tactics+shorts', type: 'youtube_short' },
      { title: 'FIDE Laws of Chess', url: 'https://www.google.com/search?q=FIDE+laws+of+chess+school+tournaments', type: 'google_link' }
    ]
  },
  {
    id: 'draughts',
    name: 'Draughts (Checkers)',
    category: 'Aquatics & Board',
    rulesSummary:
      'Played on an 8×8 (64-square) or 10×10 (100-square international) board using dark squares only. Men move diagonally forward 1 square and capture by jumping over opponent pieces; capturing is mandatory when available. Reaching the back rank crowns a King.',
    teamSize: 'Individual / 4-Board Team',
    equipmentList: ['Draughts Boards (8×8 & 10×10)', '12 or 20 Pieces per Side', 'Game Clocks', 'Match Recording Cards'],
    fieldDimensions: '8×8 or 10×10 checkered board (45cm × 45cm); Dark corner on player’s left (8×8 English) or dark diagonal setup',
    markingGuide: 'Set up 12 pieces per side on dark squares of first 3 rows (8×8) or 20 pieces on first 4 rows (10×10) with clear table numbering.',
    markingSteps: [
      'Set tables in quiet pairs with 1.2m spacing between adjacent boards.',
      'Orient 8×8 boards so the bottom-left square is dark (double-corner on right).',
      'Place 12 dark pieces and 12 light pieces on dark squares only across the first three ranks.',
      'Provide clocks for timed KSSSA/indoor rounds and brief players on mandatory capture rules.'
    ],
    markingMaterials: ['Draughts Boards & Counters', 'Timers/Clocks', 'Match Result Slips'],
    diagramType: 'chess_draughts',
    skills: ['Centre Control', 'Mandatory Capture Calculation', 'Multi-Jump Combinations', 'King Endgame Trap', 'Tempo & Opposition'],
    positions: ['Board 1', 'Board 2', 'Board 3', 'Board 4'],
    links: [
      { title: 'Draughts / Checkers Strategy & Traps (YouTube Shorts)', url: 'https://www.youtube.com/results?search_query=draughts+checkers+strategy+traps+shorts', type: 'youtube_short' },
      { title: 'FMJD Draughts Rules Guide', url: 'https://www.google.com/search?q=draughts+checkers+official+rules+mandatory+capture', type: 'google_link' }
    ]
  }
];

export function createDefaultDatabase(): AppDatabase {
  return {
    settings: {
      schoolName: 'Mwangaza Junior Secondary School',
      county: 'Kiambu County',
      subCounty: 'Ruiru Sub-County',
      currentTerm: 'Term 2',
      academicYear: 2026,
      motto: 'Discipline, Fitness & Excellence',
    },
    users: [
      {
        id: 'admin-1',
        role: 'admin',
        name: 'Mr. David Kamau',
        phone: '+254 712 340 811',
        email: 'd.kamau@mwangazajss.sc.ke',
        tscNumber: 'TSC-482910',
        sportsCoached: DEFAULT_SPORTS.map((s) => s.id),
        qualifications: 'B.Ed (Physical Education & Sports), KSSSA National Referee',
        username: 'admin',
        password: 'password123',
        createdAt: '2026-01-10',
      },
      {
        id: 'coach-1',
        role: 'coach',
        name: 'Coach Grace Wanjiku',
        phone: '+254 723 891 402',
        email: 'g.wanjiku@mwangazajss.sc.ke',
        tscNumber: 'TSC-591024',
        sportsCoached: ['netball', 'volleyball', 'athletics'],
        qualifications: 'KSSSA Netball Level II, World Athletics Kids Coach',
        username: 'g.wanjiku',
        password: 'Simba#4021',
        createdAt: '2026-01-14',
      },
      {
        id: 'coach-2',
        role: 'coach',
        name: 'Coach Brian Ochieng',
        phone: '+254 734 510 298',
        email: 'b.ochieng@mwangazajss.sc.ke',
        tscNumber: 'TSC-604412',
        sportsCoached: ['football', 'rugby', 'basketball'],
        qualifications: 'CAF D Coaching License, World Rugby Level 1',
        username: 'b.ochieng',
        password: 'Twiga#7194',
        createdAt: '2026-01-15',
      },
    ],
    sports: DEFAULT_SPORTS,
    students: [
      { id: 'stu-1', admissionNo: 'JSS/24/014', name: 'Kevin Mwangi Njoroge', studentClass: 'Grade 9 East', gender: 'Boys', dob: '2011-03-14', guardianContact: '0722 418 903', medicalNotes: 'None', sportsJoined: ['football', 'athletics'] },
      { id: 'stu-2', admissionNo: 'JSS/24/027', name: 'Faith Akinyi Otieno', studentClass: 'Grade 9 West', gender: 'Girls', dob: '2011-07-22', guardianContact: '0711 590 231', medicalNotes: 'Mild asthma (carries inhaler)', sportsJoined: ['netball', 'athletics'] },
      { id: 'stu-3', admissionNo: 'JSS/24/031', name: 'Dennis Kiprop Koech', studentClass: 'Grade 9 East', gender: 'Boys', dob: '2011-05-09', guardianContact: '0720 884 112', medicalNotes: 'None', sportsJoined: ['athletics', 'football'] },
      { id: 'stu-4', admissionNo: 'JSS/24/042', name: 'Mercy Chebet Mutai', studentClass: 'Grade 8 North', gender: 'Girls', dob: '2012-01-18', guardianContact: '0733 219 450', medicalNotes: 'None', sportsJoined: ['volleyball', 'netball'] },
      { id: 'stu-5', admissionNo: 'JSS/24/055', name: 'Samuel Mutua Musyoka', studentClass: 'Grade 8 East', gender: 'Boys', dob: '2012-09-02', guardianContact: '0714 602 778', medicalNotes: 'None', sportsJoined: ['football', 'rugby'] },
      { id: 'stu-6', admissionNo: 'JSS/24/063', name: 'Esther Muthoni Kariuki', studentClass: 'Grade 8 West', gender: 'Girls', dob: '2012-04-28', guardianContact: '0728 331 904', medicalNotes: 'None', sportsJoined: ['netball', 'chess'] },
      { id: 'stu-7', admissionNo: 'JSS/25/008', name: 'Victor Omondi Onyango', studentClass: 'Grade 7 East', gender: 'Boys', dob: '2013-02-11', guardianContact: '0719 774 320', medicalNotes: 'None', sportsJoined: ['football', 'basketball'] },
      { id: 'stu-8', admissionNo: 'JSS/25/015', name: 'Amina Hassan Mohamed', studentClass: 'Grade 7 North', gender: 'Girls', dob: '2013-06-19', guardianContact: '0721 905 642', medicalNotes: 'None', sportsJoined: ['volleyball', 'badminton'] },
      { id: 'stu-9', admissionNo: 'JSS/24/071', name: 'Emmanuel Barasa Wekesa', studentClass: 'Grade 9 South', gender: 'Boys', dob: '2011-11-30', guardianContact: '0726 440 819', medicalNotes: 'Cleared', sportsJoined: ['rugby', 'football'] },
      { id: 'stu-10', admissionNo: 'JSS/24/084', name: 'Joy Wambui Gathoni', studentClass: 'Grade 9 North', gender: 'Girls', dob: '2011-08-12', guardianContact: '0715 382 107', medicalNotes: 'None', sportsJoined: ['netball', 'volleyball'] },
      { id: 'stu-11', admissionNo: 'JSS/25/023', name: 'Ian Kipchoge Tanui', studentClass: 'Grade 7 West', gender: 'Boys', dob: '2013-04-05', guardianContact: '0724 198 553', medicalNotes: 'None', sportsJoined: ['athletics', 'table_tennis'] },
      { id: 'stu-12', admissionNo: 'JSS/24/091', name: 'Sharon Moraa Nyaboke', studentClass: 'Grade 8 South', gender: 'Girls', dob: '2012-02-24', guardianContact: '0710 649 381', medicalNotes: 'Previous ankle sprain (tape advised)', sportsJoined: ['netball', 'handball'] },
      { id: 'stu-13', admissionNo: 'JSS/24/095', name: 'Collins Odhiambo Okoth', studentClass: 'Grade 8 East', gender: 'Boys', dob: '2012-07-17', guardianContact: '0729 512 800', medicalNotes: 'None', sportsJoined: ['football', 'hockey'] },
      { id: 'stu-14', admissionNo: 'JSS/25/031', name: 'Beatrice Njeri Maina', studentClass: 'Grade 7 South', gender: 'Girls', dob: '2013-09-09', guardianContact: '0718 220 944', medicalNotes: 'None', sportsJoined: ['volleyball', 'netball'] },
      { id: 'stu-15', admissionNo: 'JSS/24/102', name: 'Daniel Karanja Kimani', studentClass: 'Grade 9 West', gender: 'Boys', dob: '2011-04-03', guardianContact: '0722 901 334', medicalNotes: 'None', sportsJoined: ['football', 'chess'] },
      { id: 'stu-16', admissionNo: 'JSS/25/044', name: 'Grace Nekesa Wafula', studentClass: 'Grade 8 North', gender: 'Girls', dob: '2012-10-15', guardianContact: '0716 473 210', medicalNotes: 'None', sportsJoined: ['athletics', 'volleyball'] },
      { id: 'stu-17', admissionNo: 'JSS/24/110', name: 'Brian Cheruiyot Bett', studentClass: 'Grade 9 South', gender: 'Boys', dob: '2011-06-21', guardianContact: '0727 812 005', medicalNotes: 'None', sportsJoined: ['football', 'athletics'] },
      { id: 'stu-18', admissionNo: 'JSS/25/052', name: 'Lydia Kathambi Mutegi', studentClass: 'Grade 7 East', gender: 'Girls', dob: '2013-01-29', guardianContact: '0713 940 612', medicalNotes: 'None', sportsJoined: ['netball', 'swimming'] },
    ],
    teams: [
      {
        id: 'team-1',
        name: 'Mwangaza U15 Boys Football',
        sportId: 'football',
        ageGroup: 'U15',
        gender: 'Boys',
        coachId: 'coach-2',
        captainId: 'stu-1',
        players: [
          { studentId: 'stu-15', position: 'Goalkeeper (GK)', jerseyNo: '1' },
          { studentId: 'stu-1', position: 'Central Midfielder (CM)', jerseyNo: '8' },
          { studentId: 'stu-3', position: 'Striker (ST)', jerseyNo: '9' },
          { studentId: 'stu-5', position: 'Centre Back (CB)', jerseyNo: '4' },
          { studentId: 'stu-9', position: 'Right Back (RB)', jerseyNo: '2' },
          { studentId: 'stu-13', position: 'Left Winger (LW)', jerseyNo: '11' },
          { studentId: 'stu-17', position: 'Defensive Midfielder (CDM)', jerseyNo: '6' },
          { studentId: 'stu-7', position: 'Right Winger (RW)', jerseyNo: '7' },
        ],
      },
      {
        id: 'team-2',
        name: 'Mwangaza U15 Girls Netball',
        sportId: 'netball',
        ageGroup: 'U15',
        gender: 'Girls',
        coachId: 'coach-1',
        captainId: 'stu-2',
        players: [
          { studentId: 'stu-2', position: 'Goal Shooter (GS)', jerseyNo: 'GS' },
          { studentId: 'stu-10', position: 'Goal Attack (GA)', jerseyNo: 'GA' },
          { studentId: 'stu-6', position: 'Centre (C)', jerseyNo: 'C' },
          { studentId: 'stu-4', position: 'Wing Attack (WA)', jerseyNo: 'WA' },
          { studentId: 'stu-12', position: 'Goal Defence (GD)', jerseyNo: 'GD' },
          { studentId: 'stu-14', position: 'Wing Defence (WD)', jerseyNo: 'WD' },
          { studentId: 'stu-18', position: 'Goal Keeper (GK)', jerseyNo: 'GK' },
        ],
      },
      {
        id: 'team-3',
        name: 'Mwangaza U15 Girls Volleyball',
        sportId: 'volleyball',
        ageGroup: 'U15',
        gender: 'Girls',
        coachId: 'coach-1',
        captainId: 'stu-4',
        players: [
          { studentId: 'stu-4', position: 'Setter (S)', jerseyNo: '5' },
          { studentId: 'stu-10', position: 'Outside Hitter (OH)', jerseyNo: '10' },
          { studentId: 'stu-8', position: 'Middle Blocker (MB)', jerseyNo: '3' },
          { studentId: 'stu-14', position: 'Opposite Hitter (OPP)', jerseyNo: '7' },
          { studentId: 'stu-16', position: 'Libero (L)', jerseyNo: '1' },
        ],
      },
      {
        id: 'team-4',
        name: 'Mwangaza Athletics Track Squad',
        sportId: 'athletics',
        ageGroup: 'Open JSS',
        gender: 'Mixed',
        coachId: 'coach-1',
        captainId: 'stu-3',
        players: [
          { studentId: 'stu-3', position: '100m/200m Sprinter', jerseyNo: '101' },
          { studentId: 'stu-1', position: '400m Runner', jerseyNo: '102' },
          { studentId: 'stu-2', position: '800m/1500m Middle Distance', jerseyNo: '103' },
          { studentId: 'stu-11', position: '3000m Distance', jerseyNo: '104' },
          { studentId: 'stu-16', position: 'Relay Specialist', jerseyNo: '105' },
          { studentId: 'stu-17', position: 'Jumper (LJ/HJ)', jerseyNo: '106' },
        ],
      },
    ],
    skillAssessments: [
      {
        id: 'sk-1',
        studentId: 'stu-1',
        sportId: 'football',
        term: 'Term 1',
        year: 2026,
        date: '2026-03-12',
        ratings: { 'Ball Control': 4, 'Short & Long Passing': 4, 'Dribbling & Turns': 3, 'Shooting Accuracy': 4, 'Tackling & Marking': 3, 'Game Positioning': 4 },
        notes: 'Strong box-to-box work rate.',
      },
      {
        id: 'sk-2',
        studentId: 'stu-1',
        sportId: 'football',
        term: 'Term 2',
        year: 2026,
        date: '2026-06-18',
        ratings: { 'Ball Control': 5, 'Short & Long Passing': 5, 'Dribbling & Turns': 4, 'Shooting Accuracy': 4, 'Tackling & Marking': 4, 'Game Positioning': 5 },
        notes: 'Captain material; improved weak-foot passing.',
      },
      {
        id: 'sk-3',
        studentId: 'stu-2',
        sportId: 'netball',
        term: 'Term 2',
        year: 2026,
        date: '2026-06-20',
        ratings: { 'Chest & Bounce Passing': 5, 'Footwork & Pivoting': 4, 'Shooting Accuracy': 5, 'Shadow Defending (0.9m)': 3, 'Dodging & Leading': 4, 'Intercepting': 4 },
        notes: '82% shooting conversion inside the D.',
      },
    ],
    fitnessRecords: [
      { id: 'fit-0a', studentId: 'stu-1', term: 'Term 2', year: 2025, date: '2025-06-14', sprint100m: 14.1, beepTest: 6.3, cooper12Min: 2180, pushUps: 20, sitUps: 27, flexibility: 21 },
      { id: 'fit-0b', studentId: 'stu-1', term: 'Term 3', year: 2025, date: '2025-10-18', sprint100m: 13.7, beepTest: 6.8, cooper12Min: 2310, pushUps: 23, sitUps: 31, flexibility: 23 },
      { id: 'fit-1', studentId: 'stu-1', term: 'Term 1', year: 2026, date: '2026-02-10', sprint100m: 13.4, beepTest: 7.2, cooper12Min: 2450, pushUps: 26, sitUps: 34, flexibility: 24 },
      { id: 'fit-2', studentId: 'stu-1', term: 'Term 2', year: 2026, date: '2026-05-22', sprint100m: 12.9, beepTest: 8.1, cooper12Min: 2680, pushUps: 32, sitUps: 40, flexibility: 27 },
      { id: 'fit-0c', studentId: 'stu-2', term: 'Term 2', year: 2025, date: '2025-06-14', sprint100m: 15.2, beepTest: 5.6, cooper12Min: 1920, pushUps: 13, sitUps: 22, flexibility: 26 },
      { id: 'fit-0d', studentId: 'stu-2', term: 'Term 3', year: 2025, date: '2025-10-18', sprint100m: 14.8, beepTest: 6.0, cooper12Min: 2040, pushUps: 15, sitUps: 25, flexibility: 28 },
      { id: 'fit-3', studentId: 'stu-2', term: 'Term 1', year: 2026, date: '2026-02-10', sprint100m: 14.5, beepTest: 6.4, cooper12Min: 2150, pushUps: 18, sitUps: 28, flexibility: 30 },
      { id: 'fit-4', studentId: 'stu-2', term: 'Term 2', year: 2026, date: '2026-05-22', sprint100m: 14.1, beepTest: 7.0, cooper12Min: 2320, pushUps: 22, sitUps: 33, flexibility: 33 },
      { id: 'fit-0e', studentId: 'stu-3', term: 'Term 2', year: 2025, date: '2025-06-14', sprint100m: 13.3, beepTest: 7.6, cooper12Min: 2540, pushUps: 24, sitUps: 32, flexibility: 22 },
      { id: 'fit-0f', studentId: 'stu-3', term: 'Term 3', year: 2025, date: '2025-10-18', sprint100m: 12.9, beepTest: 8.1, cooper12Min: 2690, pushUps: 27, sitUps: 35, flexibility: 24 },
      { id: 'fit-5', studentId: 'stu-3', term: 'Term 1', year: 2026, date: '2026-02-10', sprint100m: 12.6, beepTest: 8.5, cooper12Min: 2800, pushUps: 30, sitUps: 38, flexibility: 25 },
      { id: 'fit-6', studentId: 'stu-3', term: 'Term 2', year: 2026, date: '2026-05-22', sprint100m: 12.2, beepTest: 9.2, cooper12Min: 2950, pushUps: 35, sitUps: 43, flexibility: 28 },
      { id: 'fit-7', studentId: 'stu-4', term: 'Term 1', year: 2026, date: '2026-02-12', sprint100m: 14.9, beepTest: 6.1, cooper12Min: 2050, pushUps: 16, sitUps: 26, flexibility: 29 },
      { id: 'fit-8', studentId: 'stu-4', term: 'Term 2', year: 2026, date: '2026-05-23', sprint100m: 14.4, beepTest: 6.8, cooper12Min: 2210, pushUps: 20, sitUps: 31, flexibility: 31 },
      { id: 'fit-9', studentId: 'stu-5', term: 'Term 2', year: 2026, date: '2026-05-23', sprint100m: 13.6, beepTest: 7.6, cooper12Min: 2500, pushUps: 29, sitUps: 36, flexibility: 22 },
      { id: 'fit-10', studentId: 'stu-7', term: 'Term 2', year: 2026, date: '2026-05-23', sprint100m: 14.0, beepTest: 7.1, cooper12Min: 2350, pushUps: 24, sitUps: 32, flexibility: 25 },
    ],
    equipment: [
      { id: 'eq-1', sportId: 'football', item: 'Size 5 Match Footballs', quantity: 12, minStock: 6, condition: 'Good', storageLocation: 'Sports Store Rack A1', borrowedBy: '', returnDate: '' },
      { id: 'eq-2', sportId: 'football', item: 'Training Bibs (Yellow & Green)', quantity: 24, minStock: 14, condition: 'Good', storageLocation: 'Sports Store Bin B2', borrowedBy: 'Coach Brian Ochieng', returnDate: '2026-11-30' },
      { id: 'eq-3', sportId: 'netball', item: 'Size 5 Netballs', quantity: 3, minStock: 5, condition: 'Fair', storageLocation: 'Sports Store Rack A2', borrowedBy: '', returnDate: '' },
      { id: 'eq-4', sportId: 'netball', item: 'Netball Position Bib Sets', quantity: 2, minStock: 2, condition: 'Good', storageLocation: 'Sports Store Bin B3', borrowedBy: 'Coach Grace Wanjiku', returnDate: '2026-11-29' },
      { id: 'eq-5', sportId: 'volleyball', item: 'Official Volleyballs', quantity: 8, minStock: 5, condition: 'New', storageLocation: 'Sports Store Rack A3', borrowedBy: '', returnDate: '' },
      { id: 'eq-6', sportId: 'athletics', item: 'Aluminium Relay Batons', quantity: 4, minStock: 8, condition: 'Fair', storageLocation: 'Athletics Cupboard C1', borrowedBy: '', returnDate: '' },
      { id: 'eq-7', sportId: 'athletics', item: 'Digital Stopwatches', quantity: 2, minStock: 4, condition: 'Needs Repair', storageLocation: 'Sports Master Drawer', borrowedBy: '', returnDate: '' },
      { id: 'eq-8', sportId: 'general', item: 'Pitch Marking Lime (25kg Bags)', quantity: 3, minStock: 2, condition: 'Good', storageLocation: 'Groundsman Shed', borrowedBy: '', returnDate: '' },
      { id: 'eq-9', sportId: 'general', item: 'Field First Aid Trauma Kits', quantity: 2, minStock: 3, condition: 'Good', storageLocation: 'Sports Office Shelf 1', borrowedBy: '', returnDate: '' },
      { id: 'eq-10', sportId: 'chess', item: 'Staunton Chess Sets & Boards', quantity: 10, minStock: 6, condition: 'New', storageLocation: 'Indoor Games Cabinet', borrowedBy: '', returnDate: '' },
    ],
    fixtures: [
      {
        id: 'fix-1',
        title: 'Ruiru Sub-County JSS League',
        sportId: 'football',
        teamId: 'team-1',
        date: '2026-12-03',
        time: '14:30',
        opponent: 'Thika Road JSS',
        venue: 'Mwangaza School Main Pitch',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ruiru+Stadium+Kiambu+Kenya',
        status: 'Upcoming',
        homeScore: null,
        opponentScore: null,
        notes: 'Arrive at 1:45 PM for warm-up and student ID check.',
      },
      {
        id: 'fix-2',
        title: 'Inter-School Friendly Invitational',
        sportId: 'netball',
        teamId: 'team-2',
        date: '2026-12-05',
        time: '10:00',
        opponent: 'Kiambu Township JSS',
        venue: 'Kiambu Township Courts',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kiambu+Township+Primary+School',
        status: 'Upcoming',
        homeScore: null,
        opponentScore: null,
        notes: 'School bus departs at 8:30 AM.',
      },
      {
        id: 'fix-3',
        title: 'Ruiru Zonal Volleyball Qualifier',
        sportId: 'volleyball',
        teamId: 'team-3',
        date: '2026-12-08',
        time: '11:30',
        opponent: 'Membley Junior School',
        venue: 'Ruiru Municipal Grounds',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ruiru+Sports+Club+Kenya',
        status: 'Upcoming',
        homeScore: null,
        opponentScore: null,
      },
      {
        id: 'fix-4',
        title: 'Sub-County JSS Opening Round',
        sportId: 'football',
        teamId: 'team-1',
        date: '2026-11-12',
        time: '15:00',
        opponent: 'Kahawa Sukari JSS',
        venue: 'Mwangaza School Main Pitch',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kahawa+Sukari+Kenya',
        status: 'Completed',
        homeScore: 3,
        opponentScore: 1,
        notes: 'Dennis Koech scored twice; Kevin Mwangi 1 goal.',
      },
      {
        id: 'fix-5',
        title: 'Zonal Netball Challenge',
        sportId: 'netball',
        teamId: 'team-2',
        date: '2026-11-15',
        time: '10:30',
        opponent: 'Juja Preparatory JSS',
        venue: 'Mwangaza Netball Court',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Juja+Kenya',
        status: 'Completed',
        homeScore: 24,
        opponentScore: 19,
        notes: 'Strong second half defence by Sharon & Lydia.',
      },
      {
        id: 'fix-6',
        title: 'Zonal Volleyball Semi-Final',
        sportId: 'volleyball',
        teamId: 'team-3',
        date: '2026-11-19',
        time: '14:00',
        opponent: 'Githunguri Girls JSS',
        venue: 'Githunguri Stadium',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Githunguri+Stadium+Kiambu',
        status: 'Completed',
        homeScore: 2,
        opponentScore: 1,
        notes: 'Won 25-21, 22-25, 15-11.',
      },
    ],
  };
}
