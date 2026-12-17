# Tao

A pocket Nairobi CBD traffic simulation. Matatus chase passengers and wait to fill up, bodas squeeze through every gap, and people cross wherever they like. Break something and watch the city work around it.

It's a single HTML file with no build step and no dependencies. Open `index.html` in a browser and the city is already running.

## What's in the city

- **Matatus** run numbered routes: 46 to Kawangware, 111 to Ngong, 237 to Thika and more. Each one drives in from its estate, drops commuters at its stage, then waits while touts fill it with people heading its way. Then it leaves town by the road to its estate. Traffic piles up behind dwelling matatus. Each one has a nickname, a Sacco and a soundtrack, and the loud ones drive faster and run more red lights.
- **Stage queues** are split by route, so one route can have a long queue while another is empty. Saccos send new vehicles where the crowds are.
- **Boda bodas** squeeze along the kerb past everything except other bodas, and run red lights almost half the time.
- **Private cars** mostly behave.
- **Pedestrians** walk the sidewalks, queue at stages and jaywalk mid-block.
- **Nganyas**, the loud matatus, wear neon roof art and a spoiler. Plain 14-seaters carry a roof rack. After dark, traffic leaves headlight beams and tail-light trails.
- **Kanjo** (county askaris) chase matatus that run reds, overload or hog a stage, and pull them over. Some matatus flee.
- **Three rival Saccos** set their own fares and undercut each other when passengers are scarce. Riders only compare Saccos that run their route. Each person decides once per matatu, so an overpriced matatu leaves half empty, and even a route one Sacco has to itself can't charge whatever it likes.

Uhuru Highway is a dual carriageway, with two lanes each way, bigger junctions and faster traffic. Through traffic uses it to get around the CBD.

Traffic keeps left. Drivers route around jams with live congestion costs, queues spill back through junctions, and real gridlock can happen. Drivers stuck for 40 seconds give up and leave.

## Controls

| Tool | What your tap does |
| --- | --- |
| Follow | Tap a vehicle to see what it's doing, where it's going and who's on board. |
| Break down | Tap a lane to stall a vehicle. Tap a broken-down vehicle to tow it. |
| Build road | Tap a junction, then a neighbour (diagonals too), to fill a gap or add a bypass. |
| Close road | Tap a road to close or reopen it. |
| One way | Tap a road to make it one way, tap again to flip it, and once more to make it two-way. |
| Matatu lane | Tap a road to keep it for matatus (and kanjo), or tap again to open it to everyone. |
| Footbridge | Tap a road to put a footbridge over it, or tap again to take it down. |
| Light timing | Tap a junction with lights to give east–west a longer green, then north–south, then back to even. |
| Move stage | Tap Kencom, Ambassadeur or Odeon to move it out to a terminus at the edge of town. Tap it again to bring it back. |
| BRT line | Tap Moi Avenue to turn the whole of it into a BRT line. Tap it again to give it back to everyone. |
| Expressway | Tap Uhuru Highway to open a toll expressway above it at KSh 100. Tap again for KSh 300, again for KSh 600, and once more to close it. |

On a **one-way road** both lanes go the same way. Drivers pull out to overtake slow traffic, breakdowns and matatus loading at a stage, while matatus heading for the stage keep to the kerb. You lose a direction, though, so traffic that used to go the other way has to go around. **Matatu lanes** are painted red, like Nairobi's bus lanes. Matatus get a clear run, and cars and bodas go around. Paint too many and the cars you push out end up jamming the junctions the matatus need. If a change leaves a junction that traffic can get into but not out of, you'll get a warning.

People on a road with a **footbridge** walk to the middle and cross above the traffic, so nobody stops for them there. Bridges help most where the crowds cross: near busy stages, and anywhere when jaywalking is high. **Light timing** gives one direction 70% of the cycle instead of half. A purple bar on the junction shows which way is favoured. Give the long green to the wrong street and the queue on the other one grows fast.

