# Tao

A pocket Nairobi CBD traffic simulation. Matatus chase passengers and wait to fill up, bodas squeeze through every gap, and people cross wherever they like. Break something and watch the city work around it.

It's a single HTML file with no build step and no dependencies. Open `index.html` in a browser and the city is already running.

## What's in the city

- **Matatus** run numbered routes: 46 to Kawangware, 111 to Ngong, 237 to Thika and more. Each one drives in from its estate, drops commuters at its stage, then waits while touts fill it with people heading its way. Then it leaves town by the road to its estate. Traffic piles up behind dwelling matatus. Each one has a nickname, a Sacco and a soundtrack, and the loud ones drive faster and run more red lights.
- **Stage queues** are split by route, so one route can have a long queue while another is empty. Saccos send new vehicles where the crowds are.
- **Boda bodas** squeeze along the kerb past everything except other bodas, and run red lights almost half the time.
- **Private cars** mostly behave.
- **Pedestrians** walk the sidewalks, queue at stages and jaywalk mid-block.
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

**Keyboard:** focus the map, move the cursor with the arrow keys and press Enter or Space to tap. Escape closes popups.

**Events:** rain, rush hour, power cut, kanjo patrols and tow everything. Towing clears breakdowns and anything stuck for 15 seconds.

**Time of day:** the clock runs from 5:30am to midnight. You can pause it, speed it up or jump to a time. Morning and evening rush bring more traffic, and late nights are quiet with pricier fares.

**Sacco fare war:** start a price war, fix one Sacco's fare by hand, or move the fuel price.

**Population:** sliders for matatus, bodas, cars, pedestrians, kanjo units and jaywalking.

**Sound:** off by default. Turn it on for hooters, sirens and rain.

## Daily jam

Every day everyone gets the same broken city: roadworks, breakdowns, an overflowing stage and sometimes rain or rush hour. Before you start, the sim plays the day once with nobody touching anything. That's par. You have two minutes to beat par by 8 points of average flow, or a little less on days when the city is already flowing well.

When you finish you get a result to paste anywhere:

```
Tao daily jam #1: 74% flow (doing nothing: 58%)
🟩🟩🟨🟥🟩
2 roads built · 3 tows
```

Each square is 24 seconds: green beat the target, yellow beat par, red did worse than doing nothing. You can replay as often as you like, and your best result of the day is kept in your browser.

## You are the traffic cop

Automatic lights switch off, and you tap junctions to choose east–west green, north–south green or hold everyone. You score while flow stays above 70%. Traffic, breakdowns, rain and rush hour ramp up over time, and bodas increasingly ignore you. If flow stays below 40% for 15 seconds, the shift is over. Your best score is saved in your browser. When you end the shift, your own sliders and events come back.

## Challenges

Short puzzles with a goal and a time limit. Traffic, weather, fares and the clock are locked, so you have to use your tools.

- **Jam buster:** clear breakdowns and get the gridlocked CBD flowing again.
- **Rainy rush, Moi Avenue closed:** keep the city moving through an evening downpour with a main road shut.
- **Sacco boss:** find the fare that earns Rongai Rockets more per matatu than its rivals.
- **Clear Kencom by 8am:** unblock the roads into an overflowing stage before the morning rush peaks.
- **Roadworks at Railways:** every road into Railways is shut, and the route 111 crowd for Ngong keeps growing. Build your own way in.

Every attempt starts from the same city on the standard grid with default settings, so the result depends on what you do, not luck. Roads you've built are set aside during a challenge and come back afterwards, along with your sliders, events and clock. Roads you build during a challenge are cleared away. Completed challenges are marked in your browser.

## End of the day

At midnight you get a report on the day: passengers carried, the busiest stage and route, the top Sacco, the worst jam, the low point, red lights run, crackdowns and drivers who gave up. **Today so far** shows the same report at any time.

## Share a city

Roads you build or close are saved in the page URL. Use **Copy link to this city** to send someone your layout.

## Changing things

All the code is in `index.html`. A guide at the top of the script explains how the sections fit together and lists the numbers worth tweaking.

After changing a challenge, open `index.html?selftest`. It plays every challenge with no input and prints the results to the browser console. None of them should be won by waiting.

## Notes

- On phones the side panel is split into tabs: Play, Tools, Watch and City.
- Light and dark mode follow your system setting. Dark mode is the city at night.
- Street names, stages and parks are real places in Nairobi, but the layout is simplified to a 7 × 5 grid. Sacco names and matatu crews are made up.
