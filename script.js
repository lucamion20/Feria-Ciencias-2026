let yield;
let button;
let myImage;
let deaths = 0;
let hurts = 0;

let worldData = [
    ["Moscow, Russia", 13100000, 5080, "checkbox"],
    ["Paris, France", 2040000, 19400, "checkbox"],
    ["Beijing, China", 222000000, 1300, "checkbox"],
    ["Tel Aviv, Israel", 494900, 9500, "checkbox"],
    ["New York, USA", 8500000, 11300, "checkbox"],
    ["London, England", 9100000, 5700, "checkbox"],
    ["Pyongyang, North Korea", 3200000, 3800, "checkbox"],
    ["Mumbai, India", 14400000, 20600, "checkbox"],
    ["Karachi, Pakistan", 18800000, 5700, "checkbox"],
    ["CABA, Argentina", 3100000, 15100, "checkbox"]
]

function fireballCalc(yield, stage) {
    radius = 0.1 * Math.pow(yield, 0.33);
    area = Math.PI * Math.pow(radius*stage, 2);
    return area
}

function killCount(city, area) {
    casualties = area * city[2];
    if (casualties > city[1]) {
        casualties = city[1]
    }
    return casualties
}

function run() {
    let deathCount = 0;
    let hurtCount = 0;
    for (let i = 0; i < worldData.length; i++) {
        if (worldData[i][3].checked()) {
            let area1 = fireballCalc(yield.value(), 1);
            let area2 = fireballCalc(yield.value(), 2);
            let area3 = fireballCalc(yield.value(), 3);
            let area4 = fireballCalc(yield.value(), 4);
            
            let tempDeaths = 0
            let tempHurts = 0

            tempDeaths += killCount(worldData[i], area1);
            tempDeaths += (killCount(worldData[i], area2)/4*3) - tempDeaths;
            tempDeaths += (killCount(worldData[i], area3)/2) - tempDeaths;
            tempDeaths += (killCount(worldData[i], area4)/4)- tempDeaths;

            tempHurts += (killCount(worldData[i], area2)/4) - tempHurts;
            tempHurts += (killCount(worldData[i], area3)/2) - tempHurts;
            tempHurts += (killCount(worldData[i], area4)/4*3)- tempHurts;

            deathCount += tempDeaths;
            hurtCount += tempHurts;
        }
    }
    deaths = floor(deathCount);
    hurts = floor(hurtCount);
}

function setup() {
    createCanvas(2010, 1125);
    background("white")

    yield = createSlider(5, 100000, 75, 5);
    yield.position(260, 270);
    yield.size(350);

    for (let i = 0; i < worldData.length; i++) {
        worldData[i][3] = createCheckbox(worldData[i][0] + " - Pop: " + worldData[i][1], );
        worldData[i][3].position(230, 380 + (i * 48))
        worldData[i][3].style('font-size', '30px');
    }

    button = createButton("Simular");
    button.position(445, 1040);
    button.size(100, 50);
    button.style('font-size', '25px');
    button.mousePressed(run);

}

function draw() {
    //clear()
    noStroke();
    fill("#aafdaa")
    rect(0, 0, 970, 120);
    rect(225, 150, 520, 170);
    rect(200, 350, 570, 510)
    rect(0, 880, 970, 225)
    fill("#faa9a9")
    rect(990, 600, 1010, 505)

    fill("#9ae69a")
    rect(10, 10, 950, 100);
    rect(235, 160, 500, 150);
    rect(210, 360, 550, 490)
    rect(10, 890, 950, 205)
    fill("#7dbd7d")
    rect(40, 910, 370, 165)
    rect(560, 910, 370, 165)
    fill("#e69a9a")
    rect(1000, 610, 990, 485)

    textAlign(LEFT);
    fill("black");
    textFont('Times New Roman');    
    textSize(70);    
    text("Simulador de detonacion nuclear", 20, 80);

    textFont("Courier New");
    textSize(50);
    text("Carga Explosiva", 260, 225)

    textSize(20);
    text(yield.value() + " kt", 615, 275) 

    textAlign(CENTER);
    textSize(80);
    text("Muertos", 225, 975)
    text("Heridos", 750, 975)
    textSize(60);
    textFont("Times New Roman");
    text(deaths, 225, 1060)
    text(hurts, 750, 1060)

    textAlign(LEFT);
    textSize(30);
    text("Las 4 zonas de la detonacion", 1010, 640)
    text("La bola de fuego: En el primer anillo, todo lo que queda dentro es evaporado, y", 1010, 675)
    text("la probabilidad de fatalidad es del 100%.", 1010, 710)
    text("Anillo de dano severo: La fuerza del impacto es tan fuerte que las estructuras", 1010, 745)
    text("de concreto reforzado colapsan y los afectados son atrapados en los escombros o", 1010, 780)
    text("sufren quemaduras de tercer grado. La probabilidad de fatalidad es alta.", 1010, 815)
    text("Anillo de dano moderado: Casas y construcciones livianas sufren danos", 1010, 850)
    text("estructurales y vehiculos salen despedidos. Se inician incendios simultaneos y", 1010, 885)
    text("los afectados pueden ser danados por los escombros o el fuego. La probabilidad", 1010, 920)
    text("de fatalidad es media.", 1010, 955)
    text("Anillo de dano liviano: Vidrios estallan a kilometros de distancia de la", 1010, 990)
    text("detonacion e individuos no protejidos todavia pueden sufrir dano por la", 1010, 1025)
    text("radiacion. La probabilidad de fatalidad es baja.", 1010, 1060)
}