**Move stage** is Nairobi's old idea of banning matatus from the CBD. Kencom moves out to Fig Tree, Ambassadeur to the Bus Station and Odeon to Muthurwa. The queue walks out with it, the routes load at the terminus instead, and a faded sign marks the old spot. Fewer matatus dwell in the middle of town, but riders have to walk further: 30% fewer people turn up at a terminus, and the commuters dropped there walk back into town across the traffic. Railways and Machakos are already at the edge, so they stay where they are. A route that loads at two stages can end up crossing town to reach both termini.

**BRT line** is the bus rapid transit Nairobi has planned for years. Moi Avenue becomes a green busway from University Way to Haile Selassie Avenue, and nobody else drives on it. Four long buses run up and down it. Each one takes 90 people from Kencom and Ambassadeur, drops them at the end of the line and turns round. A stage moved out to Fig Tree or the Bus Station is on the line too. Cross traffic gets the green at every junction on Moi Avenue, except when a bus is coming through. The cars that used Moi Avenue have to find another way north or south, so Kimathi Street and Accra Road fill up.

The **Expressway** is an elevated toll road above Uhuru Highway, with a ramp at every junction on it. Cars heading at least two blocks along the highway can pay to go up, ride above the traffic and come down at their exit. Matatus and bodas aren't allowed on it. Its pillars stand in the inside lane each way, so the highway below loses half its room. The toll decides who pays: nine drivers in ten at KSh 100, about half at KSh 300 and one in five at KSh 600. Too cheap and so many cars pour off at the exits that they back up onto the deck. The end-of-day report counts the trips and the tolls.

**Keyboard:** focus the map, move the cursor with the arrow keys and press Enter or Space to tap. Escape closes popups.

**Events:** rain, rush hour, power cut, kanjo patrols and tow everything. Towing clears breakdowns and anything stuck for 15 seconds.

- **VIP motorcade:** a warning banner gives you 10 seconds. Then police shut a main road (Uhuru Highway, Kenyatta Avenue, Moi Avenue or Haile Selassie Avenue), traffic on it pulls over, and cross streets are held as the convoy passes. A breakdown on the route stops the convoy dead, and kanjo go looking for matatus to blame. Tap the breakdown, with any tool, to tow it.
- **Maandamano:** a march walks slowly down a few blocks of one street. Drivers divert through the side streets, anyone caught in it waits, and bodas get up on the pavement to creep past.
- **Flash floods:** while it rains, blocked drains flood the low junctions near River Road. Traffic through a flooded junction crawls at 40% speed. Tap the puddle, with any tool, to send the drain crew. They need 6 seconds before the next job.
- **Surprises:** while this is on, motorcades and marches also turn up by themselves, every few minutes on average.

Motorcades, marches and floods only happen in the free city. They never happen in challenges, the daily jam or a cop shift, so those play the same way every time.

**Time of day:** the clock runs from 5:30am to midnight. You can pause it, speed it up or jump to a time. Morning and evening rush bring more traffic, and late nights are quiet with pricier fares.

**Sacco fare war:** start a price war, fix one Sacco's fare by hand, or move the fuel price.

**Population:** sliders for matatus, bodas, cars, pedestrians, kanjo units and jaywalking.

**Sound:** off by default. Turn it on for a low city hum and boda engines that grow with the traffic, hooters, touts hooting at the stages, kanjo sirens, motorcade yelps and rain. Everything is synthesised, with no audio files.

## Traffic alerts

The alerts panel reports what's happening and where, using the nearest stage or landmark: Kencom, Archives, Odeon, Koja, Globe Roundabout, Tea Room, Sarova Stanley and the Uhuru Highway roundabouts. You'll see jams building, boda swarms, long stage queues, stalled vehicles backing up traffic, kanjo swoops (several pull-overs close together become one line), floods, motorcades and marches. Landmark names are also shown on the map. On a 7 × 5 grid their positions are approximate.

## Daily jam

Every day everyone gets the same broken city: roadworks, breakdowns, an overflowing stage and sometimes rain or rush hour. Before you start, the sim plays the day once with nobody touching anything. That's par. You have two minutes to beat par by 8 points of average flow, or a little less on days when the city is already flowing well.

