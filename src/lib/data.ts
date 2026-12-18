export type ArchiveKind = "driver" | "team" | "circuit" | "season" | "car";

export type ArchiveArticle = {
  slug: string;
  title: string;
  kind: ArchiveKind;
  eyebrow: string;
  summary: string;
  paragraphs: string[];
  stats: { label: string; value: string }[];
  related: string[];
  source: string;
};

export const kindLabels: Record<ArchiveKind, string> = {
  driver: "Drivers",
  team: "Teams",
  circuit: "Circuits",
  season: "Seasons",
  car: "Cars",
};

export const articles: ArchiveArticle[] = [
  {
    slug: "michael-schumacher",
    title: "Michael Schumacher",
    kind: "driver",
    eyebrow: "Driver · Germany",
    summary:
      "A seven-time world champion whose Ferrari era helped define Formula One at the turn of the millennium.",
    paragraphs: [
      "Michael Schumacher made his Grand Prix debut in 1991 and won his first drivers' championship with Benetton in 1994. He repeated the title in 1995 before joining Ferrari.",
      "After several seasons building toward the front, Schumacher and Ferrari won five consecutive drivers' championships from 2000 to 2004. His seven titles stood as the record until Lewis Hamilton equalled it in 2020.",
    ],
    stats: [
      { label: "World titles", value: "7" },
      { label: "Grand Prix wins", value: "91" },
      { label: "F1 seasons", value: "1991–2012" },
    ],
    related: ["ferrari", "ferrari-f2004", "2004-season", "monza"],
    source: "https://en.wikipedia.org/wiki/Michael_Schumacher",
  },
  {
    slug: "lewis-hamilton",
    title: "Lewis Hamilton",
    kind: "driver",
    eyebrow: "Driver · United Kingdom",
    summary:
      "A seven-time world champion and the first driver to reach 100 Grand Prix victories.",
    paragraphs: [
      "Lewis Hamilton debuted with McLaren in 2007 and became world champion in his second season. He moved to Mercedes for 2013, beginning a highly successful partnership.",
      "Hamilton won six titles with Mercedes between 2014 and 2020, bringing his career total to seven. His title count equals Schumacher's record, and his win total is the highest in Formula One history.",
    ],
    stats: [
      { label: "World titles", value: "7" },
      { label: "Grand Prix wins", value: "105" },
      { label: "F1 seasons", value: "2007–present" },
    ],
    related: ["mercedes", "mclaren", "2020-season", "silverstone"],
    source: "https://en.wikipedia.org/wiki/Lewis_Hamilton",
  },
  {
    slug: "juan-manuel-fangio",
    title: "Juan Manuel Fangio",
    kind: "driver",
    eyebrow: "Driver · Argentina",
    summary:
      "The first dominant champion of Formula One, winning five titles across four different teams in the 1950s.",
    paragraphs: [
      "Juan Manuel Fangio won the inaugural Formula One World Drivers' Championship in 1951 after finishing runner-up in the first season. He then collected four more titles between 1954 and 1957.",
      "Fangio won championships with Alfa Romeo, Mercedes-Benz, Ferrari, and Maserati. His five-title total remained unmatched for 46 years.",
    ],
    stats: [
      { label: "World titles", value: "5" },
      { label: "Grand Prix wins", value: "24" },
      { label: "F1 seasons", value: "1950–1958" },
    ],
    related: ["ferrari", "1950-season", "monza", "monaco"],
    source: "https://en.wikipedia.org/wiki/Juan_Manuel_Fangio",
  },
  {
    slug: "ayrton-senna",
    title: "Ayrton Senna",
    kind: "driver",
    eyebrow: "Driver · Brazil",
    summary:
      "A three-time world champion celebrated for extraordinary qualifying speed and wet-weather performances.",
    paragraphs: [
      "Ayrton Senna made his Formula One debut in 1984 and won three world championships with McLaren in 1988, 1990, and 1991. He scored 41 Grand Prix victories and 65 pole positions.",
      "Senna's rivalry with teammate Alain Prost became one of the sport's defining stories. He died following a crash at the 1994 San Marino Grand Prix at Imola.",
    ],
    stats: [
      { label: "World titles", value: "3" },
      { label: "Grand Prix wins", value: "41" },
      { label: "Pole positions", value: "65" },
    ],
    related: ["mclaren", "mclaren-mp4-4", "alain-prost", "monaco"],
    source: "https://en.wikipedia.org/wiki/Ayrton_Senna",
  },
  {
    slug: "alain-prost",
    title: "Alain Prost",
    kind: "driver",
    eyebrow: "Driver · France",
    summary:
      "A four-time world champion known for precise race management and a landmark rivalry with Ayrton Senna.",
    paragraphs: [
      "Alain Prost won four drivers' championships between 1985 and 1993, driving for McLaren, Renault, and Williams. His careful, analytical approach earned him the nickname “The Professor.”",
      "Prost and Ayrton Senna were teammates at McLaren in 1988 and 1989. Their title battles continued after Prost moved to Ferrari, with both drivers winning championships in the period.",
    ],
    stats: [
      { label: "World titles", value: "4" },
      { label: "Grand Prix wins", value: "51" },
      { label: "F1 seasons", value: "1980–1993" },
    ],
    related: ["mclaren", "ferrari", "ayrton-senna", "mclaren-mp4-4"],
    source: "https://en.wikipedia.org/wiki/Alain_Prost",
  },
  {
    slug: "max-verstappen",
    title: "Max Verstappen",
    kind: "driver",
    eyebrow: "Driver · Netherlands",
    summary:
      "A four-time world champion who became the youngest Grand Prix winner in Formula One history.",
    paragraphs: [
      "Max Verstappen made his Formula One debut in 2015 at age 17. He won his first race for Red Bull Racing at the 2016 Spanish Grand Prix, setting the record as the youngest race winner.",
      "Verstappen secured four consecutive drivers' titles from 2021 through 2024. In 2023 he won 19 of the season's 22 races, a new single-season record.",
    ],
    stats: [
      { label: "World titles", value: "4" },
      { label: "First title", value: "2021" },
      { label: "Team", value: "Red Bull Racing" },
    ],
    related: ["red-bull-racing", "rb19", "2021-season", "suzuka"],
    source: "https://en.wikipedia.org/wiki/Max_Verstappen",
  },
  {
    slug: "ferrari",
    title: "Scuderia Ferrari",
    kind: "team",
    eyebrow: "Constructor · Italy",
    summary:
      "The sport's oldest and most successful constructor, competing in every Formula One season since 1950.",
    paragraphs: [
      "Ferrari is the only constructor to have competed in every Formula One World Championship season since the championship began in 1950. Its racing team is based in Maranello, Italy.",
      "The team has won 16 constructors' championships and 15 drivers' championships. Its long history includes title-winning eras with Niki Lauda, Michael Schumacher, and other champions.",
    ],
    stats: [
      { label: "Constructors' titles", value: "16" },
      { label: "First season", value: "1950" },
      { label: "Base", value: "Maranello, Italy" },
    ],
    related: ["michael-schumacher", "juan-manuel-fangio", "ferrari-f2004", "monza"],
    source: "https://en.wikipedia.org/wiki/Scuderia_Ferrari",
  },
  {
    slug: "mclaren",
    title: "McLaren",
    kind: "team",
    eyebrow: "Constructor · United Kingdom",
    summary:
      "A championship-winning team founded by New Zealand driver Bruce McLaren in 1963.",
    paragraphs: [
      "Bruce McLaren founded the team in 1963, and it entered Formula One in 1966. McLaren has since become one of the sport's most successful constructors.",
      "Its championship history includes the late-1980s partnership of Ayrton Senna and Alain Prost, as well as drivers' titles for Mika Häkkinen, Lewis Hamilton, and others.",
    ],
    stats: [
      { label: "Constructors' titles", value: "9" },
      { label: "First season", value: "1966" },
      { label: "Base", value: "Woking, United Kingdom" },
    ],
    related: ["ayrton-senna", "alain-prost", "mclaren-mp4-4", "lewis-hamilton"],
    source: "https://en.wikipedia.org/wiki/McLaren",
  },
  {
    slug: "mercedes",
    title: "Mercedes-Benz in Formula One",
    kind: "team",
    eyebrow: "Constructor · Germany",
    summary:
      "Mercedes returned as a works team in 2010 and went on to win eight consecutive constructors' titles.",
    paragraphs: [
      "Mercedes competed as a works team in the 1950s before returning to Formula One in 2010. The modern team is based in Brackley, United Kingdom.",
      "From 2014 to 2021, Mercedes won every constructors' championship. Lewis Hamilton won six drivers' titles during this period, and Nico Rosberg won the 2016 championship.",
    ],
    stats: [
      { label: "Constructors' titles", value: "8" },
      { label: "Consecutive titles", value: "2014–2021" },
      { label: "Base", value: "Brackley, United Kingdom" },
    ],
    related: ["lewis-hamilton", "2020-season", "silverstone", "w11"],
    source: "https://en.wikipedia.org/wiki/Mercedes-Benz_in_Formula_One",
  },
  {
    slug: "red-bull-racing",
    title: "Red Bull Racing",
    kind: "team",
    eyebrow: "Constructor · Austria",
    summary:
      "A multiple championship-winning team that joined Formula One in 2005.",
    paragraphs: [
      "Red Bull Racing entered Formula One in 2005 after the company acquired the Jaguar team. The team is based in Milton Keynes, United Kingdom.",
      "Red Bull won four consecutive drivers' and constructors' doubles from 2010 to 2013, then began another title-winning run with Max Verstappen from 2021.",
    ],
    stats: [
      { label: "First season", value: "2005" },
      { label: "Drivers' titles", value: "8" },
      { label: "Base", value: "Milton Keynes, United Kingdom" },
    ],
    related: ["max-verstappen", "rb19", "2021-season", "suzuka"],
    source: "https://en.wikipedia.org/wiki/Red_Bull_Racing",
  },
  {
    slug: "williams",
    title: "Williams Racing",
    kind: "team",
    eyebrow: "Constructor · United Kingdom",
    summary:
      "A historic independent constructor with nine constructors' championships and seven drivers' titles.",
    paragraphs: [
      "Frank Williams and Patrick Head founded Williams Grand Prix Engineering in 1977. The team became a major force in the 1980s and 1990s.",
      "Williams won nine constructors' championships between 1980 and 1997. Champions for the team include Nigel Mansell, Alain Prost, and Damon Hill.",
    ],
    stats: [
      { label: "Constructors' titles", value: "9" },
      { label: "First season", value: "1977" },
      { label: "Base", value: "Grove, United Kingdom" },
    ],
    related: ["alain-prost", "1992-season", "silverstone", "fw14b"],
    source: "https://en.wikipedia.org/wiki/Williams_Grand_Prix_Engineering",
  },
  {
    slug: "silverstone",
    title: "Silverstone Circuit",
    kind: "circuit",
    eyebrow: "Circuit · United Kingdom",
    summary:
      "The former airfield hosted Formula One's first world championship Grand Prix in 1950.",
    paragraphs: [
      "Silverstone hosted the first race of the Formula One World Championship on 13 May 1950. The circuit was built on a former Royal Air Force airfield in Northamptonshire.",
      "The venue has been extensively reconfigured over the decades and remains a regular host of the British Grand Prix.",
    ],
    stats: [
      { label: "First championship race", value: "1950" },
      { label: "Location", value: "Northamptonshire, England" },
      { label: "Race", value: "British Grand Prix" },
    ],
    related: ["1950-season", "lewis-hamilton", "williams", "2008-season"],
    source: "https://en.wikipedia.org/wiki/Silverstone_Circuit",
  },
  {
    slug: "monza",
    title: "Autodromo Nazionale Monza",
    kind: "circuit",
    eyebrow: "Circuit · Italy",
    summary:
      "A high-speed Italian circuit that has hosted the Italian Grand Prix in most championship seasons.",
    paragraphs: [
      "Monza opened in 1922 and became a fixture of the Formula One calendar when the world championship began in 1950. The circuit is famous for its long straights and high average speeds.",
      "The track sits within Monza Park, north of Milan. Its passionate home crowd is known as the tifosi.",
    ],
    stats: [
      { label: "Opened", value: "1922" },
      { label: "First F1 race", value: "1950" },
      { label: "Race", value: "Italian Grand Prix" },
    ],
    related: ["ferrari", "michael-schumacher", "juan-manuel-fangio", "1950-season"],
    source: "https://en.wikipedia.org/wiki/Monza_Circuit",
  },
  {
    slug: "monaco",
    title: "Circuit de Monaco",
    kind: "circuit",
    eyebrow: "Circuit · Monaco",
    summary:
      "A tight street circuit through Monte Carlo, first used for a Formula One championship race in 1950.",
    paragraphs: [
      "The Monaco Grand Prix is held on public streets in Monte Carlo and La Condamine. The narrow layout, barriers, and limited overtaking make qualifying especially important.",
      "The event first appeared in the inaugural world championship season in 1950 and returned to the calendar in 1955.",
    ],
    stats: [
      { label: "First F1 race", value: "1950" },
      { label: "Location", value: "Monte Carlo, Monaco" },
      { label: "Race", value: "Monaco Grand Prix" },
    ],
    related: ["juan-manuel-fangio", "ayrton-senna", "1950-season", "mclaren"],
    source: "https://en.wikipedia.org/wiki/Circuit_de_Monaco",
  },
  {
    slug: "suzuka",
    title: "Suzuka International Racing Course",
    kind: "circuit",
    eyebrow: "Circuit · Japan",
    summary:
      "A figure-eight circuit whose fast corners and title-deciding races have made it a driver favorite.",
    paragraphs: [
      "Honda built Suzuka as a test track, and the circuit hosted its first Formula One Japanese Grand Prix in 1987. It is the only figure-eight circuit on the current Formula One calendar.",
      "Suzuka has staged several decisive title battles, including championship-winning races for Ayrton Senna, Michael Schumacher, and Max Verstappen.",
    ],
    stats: [
      { label: "Opened", value: "1962" },
      { label: "First F1 race", value: "1987" },
      { label: "Race", value: "Japanese Grand Prix" },
    ],
    related: ["max-verstappen", "red-bull-racing", "ayrton-senna", "2021-season"],
    source: "https://en.wikipedia.org/wiki/Suzuka_International_Racing_Course",
  },
  {
    slug: "spa-francorchamps",
    title: "Circuit de Spa-Francorchamps",
    kind: "circuit",
    eyebrow: "Circuit · Belgium",
    summary:
      "A historic Ardennes circuit known for elevation changes, unpredictable weather, and the Eau Rouge–Raidillon sequence.",
    paragraphs: [
      "The Belgian Grand Prix circuit first hosted a Formula One championship race in 1950. The modern track is shorter than the original public-road circuit but retains its fast, flowing character.",
      "Spa-Francorchamps is situated in the Ardennes forest and is one of the longest circuits on the contemporary calendar.",
    ],
    stats: [
      { label: "First F1 race", value: "1950" },
      { label: "Location", value: "Stavelot, Belgium" },
      { label: "Race", value: "Belgian Grand Prix" },
    ],
    related: ["1950-season", "ferrari", "mclaren", "2021-season"],
    source: "https://en.wikipedia.org/wiki/Circuit_de_Spa-Francorchamps",
  },
  {
    slug: "1950-season",
    title: "1950 Formula One season",
    kind: "season",
    eyebrow: "Season · 7 championship rounds",
    summary:
      "The first season of the FIA Formula One World Championship featured six European Grands Prix and the Indianapolis 500.",
    paragraphs: [
      "The inaugural World Championship of Drivers began at Silverstone on 13 May 1950. The calendar comprised seven rounds, with the Indianapolis 500 included as a championship event.",
      "Alfa Romeo dominated the season. Giuseppe Farina won the title after taking three race victories, narrowly finishing ahead of teammate Juan Manuel Fangio.",
    ],
    stats: [
      { label: "Champion", value: "Giuseppe Farina" },
      { label: "Rounds", value: "7" },
      { label: "First race", value: "13 May 1950" },
    ],
    related: ["silverstone", "juan-manuel-fangio", "monza", "monaco"],
    source: "https://en.wikipedia.org/wiki/1950_Formula_One_season",
  },
  {
    slug: "2004-season",
    title: "2004 Formula One season",
    kind: "season",
    eyebrow: "Season · 18 championship rounds",
    summary:
      "Michael Schumacher and Ferrari set a new benchmark with 15 wins from 18 races.",
    paragraphs: [
      "The 2004 championship was the final season before the points system was revised. Michael Schumacher won 13 races, a single-season record that stood until Sebastian Vettel's 2013 campaign.",
      "Ferrari won 15 of the 18 Grands Prix and secured both championships. The season also saw the first Chinese Grand Prix.",
    ],
    stats: [
      { label: "Drivers' champion", value: "Michael Schumacher" },
      { label: "Constructors' champion", value: "Ferrari" },
      { label: "Rounds", value: "18" },
    ],
    related: ["michael-schumacher", "ferrari", "ferrari-f2004", "monza"],
    source: "https://en.wikipedia.org/wiki/2004_Formula_One_World_Championship",
  },
  {
    slug: "2008-season",
    title: "2008 Formula One season",
    kind: "season",
    eyebrow: "Season · 18 championship rounds",
    summary:
      "Lewis Hamilton won his first drivers' title by a single point in the final race of the season.",
    paragraphs: [
      "The 2008 championship featured a close contest between Lewis Hamilton and Felipe Massa. Hamilton became the youngest world champion at the time after securing fifth place on the final lap of the Brazilian Grand Prix.",
      "Ferrari won the constructors' championship, while Hamilton's title was McLaren's first drivers' championship since 1999.",
    ],
    stats: [
      { label: "Drivers' champion", value: "Lewis Hamilton" },
      { label: "Constructors' champion", value: "Ferrari" },
      { label: "Title margin", value: "1 point" },
    ],
    related: ["lewis-hamilton", "mclaren", "ferrari", "silverstone"],
    source: "https://en.wikipedia.org/wiki/2008_Formula_One_World_Championship",
  },
  {
    slug: "1988-season",
    title: "1988 Formula One season",
    kind: "season",
    eyebrow: "Season · 16 championship rounds",
    summary:
      "McLaren won 15 of 16 races as Ayrton Senna claimed his first drivers' title.",
    paragraphs: [
      "The 1988 season was dominated by McLaren, whose MP4/4 paired a Honda turbocharged engine with a low-line chassis. Ayrton Senna and Alain Prost won every race except the Italian Grand Prix.",
      "Senna secured his first drivers' championship with eight victories, one more than Prost. McLaren won the constructors' championship by a record margin.",
    ],
    stats: [
      { label: "Drivers' champion", value: "Ayrton Senna" },
      { label: "Constructors' champion", value: "McLaren" },
      { label: "McLaren wins", value: "15 of 16" },
    ],
    related: ["ayrton-senna", "alain-prost", "mclaren", "mclaren-mp4-4"],
    source: "https://en.wikipedia.org/wiki/1988_Formula_One_World_Championship",
  },
  {
    slug: "1992-season",
    title: "1992 Formula One season",
    kind: "season",
    eyebrow: "Season · 16 championship rounds",
    summary:
      "Nigel Mansell and Williams dominated the season with the FW14B.",
    paragraphs: [
      "Williams introduced the FW14B, which combined active suspension with strong aerodynamic performance. Nigel Mansell won nine races and clinched the drivers' championship at the Hungarian Grand Prix.",
      "Williams also won the constructors' championship. Mansell's title was the first for a British driver since 1986.",
    ],
    stats: [
      { label: "Drivers' champion", value: "Nigel Mansell" },
      { label: "Constructors' champion", value: "Williams" },
      { label: "Mansell wins", value: "9" },
    ],
    related: ["williams", "fw14b", "silverstone", "alain-prost"],
    source: "https://en.wikipedia.org/wiki/1992_Formula_One_World_Championship",
  },
  {
    slug: "2020-season",
    title: "2020 Formula One season",
    kind: "season",
    eyebrow: "Season · 17 championship rounds",
    summary:
      "Lewis Hamilton equalled the record of seven drivers' championships in a season reshaped by the pandemic.",
    paragraphs: [
      "The COVID-19 pandemic delayed the start of the 2020 championship and led to a revised 17-race calendar. Several circuits hosted races for the first time or returned after long absences.",
      "Lewis Hamilton won 11 races and secured his seventh drivers' title. Mercedes claimed its seventh consecutive constructors' championship.",
    ],
    stats: [
      { label: "Drivers' champion", value: "Lewis Hamilton" },
      { label: "Constructors' champion", value: "Mercedes" },
      { label: "Rounds", value: "17" },
    ],
    related: ["lewis-hamilton", "mercedes", "w11", "silverstone"],
    source: "https://en.wikipedia.org/wiki/2020_Formula_One_World_Championship",
  },
  {
    slug: "2021-season",
    title: "2021 Formula One season",
    kind: "season",
    eyebrow: "Season · 22 championship rounds",
    summary:
      "A closely contested championship between Max Verstappen and Lewis Hamilton went down to the final lap.",
    paragraphs: [
      "The 2021 season featured 22 Grands Prix, then a record calendar length. Max Verstappen and Lewis Hamilton arrived at the final round tied on points.",
      "Verstappen won the Abu Dhabi Grand Prix and his first drivers' championship. Mercedes won the constructors' championship for an eighth consecutive year.",
    ],
    stats: [
      { label: "Drivers' champion", value: "Max Verstappen" },
      { label: "Constructors' champion", value: "Mercedes" },
      { label: "Rounds", value: "22" },
    ],
    related: ["max-verstappen", "lewis-hamilton", "red-bull-racing", "mercedes"],
    source: "https://en.wikipedia.org/wiki/2021_Formula_One_World_Championship",
  },
  {
    slug: "2024-season",
    title: "2024 Formula One season",
    kind: "season",
    eyebrow: "Season · 24 championship rounds",
    summary:
      "Max Verstappen secured a fourth consecutive drivers' title as seven teams won Grands Prix.",
    paragraphs: [
      "The 2024 championship comprised 24 rounds, the longest calendar in Formula One history at the time. Max Verstappen clinched the drivers' championship with two rounds remaining.",
      "McLaren won its first constructors' championship since 1998, ending Red Bull's two-year run at the top. Five teams won at least one Grand Prix.",
    ],
    stats: [
      { label: "Drivers' champion", value: "Max Verstappen" },
      { label: "Constructors' champion", value: "McLaren" },
      { label: "Rounds", value: "24" },
    ],
    related: ["max-verstappen", "red-bull-racing", "mclaren", "suzuka"],
    source: "https://en.wikipedia.org/wiki/2024_Formula_One_World_Championship",
  },
  {
    slug: "2025-season",
    title: "2025 Formula One season",
    kind: "season",
    eyebrow: "Season · 24 championship rounds",
    summary:
      "Lando Norris won his first drivers' championship, while McLaren retained the constructors' title.",
    paragraphs: [
      "The 2025 championship marked the 75th anniversary of the Formula One World Championship. Lando Norris secured his first drivers' title, becoming the 35th different champion in the series.",
      "McLaren won the constructors' championship for a second consecutive season. The title fight was decided at the final round in Abu Dhabi.",
    ],
    stats: [
      { label: "Drivers' champion", value: "Lando Norris" },
      { label: "Constructors' champion", value: "McLaren" },
      { label: "Rounds", value: "24" },
    ],
    related: ["mclaren", "lewis-hamilton", "2024-season", "red-bull-racing"],
    source: "https://en.wikipedia.org/wiki/2025_Formula_One_World_Championship",
  },
  {
    slug: "mclaren-mp4-4",
    title: "McLaren MP4/4",
    kind: "car",
    eyebrow: "Car · 1988",
    summary:
      "The McLaren-Honda that won 15 of the 16 races in the 1988 Formula One season.",
    paragraphs: [
      "Designed by Steve Nichols and Gordon Murray, the MP4/4 paired a low-line chassis with Honda's turbocharged V6 engine. It was driven by Ayrton Senna and Alain Prost.",
      "The car won 15 of 16 races and secured both championships. Senna became world champion after winning eight Grands Prix, one more than Prost.",
    ],
    stats: [
      { label: "Constructor", value: "McLaren" },
      { label: "Race wins", value: "15 of 16" },
      { label: "Drivers", value: "Senna & Prost" },
    ],
    related: ["mclaren", "ayrton-senna", "alain-prost", "1988-season"],
    source: "https://en.wikipedia.org/wiki/McLaren_MP4/4",
  },
  {
    slug: "ferrari-f2004",
    title: "Ferrari F2004",
    kind: "car",
    eyebrow: "Car · 2004",
    summary:
      "A title-winning Ferrari that took 15 victories and helped Michael Schumacher claim his seventh championship.",
    paragraphs: [
      "The F2004 was designed by Rory Byrne, Ross Brawn, and the Ferrari technical team. Michael Schumacher and Rubens Barrichello drove it during the 2004 season.",
      "Schumacher won 13 races in the car, while Ferrari scored 15 victories overall. The F2004 remains one of the most successful cars of the V10 era.",
    ],
    stats: [
      { label: "Constructor", value: "Ferrari" },
      { label: "Season wins", value: "15" },
      { label: "Drivers' title", value: "Michael Schumacher" },
    ],
    related: ["ferrari", "michael-schumacher", "2004-season", "monza"],
    source: "https://en.wikipedia.org/wiki/Ferrari_F2004",
  },
  {
    slug: "rb19",
    title: "Red Bull RB19",
    kind: "car",
    eyebrow: "Car · 2023",
    summary:
      "The RB19 won 21 of the 22 races in 2023, the highest win percentage in a Formula One season.",
    paragraphs: [
      "Designed under the leadership of Adrian Newey, the RB19 was driven by Max Verstappen and Sergio Pérez. It continued the ground-effect design rules introduced in 2022.",
      "Red Bull won every race except the Singapore Grand Prix. Verstappen took 19 victories, setting a new record for wins by a driver in one season.",
    ],
    stats: [
      { label: "Constructor", value: "Red Bull Racing" },
      { label: "Team wins", value: "21 of 22" },
      { label: "Drivers' title", value: "Max Verstappen" },
    ],
    related: ["red-bull-racing", "max-verstappen", "2024-season", "suzuka"],
    source: "https://en.wikipedia.org/wiki/Red_Bull_RB19",
  },
  {
    slug: "w11",
    title: "Mercedes-AMG F1 W11 EQ Performance",
    kind: "car",
    eyebrow: "Car · 2020",
    summary:
      "The Mercedes W11 carried Lewis Hamilton to his seventh drivers' championship.",
    paragraphs: [
      "The W11 was Mercedes' entry for the 2020 season, driven by Lewis Hamilton and Valtteri Bottas. The season was shortened and reshaped by the COVID-19 pandemic.",
      "Mercedes won 13 of the 17 races and secured its seventh consecutive constructors' championship. Hamilton won 11 races and equalled Michael Schumacher's record of seven drivers' titles.",
    ],
    stats: [
      { label: "Constructor", value: "Mercedes" },
      { label: "Team wins", value: "13 of 17" },
      { label: "Drivers' title", value: "Lewis Hamilton" },
    ],
    related: ["mercedes", "lewis-hamilton", "2020-season", "silverstone"],
    source: "https://en.wikipedia.org/wiki/Mercedes-AMG_F1_W11_EQ_Performance",
  },
  {
    slug: "fw14b",
    title: "Williams FW14B",
    kind: "car",
    eyebrow: "Car · 1992",
    summary:
      "A technologically advanced Williams that helped Nigel Mansell win his only drivers' championship.",
    paragraphs: [
      "The FW14B was designed by Adrian Newey and Patrick Head. It featured active suspension and advanced electronic systems that gave Williams a significant advantage.",
      "Nigel Mansell won nine races in 1992 and clinched the drivers' title with five races remaining. Williams also won the constructors' championship.",
    ],
    stats: [
      { label: "Constructor", value: "Williams" },
      { label: "Driver", value: "Nigel Mansell" },
      { label: "Race wins", value: "10" },
    ],
    related: ["williams", "silverstone", "1992-season", "alain-prost"],
    source: "https://en.wikipedia.org/wiki/Williams_FW14",
  },
];

