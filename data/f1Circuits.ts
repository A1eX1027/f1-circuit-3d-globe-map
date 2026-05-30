export interface F1Circuit {
  id: string;
  name: string;
  nameEn: string;
  country: string;
  city: string;
  latitude: number;
  longitude: number;
  length: string;
  laps: number;
  turns: number;
  firstGrandPrix: number;
  raceDistance: string;
  lapRecord: {
    driver: string;
    time: string;
    year: number;
  };
  circuitMap?: string;
  description: string;
  descriptionEn: string;
  showInOverview: boolean;
  priority: number;
  visibleAtOrBelowDistance?: number;
}

export const F1_CIRCUITS: F1Circuit[] = [
  {
    id: "australia",
    name: "澳大利亚大奖赛",
    nameEn: "Australian Grand Prix",
    country: "Australia",
    city: "Melbourne",
    latitude: -37.8498,
    longitude: 144.9681,
    length: "5.278",
    laps: 58,
    turns: 14,
    firstGrandPrix: 1996,
    raceDistance: "306.124",
    lapRecord: {
      driver: "Sergio Perez",
      time: "1:20.235",
      year: 2023
    },
    circuitMap: "/circuit-maps/australia.jpg",
    description: "阿尔伯特公园赛道位于墨尔本市中心，环绕美丽的阿尔伯特公园湖而建。赛道以其高速弯角和优美的湖泊景观闻名，是F1赛季的传统揭幕战场地。赛道拥有14个弯道，其中包括著名的Turn 10高速右弯和塞纳S弯道组合。",
    descriptionEn: "The Albert Park Circuit is located in the heart of Melbourne, built around the beautiful Albert Park Lake. Known for its high-speed corners and stunning lake views, it's the traditional season opener. The circuit features 14 turns including the famous Turn 10 high-speed right-hander and the Senna S-bend complex.",
    showInOverview: true,
    priority: 1
  },
  {
    id: "bahrain",
    name: "巴林大奖赛",
    nameEn: "Bahrain Grand Prix",
    country: "Bahrain",
    city: "Sakhir",
    latitude: 26.0325,
    longitude: 50.5106,
    length: "5.412",
    laps: 57,
    turns: 15,
    firstGrandPrix: 2004,
    raceDistance: "308.238",
    lapRecord: {
      driver: "Pedro de la Rosa",
      time: "1:31.447",
      year: 2005
    },
    circuitMap: "/circuit-maps/bahrain.jpg",
    description: "巴林国际赛道是中东地区的第一条F1赛道，位于萨基尔沙漠中。赛道以夜间比赛而闻名，璀璨的灯光照亮整个赛道。赛道布局流畅，拥有多个超车点，特别是在长直道后的Turn 10和Turn 14。",
    descriptionEn: "The Bahrain International Circuit was the first F1 track in the Middle East, located in the Sakhir desert. Famous for its night races, the circuit is illuminated by brilliant floodlights. The layout is flowing with multiple overtaking opportunities, particularly at Turn 10 and Turn 14 after the long straights.",
    showInOverview: true,
    priority: 1
  },
  {
    id: "saudi",
    name: "沙特阿拉伯大奖赛",
    nameEn: "Saudi Arabian Grand Prix",
    country: "Saudi Arabia",
    city: "Jeddah",
    latitude: 21.6319,
    longitude: 39.1044,
    length: "6.003",
    laps: 51,
    turns: 27,
    firstGrandPrix: 2016,
    raceDistance: "306.049",
    lapRecord: {
      driver: "Charles Leclerc",
      time: "1:43.009",
      year: 2019
    },
    circuitMap: "/circuit-maps/saudi.jpg",
    description: "吉达滨海赛道是世界上最快的街道赛道，沿着红海海岸线建造。赛道拥有27个弯道，平均时速超过250公里/小时，是对车手技术和勇气的终极考验。赛道的夜间比赛氛围令人难忘。",
    descriptionEn: "The Jeddah Street Circuit is the fastest street circuit in the world, built along the Red Sea coast. With 27 corners and an average speed exceeding 250 km/h, it's the ultimate test of driver skill and bravery. The night race atmosphere is unforgettable.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "azerbaijan",
    name: "阿塞拜疆大奖赛",
    nameEn: "Azerbaijan Grand Prix",
    country: "Azerbaijan",
    city: "Baku",
    latitude: 40.3712,
    longitude: 49.8556,
    length: "6.003",
    laps: 51,
    turns: 20,
    firstGrandPrix: 2016,
    raceDistance: "306.049",
    lapRecord: {
      driver: "Charles Leclerc",
      time: "1:43.009",
      year: 2019
    },
    circuitMap: "/circuit-maps/azerbaijan.jpg",
    description: "巴库城市赛道结合了历史悠久的城墙老城区和现代化的海滨大道。赛道拥有F1最长的直道之一，超过2.2公里，创造了高速超车的机会。赛道以其独特的氛围和挑战性的布局而闻名。",
    descriptionEn: "The Baku City Circuit combines the historic walled Old City with modern waterfront boulevards. Featuring one of F1's longest straights (over 2.2 km), it creates high-speed overtaking opportunities. Known for its unique atmosphere and challenging layout.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "spain",
    name: "西班牙大奖赛",
    nameEn: "Spanish Grand Prix",
    country: "Spain",
    city: "Montmelo",
    latitude: 41.5711,
    longitude: 2.2571,
    length: "4.655",
    laps: 66,
    turns: 16,
    firstGrandPrix: 1991,
    raceDistance: "307.104",
    lapRecord: {
      driver: "Max Verstappen",
      time: "1:16.330",
      year: 2023
    },
    circuitMap: "/circuit-maps/spain.jpg",
    description: "巴塞罗那-加泰罗尼亚赛道是F1车队进行季前测试的传统场地，被认为是最全面的测试赛道。赛道布局均衡，包含各种类型的弯道，从高速S弯到低速发夹弯。赛道的Turn 3是一个标志性的高速右弯。",
    descriptionEn: "Circuit de Barcelona-Catalunya is the traditional pre-season testing venue for F1 teams and considered the most comprehensive test track. The layout is balanced with all types of corners, from high-speed S-bends to slow hairpins. Turn 3 is an iconic high-speed right-hander.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "monaco",
    name: "摩纳哥大奖赛",
    nameEn: "Monaco Grand Prix",
    country: "Monaco",
    city: "Monte Carlo",
    latitude: 43.7347,
    longitude: 7.4206,
    length: "3.337",
    laps: 78,
    turns: 19,
    firstGrandPrix: 1950,
    raceDistance: "260.286",
    lapRecord: {
      driver: "Lewis Hamilton",
      time: "1:12.909",
      year: 2021
    },
    circuitMap: "/circuit-maps/monaco.png",
    description: "摩纳哥大奖赛是F1日历上最负盛名的赛事，在蒙特卡洛的街道上举行。赛道狭窄曲折，是对车手技术的最高考验。著名的弯道包括隧道入口、泳池弯道和Loews发夹弯。摩纳哥的围场派对和豪华游艇使其成为最具魅力的分站赛。",
    descriptionEn: "The Monaco Grand Prix is the most prestigious race on the F1 calendar, held on the streets of Monte Carlo. The narrow, twisty track is the ultimate test of driver skill and precision. The circuit runs through the streets of Monte Carlo, with famous corners like the tunnel, swimming pool, and the Loews hairpin.",
    showInOverview: true,
    priority: 1
  },
  {
    id: "canada",
    name: "加拿大大奖赛",
    nameEn: "Canadian Grand Prix",
    country: "Canada",
    city: "Montreal",
    latitude: 45.5061,
    longitude: -73.5267,
    length: "4.361",
    laps: 70,
    turns: 14,
    firstGrandPrix: 1978,
    raceDistance: "305.27",
    lapRecord: {
      driver: "Valtteri Bottas",
      time: "1:13.078",
      year: 2019
    },
    circuitMap: "/circuit-maps/australia.jpg",
    description: "吉尔斯·维伦纽夫赛道位于蒙特利尔的Île Notre-Dame岛上。赛道以其长直道和著名的冠军墙而闻名，许多车手在这里挑战极限。赛道的特点是高速Parc直道和技术要求很高的Hairpin弯道。",
    descriptionEn: "Circuit Gilles Villeneuve is located on Notre Dame Island in Montreal. The track is famous for its long straights and the Wall of Champions, where many drivers have tested their limits. Features include the high-speed Parc straight and the technically demanding Hairpin.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "austria",
    name: "奥地利大奖赛",
    nameEn: "Austrian Grand Prix",
    country: "Austria",
    city: "Spielberg",
    latitude: 47.2197,
    longitude: 14.7647,
    length: "4.318",
    laps: 71,
    turns: 10,
    firstGrandPrix: 1970,
    raceDistance: "306.452",
    lapRecord: {
      driver: "Valtteri Bottas",
      time: "1:05.619",
      year: 2018
    },
    circuitMap: "/circuit-maps/austria.jpg",
    description: "红牛环赛道位于奥地利斯皮尔伯格的阿尔卑斯山脉中，海拔超过700米。赛道短小精悍，只有10个弯道，但平均速度很高。赛道的特点是长直道和快速连续弯，为观众提供了绝佳的观赛体验。",
    descriptionEn: "The Red Bull Ring is located in the Austrian Alps near Spielberg, at an altitude of over 700 meters. Short and compact with only 10 corners, but high average speed. Features long straights and quick succession of corners, providing excellent viewing for spectators.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "greatbritain",
    name: "英国大奖赛",
    nameEn: "British Grand Prix",
    country: "United Kingdom",
    city: "Silverstone",
    latitude: 52.0732,
    longitude: -1.0142,
    length: "5.891",
    laps: 52,
    turns: 18,
    firstGrandPrix: 1950,
    raceDistance: "306.198",
    lapRecord: {
      driver: "Lewis Hamilton",
      time: "1:28.133",
      year: 2021
    },
    circuitMap: "/circuit-maps/greatbritain.jpg",
    description: "银石赛道是英国赛车运动的圣地，也是1950年首届F1世界锦标赛的举办地。赛道以其高速弯道组合而闻名，特别是Maggots、Becketts和Chapel连续弯道，被认为是世界上最好的赛车弯道之一。",
    descriptionEn: "Silverstone is the home of British motorsport and hosted the first F1 World Championship race in 1950. The track is famous for its high-speed corner combinations, particularly Maggots, Becketts, and Chapel, considered some of the best racing corners in the world.",
    showInOverview: true,
    priority: 1
  },
  {
    id: "hungary",
    name: "匈牙利大奖赛",
    nameEn: "Hungarian Grand Prix",
    country: "Hungary",
    city: "Mogyorod",
    latitude: 47.5789,
    longitude: 19.2486,
    length: "4.381",
    laps: 70,
    turns: 14,
    firstGrandPrix: 1986,
    raceDistance: "306.63",
    lapRecord: {
      driver: "Lewis Hamilton",
      time: "1:16.627",
      year: 2020
    },
    circuitMap: "/circuit-maps/hungary.jpg",
    description: "匈牙利赛道被称为没有建筑物的摩纳哥，是一条技术性非常强的赛道。赛道狭窄曲折，超车机会有限，因此排位赛成绩至关重要。赛道的特点是一系列慢速弯角和紧凑的布局。",
    descriptionEn: "The Hungaroring is known as 'Monaco without buildings' - a highly technical circuit. Narrow and twisty with limited overtaking opportunities, making qualifying crucial. Features a series of slow corners and a tight layout.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "belgium",
    name: "比利时大奖赛",
    nameEn: "Belgian Grand Prix",
    country: "Belgium",
    city: "Stavelot",
    latitude: 50.4375,
    longitude: 5.9714,
    length: "7.004",
    laps: 44,
    turns: 20,
    firstGrandPrix: 1950,
    raceDistance: "308.052",
    lapRecord: {
      driver: "Valtteri Bottas",
      time: "1:46.286",
      year: 2018
    },
    circuitMap: "/circuit-maps/belgium.jpg",
    description: "斯帕-弗朗科尔尚赛道是F1日历上最长的赛道，以其传奇的Eau Rouge-Raidillon弯道而闻名。赛道穿越比利时 Ardennes森林，风景如画。Eau Rouge是一个陡峭的上坡弯道，需要车手在高速下精准操控。",
    descriptionEn: "Circuit de Spa-Francorchamps is the longest track on the F1 calendar, famous for its legendary Eau Rouge-Raidillon corner. The track winds through the Belgian Ardennes forest with stunning scenery. Eau Rouge is a steep uphill corner requiring precise handling at high speed.",
    showInOverview: true,
    priority: 1
  },
  {
    id: "netherlands",
    name: "荷兰大奖赛",
    nameEn: "Dutch Grand Prix",
    country: "Netherlands",
    city: "Zandvoort",
    latitude: 52.3889,
    longitude: 4.5439,
    length: "4.259",
    laps: 72,
    turns: 14,
    firstGrandPrix: 1952,
    raceDistance: "306.587",
    lapRecord: {
      driver: "Lewis Hamilton",
      time: "1:11.097",
      year: 2021
    },
    circuitMap: "/circuit-maps/netherlands.jpg",
    description: "赞德沃特赛道位于荷兰北海沿岸，以其独特的倾斜弯道和热情的橙色车迷而闻名。赛道的特点是高速弯道和短直道的组合，创造了激烈的轮对轮竞争。",
    descriptionEn: "Circuit Zandvoort is located on the Dutch North Sea coast, famous for its unique banked corners and passionate orange-clad fans. The track features a combination of high-speed corners and short straights, creating intense wheel-to-wheel racing.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "italy",
    name: "意大利大奖赛",
    nameEn: "Italian Grand Prix",
    country: "Italy",
    city: "Monza",
    latitude: 45.6156,
    longitude: 9.2811,
    length: "5.793",
    laps: 53,
    turns: 11,
    firstGrandPrix: 1950,
    raceDistance: "306.72",
    lapRecord: {
      driver: "Rubens Barrichello",
      time: "1:21.046",
      year: 2004
    },
    circuitMap: "/circuit-maps/italy.jpg",
    description: "蒙扎国家赛车场是F1速度最快的赛道，被称为速度圣殿。赛道拥有超长的直道和快速弯道，平均时速超过240公里。这里是法拉利车队的主场，热情的Tifosi车迷营造出无与伦比的氛围。",
    descriptionEn: "Autodromo Nazionale Monza is F1's fastest circuit, known as the 'Temple of Speed'. With long straights and fast corners, average speed exceeds 240 km/h. It's Ferrari's home race with passionate Tifosi fans creating an unparalleled atmosphere.",
    showInOverview: true,
    priority: 1
  },
  {
    id: "china",
    name: "中国大奖赛",
    nameEn: "Chinese Grand Prix",
    country: "China",
    city: "Shanghai",
    latitude: 31.3389,
    longitude: 121.2200,
    length: "5.451",
    laps: 56,
    turns: 16,
    firstGrandPrix: 2004,
    raceDistance: "305.256",
    lapRecord: {
      driver: "Lewis Hamilton",
      time: "1:35.766",
      year: 2019
    },
    circuitMap: "/circuit-maps/china.png",
    description: "上海国际赛车场是F1日历上最具挑战性的赛道之一。赛道最著名的特征是锤头弯（Turn 1-2-3），这是一个复杂的S形弯道组合。赛道还拥有F1最长的直道（超过1.2公里），为超车提供了绝佳机会。",
    descriptionEn: "The Shanghai International Circuit is one of the most challenging tracks on the F1 calendar. Its most famous feature is the 'Hammerhead' (Turns 1-2-3), a complex S-bend sequence. The circuit also features F1's longest straight (over 1.2 km), providing excellent overtaking opportunities.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "japan",
    name: "日本大奖赛",
    nameEn: "Japanese Grand Prix",
    country: "Japan",
    city: "Suzuka",
    latitude: 34.8441,
    longitude: 136.5425,
    length: "5.807",
    laps: 53,
    turns: 18,
    firstGrandPrix: 1987,
    raceDistance: "307.771",
    lapRecord: {
      driver: "Lewis Hamilton",
      time: "1:30.983",
      year: 2019
    },
    circuitMap: "/circuit-maps/japan.jpg",
    description: "铃鹿赛道是世界上最具传奇色彩的赛道之一，以其独特的8字形布局而闻名。赛道的标志性弯道包括高速的130R弯和技术要求极高的Esses连续弯道。铃鹿是许多经典F1时刻的发生地，也是车迷们最喜爱的赛道之一。",
    descriptionEn: "Suzuka Circuit is one of the most legendary tracks in the world, famous for its unique figure-eight layout. Iconic corners include the high-speed 130R and the technically demanding Esses sequence. Suzuka has been the scene of many classic F1 moments and is a favorite among fans.",
    showInOverview: true,
    priority: 1
  },
  {
    id: "singapore",
    name: "新加坡大奖赛",
    nameEn: "Singapore Grand Prix",
    country: "Singapore",
    city: "Singapore",
    latitude: 1.2914,
    longitude: 103.8636,
    length: "4.94",
    laps: 62,
    turns: 23,
    firstGrandPrix: 2008,
    raceDistance: "306.143",
    lapRecord: {
      driver: "Lewis Hamilton",
      time: "1:41.905",
      year: 2018
    },
    circuitMap: "/circuit-maps/singapore.jpg",
    description: "新加坡大奖赛是F1历史上首个夜间比赛，在滨海湾街道上举行。赛道被璀璨的灯光照亮，穿越新加坡最著名的地标。高温高湿的环境对车手是巨大挑战，而赛道的23个弯道要求极高的精准度。",
    descriptionEn: "The Singapore Grand Prix was F1's first night race, held on the Marina Bay street circuit. Illuminated by brilliant lights, it winds through Singapore's most famous landmarks. The hot and humid conditions challenge drivers, while 23 corners demand extreme precision.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "usa",
    name: "美国大奖赛",
    nameEn: "United States Grand Prix",
    country: "United States",
    city: "Austin",
    latitude: 30.1375,
    longitude: -97.6400,
    length: "5.513",
    laps: 56,
    turns: 20,
    firstGrandPrix: 2012,
    raceDistance: "308.405",
    lapRecord: {
      driver: "Charles Leclerc",
      time: "1:36.169",
      year: 2019
    },
    circuitMap: "/circuit-maps/usa.jpg",
    description: "美洲赛道位于德克萨斯州奥斯汀，是一条现代化的赛道，模仿了世界上其他著名赛道的特点。赛道的标志性特征是第一赛段的爬坡和体育场路段，为观众提供了绝佳的观赛体验。",
    descriptionEn: "Circuit of the Americas in Austin, Texas, is a modern track that incorporates features from other famous circuits worldwide. Iconic features include the first sector climb and the stadium section, providing excellent viewing for spectators.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "mexico",
    name: "墨西哥大奖赛",
    nameEn: "Mexican Grand Prix",
    country: "Mexico",
    city: "Mexico City",
    latitude: 19.4050,
    longitude: -99.0933,
    length: "4.304",
    laps: 71,
    turns: 17,
    firstGrandPrix: 1963,
    raceDistance: "305.354",
    lapRecord: {
      driver: "Valtteri Bottas",
      time: "1:17.774",
      year: 2021
    },
    circuitMap: "/circuit-maps/mexico.jpg",
    description: "墨西哥城赛道位于海拔超过2200米的高原上，是F1海拔最高的赛道。稀薄的空气对引擎性能和车手体能都是巨大挑战。赛道拥有热情洋溢的车迷和一个独特的体育场弯道。",
    descriptionEn: "The Mexico City track sits at over 2,200 meters above sea level, making it F1's highest altitude circuit. Thin air challenges engine performance and driver fitness. Features passionate fans and a unique stadium section.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "brazil",
    name: "巴西大奖赛",
    nameEn: "Brazilian Grand Prix",
    country: "Brazil",
    city: "Sao Paulo",
    latitude: -23.7011,
    longitude: -46.6978,
    length: "4.309",
    laps: 71,
    turns: 15,
    firstGrandPrix: 1973,
    raceDistance: "305.879",
    lapRecord: {
      driver: "Valtteri Bottas",
      time: "1:10.540",
      year: 2018
    },
    circuitMap: "/circuit-maps/brazil.jpg",
    description: "因特拉各斯赛道位于圣保罗，是F1最具标志性的赛道之一。赛道以其上下起伏的海拔变化和紧凑的布局而闻名。热情的巴西车迷创造出无与伦比的氛围，特别是在Senna S弯道和最后一个弯道。",
    descriptionEn: "Interlagos in Sao Paulo is one of F1's most iconic circuits. Known for its elevation changes and tight layout. Passionate Brazilian fans create an incredible atmosphere, especially at the Senna S-bend and final corner.",
    showInOverview: true,
    priority: 1
  },
  {
    id: "lasvegas",
    name: "拉斯维加斯大奖赛",
    nameEn: "Las Vegas Grand Prix",
    country: "United States",
    city: "Las Vegas",
    latitude: 36.1147,
    longitude: -115.1722,
    length: "6.201",
    laps: 50,
    turns: 17,
    firstGrandPrix: 2023,
    raceDistance: "310.05",
    lapRecord: {
      driver: "Max Verstappen",
      time: "1:33.901",
      year: 2023
    },
    circuitMap: "/circuit-maps/lasvegas.png",
    description: "拉斯维加斯大奖赛是F1最具娱乐性的赛事之一，在著名的拉斯维加斯大道上举行。赛道穿越标志性的赌场和酒店，创造出独特的夜间比赛氛围。长直道和高速弯道为超车提供了绝佳机会。",
    descriptionEn: "The Las Vegas Grand Prix is one of F1's most entertaining events, held on the famous Las Vegas Strip. The circuit passes iconic casinos and hotels, creating a unique night race atmosphere. Long straights and high-speed corners provide excellent overtaking opportunities.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "qatar",
    name: "卡塔尔大奖赛",
    nameEn: "Qatar Grand Prix",
    country: "Qatar",
    city: "Lusail",
    latitude: 25.4642,
    longitude: 51.4556,
    length: "5.419",
    laps: 57,
    turns: 16,
    firstGrandPrix: 2021,
    raceDistance: "308.611",
    lapRecord: {
      driver: "Max Verstappen",
      time: "1:27.428",
      year: 2023
    },
    circuitMap: "/circuit-maps/qatar.jpg",
    description: "卢塞尔国际赛道是卡塔尔的第一条F1赛道，为2022年世界杯而建。赛道设计现代化，拥有16个弯道和一条长直道。夜间比赛的灯光效果令人印象深刻。",
    descriptionEn: "Lusail International Circuit is Qatar's first F1 track, built for the 2022 World Cup. The modern design features 16 corners and a long straight. The night race lighting is impressive.",
    showInOverview: true,
    priority: 2
  },
  {
    id: "abudhabi",
    name: "阿布扎比大奖赛",
    nameEn: "Abu Dhabi Grand Prix",
    country: "United Arab Emirates",
    city: "Yas Island",
    latitude: 24.4672,
    longitude: 54.6031,
    length: "5.554",
    laps: 55,
    turns: 21,
    firstGrandPrix: 2009,
    raceDistance: "305.355",
    lapRecord: {
      driver: "Lewis Hamilton",
      time: "1:40.279",
      year: 2019
    },
    circuitMap: "/circuit-maps/abudhabi.jpg",
    description: "亚斯码头赛道是F1赛季的收官战场地，位于阿布扎比的亚斯岛上。赛道融合了高速直道和技术性弯道，环绕着亚斯酒店。夜间比赛的氛围令人难忘，冠军在这里诞生。",
    descriptionEn: "Yas Marina Circuit hosts F1's season finale on Yas Island, Abu Dhabi. The track combines high-speed straights with technical corners, wrapping around the Yas Hotel. The night race atmosphere is unforgettable, where championships are decided.",
    showInOverview: true,
    priority: 1
  }
];

export function getCircuitById(id: string): F1Circuit | undefined {
  return F1_CIRCUITS.find(circuit => circuit.id === id);
}

export function getOverviewCircuits(): F1Circuit[] {
  return F1_CIRCUITS.filter(circuit => circuit.showInOverview);
}