When you finish you get a result to paste anywhere:

```
Tao daily jam #1: 74% flow ✅ (doing nothing: 58%)
🟩🟩🟨🟥🟩
Worst junction: Kencom · 2 roads built · 3 tows
https://…/tao/?jam
```

Each square is 24 seconds: green beat the target, yellow beat par, red did worse than doing nothing. The link takes whoever opens it straight into today's jam. You can replay as often as you like, and your best result of the day is kept in your browser.

The daily card shows your last seven days (🟩 won, 🟥 played and lost, ⬜ missed), how many days in a row you've beaten the jam and your best run. A streak of two or more goes on your result card. Your streak survives until the end of today, so you can still keep it going. Your browser keeps the last 60 days.

**Hard Fridays:** every Friday the jam brings rain, rush hour, 20 more cars, an extra stretch of roadworks and three more breakdowns. Par is lower, so the target is too, but you'll need more than towing.

## Your own jam

Break the city yourself, then send the mess to a friend. Close roads, break down vehicles and set the traffic, rain, rush hour and time of day however you like. Then tap **Make a link** under **Your own jam**. Whoever opens the link gets the same broken city, and it's scored like the daily jam: two minutes to beat par. Their result card carries the link, so they can pass it on.

Only the standard grid goes into the link. Roads you built, and breakdowns on them, are left out, and so are fixes you've already made, such as one-way streets or matatu lanes. Up to 20 breakdowns are kept.

## Drive a matatu

Take the wheel of a nganya for a three-minute shift on a random route. It drives itself along the best way to the next stop, but you can pick each turn by tapping the yellow arrows at the junction ahead. Drop your commuters in town, then wait at the stage while the touts fill you up. Tap **Leave stage** when you've got enough on board. Wait long enough and you'll squeeze in an overload, but kanjo notice that, and anyone who hogs the stage. **Run reds** gets you round faster, until kanjo catch you. Each fine is KSh 2,000 plus a long talk by the roadside.

Fares come in as people board, at your Sacco's price, and fuel goes out as you drive, at the fuel price you've set. At the end you get your take-home pay and a card to share. Your best shift is saved in your browser.

**Career:** your savings carry over from shift to shift. You start as a driver for hire, so the owner takes a target of KSh 3,500 out of every shift, even a bad one. Save KSh 30,000 and the matatu is yours: it keeps its name, and there's no more target. A KSh 60,000 nganya makeover gives it loud paint and music, and riders pay 25% more to ride it. After that each extra matatu costs KSh 50,000, up to five, and its hired driver pays you the target every shift you drive. You can buy each step from the Drive a matatu card, or from the end-of-shift popup as soon as you can afford it.

## You are the traffic cop

Automatic lights switch off, and you tap junctions to choose east–west green, north–south green or hold everyone. You score while flow stays above 70%. Traffic, breakdowns, rain and rush hour ramp up over time, and bodas increasingly ignore you. If flow stays below 40% for 15 seconds, the shift is over. Your best score is saved in your browser. When you end the shift, your own sliders and events come back.

When the shift ends, **Copy result** gives you a card to share: your points, five squares for your flow across the shift (green above 70%, yellow above 40%, red below), how long you survived and your worst junction.

## Challenges

Short puzzles with a goal and a time limit. Traffic, weather, fares and the clock are locked, so you have to use your tools. Some challenges give you only one.