export const articleBySlug = Object.fromEntries(
  articles.map((article) => [article.slug, article]),
) as Record<string, ArchiveArticle | undefined>;

export const championsBySeason = [
  [1950, "Giuseppe Farina"],
  [1951, "Juan Manuel Fangio"],
  [1952, "Alberto Ascari"],
  [1953, "Alberto Ascari"],
  [1954, "Juan Manuel Fangio"],
  [1955, "Juan Manuel Fangio"],
  [1956, "Juan Manuel Fangio"],
  [1957, "Juan Manuel Fangio"],
  [1958, "Mike Hawthorn"],
  [1959, "Jack Brabham"],
  [1960, "Jack Brabham"],
  [1961, "Phil Hill"],
  [1962, "Graham Hill"],
  [1963, "Jim Clark"],
  [1964, "John Surtees"],
  [1965, "Jim Clark"],
  [1966, "Jack Brabham"],
  [1967, "Denny Hulme"],
  [1968, "Graham Hill"],
  [1969, "Jackie Stewart"],
  [1970, "Jochen Rindt"],
  [1971, "Jackie Stewart"],
  [1972, "Emerson Fittipaldi"],
  [1973, "Jackie Stewart"],
  [1974, "Emerson Fittipaldi"],
  [1975, "Niki Lauda"],
  [1976, "James Hunt"],
  [1977, "Niki Lauda"],
  [1978, "Mario Andretti"],
  [1979, "Jody Scheckter"],
  [1980, "Alan Jones"],
  [1981, "Nelson Piquet"],
  [1982, "Keke Rosberg"],
  [1983, "Nelson Piquet"],
  [1984, "Niki Lauda"],
  [1985, "Alain Prost"],
  [1986, "Alain Prost"],
  [1987, "Nelson Piquet"],
  [1988, "Ayrton Senna"],
  [1989, "Alain Prost"],
  [1990, "Ayrton Senna"],
  [1991, "Ayrton Senna"],
  [1992, "Nigel Mansell"],
  [1993, "Alain Prost"],
  [1994, "Michael Schumacher"],
  [1995, "Michael Schumacher"],
  [1996, "Damon Hill"],
  [1997, "Jacques Villeneuve"],
  [1998, "Mika Häkkinen"],
  [1999, "Mika Häkkinen"],
  [2000, "Michael Schumacher"],
  [2001, "Michael Schumacher"],
  [2002, "Michael Schumacher"],
  [2003, "Michael Schumacher"],
  [2004, "Michael Schumacher"],
  [2005, "Fernando Alonso"],
  [2006, "Fernando Alonso"],
  [2007, "Kimi Räikkönen"],
  [2008, "Lewis Hamilton"],
  [2009, "Jenson Button"],
  [2010, "Sebastian Vettel"],
  [2011, "Sebastian Vettel"],
  [2012, "Sebastian Vettel"],
  [2013, "Sebastian Vettel"],
  [2014, "Lewis Hamilton"],
  [2015, "Lewis Hamilton"],
  [2016, "Nico Rosberg"],
  [2017, "Lewis Hamilton"],
  [2018, "Lewis Hamilton"],
  [2019, "Lewis Hamilton"],
  [2020, "Lewis Hamilton"],
  [2021, "Max Verstappen"],
  [2022, "Max Verstappen"],
  [2023, "Max Verstappen"],
  [2024, "Max Verstappen"],
  [2025, "Lando Norris"],
] as const;

