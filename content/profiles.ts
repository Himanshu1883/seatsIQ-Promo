// Each profile provides a distinct introduction, selection advice and visitor question.
export const profiles: Record<string, [string, string, string, string]> = {
  "premier-league": [
    "A Saturday in London can mean a derby in north London or a riverside afternoon at Craven Cottage. Start with a city if travel dates are fixed, or follow one club to see both home and away fixtures.",
    "Behind either goal you can follow the buildup from the goalkeeper’s perspective. The long side gives a clearer view of the defensive line and switches of play.",
    "Can I sit with the visiting supporters?",
    "Check the allocation for the away end. A ticket in a home section may come with restrictions on colours and celebrations.",
  ],
  "champions-league": [
    "European nights bring clubs from different domestic leagues together. A home tie at the Bernabéu feels very different from a night in Dortmund, even when the opposition is the same.",
    "For a first visit, look along the touchline opposite the dugouts. For a return leg, leave enough time after the match for extra time and penalties.",
    "Does one ticket cover both legs?",
    "Each leg has its own host and date. Match the stadium on your ticket to the leg you plan to attend.",
  ],
  "europa-league": [
    "A European trip to Porto, Rotterdam or Seville combines an evening fixture with a chance to visit a ground outside your club’s usual circuit. Start with the host city and check the local kick-off time.",
    "For a group travelling together, compare the exact block and row. Two adjacent block numbers can be separated by an aisle or segregation barrier.",
    "How should I plan a midweek trip?",
    "Check late transport from the ground and the return journey the next morning. Leave extra time if visiting supporters are held back after the whistle.",
  ],
  laliga: [
    "Madrid offers two contrasting home grounds, while a trip to Seville opens up both Betis and Sevilla fixtures. Use the city filter to compare the matches during one visit.",
    "Spanish stadium maps often label the long side as lateral and the ends as fondo. A seat higher up the lateral is useful for following movement away from the ball.",
    "What should I check for an afternoon match?",
    "Look at the stand orientation and roof coverage. The first few rows can be exposed even when the stand has a roof.",
  ],
  "serie-a": [
    "Milan’s two clubs share San Siro and Rome’s two clubs share the Olimpico. The home team determines which colours fill the stands and where the core supporters gather.",
    "A curva is the end behind a goal. For a side-on view, look for a tribuna or distinti section and check which tier the entrance serves.",
    "Why are two clubs listed at the same stadium?",
    "Inter and AC Milan both use San Siro. Roma and Lazio both use the Stadio Olimpico. Always confirm the host on the specific fixture.",
  ],
  bundesliga: [
    "Dortmund’s steep south stand and Munich’s enclosed bowl offer different ways to experience German football. Compare a big-city fixture with a smaller ground such as Freiburg’s before choosing a trip.",
    "Sitzplatz means a seat and Stehplatz means standing. If you need a reserved place, check the section type even when the block number is shown.",
    "Will a standing section have numbered seats?",
    "A standing allocation may specify a block without an individual place. Choose a numbered seat if you want a fixed view or need to sit throughout.",
  ],
  "ligue-1": [
    "The sample route runs from the Parc des Princes in Paris to Lens, Lille and Lyon. The northern grounds make a useful comparison for a trip built around more than one club.",
    "On a French plan, a virage sits near the bend or end of the ground. A tribune latérale follows the length of the pitch.",
    "How do I compare stadiums near the same city?",
    "Check the address as well as the city label. Lille’s ground is in Villeneuve-d’Ascq, so allow for the journey from central Lille.",
  ],
  "formula-1": [
    "Choose a circuit first, then decide whether you want the single-lap pressure of qualifying or the race itself. The examples below separate the two sessions for each circuit.",
    "A braking zone gives a close view of overtaking attempts. A main straight grandstand is better for the grid, pit stops and finish. Check for a visible screen to follow action elsewhere.",
    "Is a qualifying ticket a weekend pass?",
    "The sample dates represent single sessions. For a full weekend, check that every day you intend to attend is explicitly included.",
  ],
  wimbledon: [
    "Early rounds offer a wide choice of matches across the grounds. Later dates focus attention on the show courts as the singles draws narrow to the finals.",
    "Choose a baseline view to follow spin and depth or a side view for speed across the net. Check which court is named before comparing prices.",
    "Does a grounds pass include Centre Court?",
    "A grounds pass does not guarantee a reserved Centre Court seat. Choose a ticket naming the show court if that match is the reason for your visit.",
  ],
  "six-nations": [
    "A rugby weekend can start in Cardiff, Edinburgh or Dublin and feel very different in each city. Each pairing appears once in this sample championship, so check who hosts before booking travel.",
    "The halfway line gives a good view of territorial kicking and defensive shape. Behind the posts you can see gaps open across the attacking line.",
    "How do I find a home match?",
    "The first nation in each pairing is the host. Use the city filter to narrow the list to its stadium.",
  ],
  oasis: [
    "For a singalong built around guitar hooks and familiar choruses, decide whether you want to be in the crowd or hear the whole room from a seat above it.",
    "A central lower block gives you a view over the floor. Check the stage edge on side blocks, especially if seeing both guitarists matters to you.",
    "What works well for a group?",
    "Choose a numbered row for an easy meeting point, or agree on a landmark away from the main floor before the set.",
  ],
  metallica: [
    "The appeal of a Metallica night can be the impact of the rhythm section or the detail of the guitar parts. Distance from the stage changes what you see as much as what you hear.",
    "Choose a raised seat to follow the whole band. For floor access, check the entrance zone and take suitable hearing protection.",
    "Do two nights in one city share a ticket?",
    "Treat each performance as a separate date unless a pass explicitly includes both nights.",
  ],
  bts: [
    "Choreography is a big part of a BTS performance. A wider view lets you follow changes in formation, while a closer position favours individual moments.",
    "If the plan includes an extended stage, compare the main platform and runway before deciding which block is closest to the action.",
    "How can I see the full choreography?",
    "Look for a centred, elevated block with a clear line to the stage floor. Check whether any lighting towers interrupt that view.",
  ],
  "olivia-rodrigo": [
    "A set that moves between quieter piano songs and guitar-led choruses rewards a view of both the main stage and the wider production.",
    "A lower side block near the front of the stage can balance distance and elevation. Check the angle before choosing a seat beside the stage.",
    "What should younger fans check?",
    "Read the venue’s age and accompanying-adult rules for the specific floor or seated section before choosing tickets.",
  ],
  "harry-styles": [
    "For a show built around movement and audience interaction, compare the view of the whole stage with the chance to be near a particular section of it.",
    "If a runway is shown, a seat at its far end can face the performer directly. A raised side seat can be easier for following movement between platforms.",
    "Does a floor ticket guarantee the front row?",
    "An unreserved floor ticket normally identifies an area. Check whether the allocation names a specific pen or a numbered place.",
  ],
  "celine-dion": [
    "A vocal performance puts the focus on the relationship between the soloist and the room. Compare central seating with closer blocks at a sharper angle.",
    "For a seated evening, check row elevation and the distance to the aisle. An unobstructed central view can be preferable to a very close side seat.",
    "Are the dates here confirmed performances?",
    "No. These are sample dates for comparing venues and prices. Check official artist announcements before making any travel plans.",
  ],
  "andrea-bocelli": [
    "For a tenor performing with an ensemble, the view of the conductor and musicians can add as much to the evening as proximity to the soloist.",
    "Look for a central seat a few rows above floor level to see across the ensemble. Check whether the floor is flat or stepped.",
    "Should I choose the stalls or a balcony?",
    "Stalls offer a closer view of the soloist. A front balcony row gives a wider view of the orchestra, provided the rail does not obstruct it.",
  ],
  "hans-zimmer": [
    "A film-score concert brings individual instrumental lines into focus. A broad view makes it easier to pick out a soloist and watch the rest of the ensemble respond.",
    "Compare the centre of the lower bowl with the first raised tier. A little distance can help you take in the musicians and projection screens together.",
    "Where can I see the screens and orchestra?",
    "Start with a front-facing block and check the sightline to both outer edges of the stage. Extreme side seats can cut off part of a screen.",
  ],
  "jo-koy": [
    "In stand-up, facial expressions and the pauses between lines matter. Compare how close a seat is to the microphone with how clearly you can see over the rows ahead.",
    "A raked centre section gives a direct view. Aisle seats can make it easier to settle in without crossing a long row during the opening act.",
    "What if there are two performances in one evening?",
    "Check the show time alongside the date. Doors for a later performance may open only after the first audience has left.",
  ],
};
export function areas(slug: string, artist?: string) {
  if (slug === "formula-1")
    return [
      "General admission",
      "Corner grandstand",
      "Main straight",
      "Pit straight premium",
    ];
  if (slug === "wimbledon")
    return ["Grounds access", "No. 2 Court", "No. 1 Court", "Centre Court"];
  if (artist)
    return ["Upper level", "Side seating", "Lower centre", "Front section"];
  return ["Upper corner", "Upper sideline", "Lower end", "Lower centre"];
}
export const multipliers = [1, 1.24, 1.52, 1.91];