- **Jam buster:** clear breakdowns and get the gridlocked CBD flowing again.
- **Rainy rush, Moi Avenue closed:** keep the city moving through an evening downpour with a main road shut.
- **Sacco boss:** find the fare that earns Rongai Rockets more per matatu than its rivals.
- **Clear Kencom by 8am:** unblock the roads into an overflowing stage before the morning rush peaks.
- **Roadworks at Railways:** every road into Railways is shut, and the route 111 crowd for Ngong keeps growing. Build your own way in.
- **Tow trucks on strike:** breakdowns line both sides of Moi Avenue and Kenyatta Avenue, and all you have is One way. Pick the directions that let traffic overtake them.
- **Matatus first:** a rush hour full of private cars, and all you have is Matatu lane. Get 790 people on board in two minutes.
- **After the rally:** a crowd walks from Uhuru Park to Kencom, crossing everywhere. Place three footbridges to keep the roads around Kencom and Koja moving.
- **Lights the wrong way:** Kenyatta Avenue is the only way across town, and City Hall has given the long green to the side streets. Find the lights and fix them.
- **Matatu ban:** the morning rush, with 60 matatus loading in the middle of town. Move stages out to termini to keep flow in the middle above 45%, and still get 950 people on board. Move all three and too many riders stay home.
- **BRT on Moi Avenue:** the morning rush with 150 cars, and crowds at Kencom and Ambassadeur that matatus can't keep up with. Keep fewer than 100 people waiting on Moi Avenue and flow above 38% for two minutes. The BRT line moves the crowds, but on its own it pushes too many cars onto Kimathi Street and Accra Road. You also have One way.
- **Expressway tolls:** the evening rush home along Uhuru Highway. Open the expressway and set a toll that earns its operator KSh 30,000 in two minutes while flow stays above 45%. Too cheap or too dear and the money isn't there.

Every attempt starts from the same city on the standard grid with default settings, so the result depends on what you do, not luck. Roads you've built, closed, made one way or turned into matatu lanes are set aside during a challenge and come back afterwards, along with your sliders, events and clock. Anything you change during a challenge is cleared away. Completed challenges are marked in your browser.

## End of the day

At midnight you get a report on the day: passengers carried, the busiest stage and route, the top Sacco, the worst road and junction, the low point, red lights run, crackdowns and drivers who gave up. **Today so far** shows the same report at any time.

## Share a city

Your city is saved in the page URL: roads you build, close or make one way, matatu lanes, footbridges, light timing, stages moved out to a terminus, the BRT line, the expressway and its toll, the population sliders, the fuel price, a fare you've fixed by hand, and the events (rain, power cut, rush hour, fare war, kanjo patrols, surprises). **Copy link to this city** adds the time of day, so you can send someone a whole scenario, like a rainy 5:30pm with no kanjo and Moi Avenue shut. Older links with only roads still work.

**Record clip**, above the map, films the next ten seconds of the city as a video, captioned with the time of day. You can stop it early. On a phone you can share it straight to WhatsApp or anywhere else; otherwise save it. Safari makes MP4 and other browsers make WebM. The button only shows in browsers that can record a canvas.

## Changing things

All the code is in `index.html`. A guide at the top of the script explains how the sections fit together and lists the numbers worth tweaking.

Text is written in English in the code. The Kiswahili lives in one table in the language section: exact strings in `SW` and patterns for messages with names and numbers in `SW_P`. A message with no translation shows in English, so nothing breaks, but add a line there when you add one.

After changing a challenge, open `index.html?selftest`. It plays every challenge with no input and prints the results to the browser console. None of them should be won by waiting. A challenge with a `fix()` (a known way to win) is played again with it, and that run should win. Last, it checks that a jam link decodes to what was encoded and builds the same city twice.

## Notes

- On phones the side panel is split into tabs: Play, Tools, Watch and City.
- A device that can't keep up drops a quality level on its own: first a coarser map and no daytime glows in the dark theme, then a coarser map still and no glows at all. It decides after a couple of seconds of slow frames and doesn't step back up until the page is reloaded.
- Tao is installable. Where the browser supports it, an **Install** button appears next to Sound, and on iPhone you can use Share → Add to Home Screen. After the first visit it works offline. A new version shows up on the visit after it's published. Change `VERSION` in `sw.js` when you add files the page needs.
- Light and dark mode follow your system setting. Dark mode is the city at night.
- **Kiswahili:** the button next to Sound switches the whole game into Kiswahili, including alerts, challenges, popups and the result cards you copy. Street, stage, Sacco and matatu names stay as they are. Your choice is remembered, and `?lang=sw` opens the game in Kiswahili.
- Street names, stages and parks are real places in Nairobi, but the layout is simplified to a 7 × 5 grid. Sacco names and matatu crews are made up.