export const championNames = [
  ...new Set(championsBySeason.map(([, driver]) => driver)),
];

export const dailyFacts = [
  {
    text: "The first Formula One World Championship race was held at Silverstone on 13 May 1950.",
    source: "https://en.wikipedia.org/wiki/1950_British_Grand_Prix",
    link: "silverstone",
  },
  {
    text: "Ferrari is the only constructor to have competed in every Formula One season since 1950.",
    source: "https://en.wikipedia.org/wiki/Scuderia_Ferrari",
    link: "ferrari",
  },
  {
    text: "Ayrton Senna won six Monaco Grands Prix, a record for the event.",
    source: "https://en.wikipedia.org/wiki/Monaco_Grand_Prix",
    link: "ayrton-senna",
  },
  {
    text: "The 1988 McLaren MP4/4 won 15 of the season's 16 races.",
    source: "https://en.wikipedia.org/wiki/McLaren_MP4/4",
    link: "mclaren-mp4-4",
  },
  {
    text: "The 2023 Red Bull RB19 won 21 of 22 Grands Prix.",
    source: "https://en.wikipedia.org/wiki/Red_Bull_RB19",
    link: "rb19",
  },
  {
    text: "The 2024 calendar had 24 races, the longest Formula One season to date.",
    source: "https://en.wikipedia.org/wiki/2024_Formula_One_World_Championship",
    link: "2024-season",
  },
];

export const historyEvents = [
  {
    month: 5,
    day: 13,
    year: 1950,
    title: "Silverstone hosts the championship opener",
    description:
      "The first World Championship Grand Prix took place at the former RAF airfield in Northamptonshire.",
    link: "silverstone",
    source: "https://en.wikipedia.org/wiki/1950_British_Grand_Prix",
  },
  {
    month: 1,
    day: 17,
    year: 1954,
    title: "Juan Manuel Fangio wins his home Grand Prix",
    description:
      "Fangio won the Argentine Grand Prix in Buenos Aires, beginning his second championship-winning season.",
    link: "juan-manuel-fangio",
    source: "https://en.wikipedia.org/wiki/1954_Argentine_Grand_Prix",
  },
  {
    month: 4,
    day: 21,
    year: 1985,
    title: "Ayrton Senna takes his first Grand Prix victory",
    description:
      "Senna won the Portuguese Grand Prix at Estoril in difficult wet conditions.",
    link: "ayrton-senna",
    source: "https://en.wikipedia.org/wiki/1985_Portuguese_Grand_Prix",
  },
  {
    month: 11,
    day: 13,
    year: 1994,
    title: "Michael Schumacher wins his first world title",
    description:
      "Schumacher secured the 1994 drivers' championship at the season finale in Adelaide.",
    link: "michael-schumacher",
    source: "https://en.wikipedia.org/wiki/1994_Australian_Grand_Prix",
  },
  {
    month: 10,
    day: 8,
    year: 2000,
    title: "Ferrari ends a long drivers' title wait",
    description:
      "Michael Schumacher clinched Ferrari's first drivers' championship since 1979 at Suzuka.",
    link: "ferrari",
    source: "https://en.wikipedia.org/wiki/2000_Japanese_Grand_Prix",
  },
  {
    month: 10,
    day: 12,
    year: 2003,
    title: "Michael Schumacher becomes a six-time champion",
    description:
      "A third-place finish at Suzuka was enough for Schumacher to secure a record sixth title.",
    link: "michael-schumacher",
    source: "https://en.wikipedia.org/wiki/2003_Japanese_Grand_Prix",
  },
  {
    month: 10,
    day: 21,
    year: 2007,
    title: "Kimi Räikkönen wins the title in Brazil",
    description:
      "Räikkönen won the season finale at Interlagos to take the drivers' championship by one point.",
    link: "ferrari",
    source: "https://en.wikipedia.org/wiki/2007_Brazilian_Grand_Prix",
  },
  {
    month: 12,
    day: 12,
    year: 2021,
    title: "Max Verstappen wins his first title",
    description:
      "Verstappen beat Lewis Hamilton in the final race of the season at Abu Dhabi.",
    link: "2021-season",
    source: "https://en.wikipedia.org/wiki/2021_Abu_Dhabi_Grand_Prix",
  },
];

export const gameCards = [
  {
    slug: "champions",
    title: "Champions roll call",
    description:
      "How many of the 35 drivers who have won a title can you name?",
    tag: "Recall",
    icon: "01",
  },
  {
    slug: "driver-photo",
    title: "Name that driver",
    description:
      "Match an F1 great to a source photo, with original illustrated portraits as an offline fallback.",
    tag: "Photo quiz",
    icon: "02",
  },
  {
    slug: "team-mark",
    title: "Team marks",
    description:
      "Recognize the constructor behind a colorway and typographic team mark.",
    tag: "Visual quiz",
    icon: "03",
  },
  {
    slug: "wiki-race",
    title: "WikiRace",
    description:
      "Race between linked archive pages in as few clicks as possible.",
    tag: "Link trail",
    icon: "04",
  },
];

export const articleTitleForSlug = (slug: string) =>
  articleBySlug[slug]?.title ?? slug.replaceAll("-", " ");
