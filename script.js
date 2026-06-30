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
    createCanvas(2000, 1000);
    background("white")

    yield = createSlider(5, 100000, 75, 5);
    yield.position(20, 260);
    yield.size(350);

    for (let i = 0; i < worldData.length; i++) {
        worldData[i][3] = createCheckbox(worldData[i][0] + " - Pop: " + worldData[i][1]);
        worldData[i][3].position(15, 380 + (i * 25))
    }

    button = createButton("Simular");
    button.position(425, 940);
    button.size(100, 50);
    button.mousePressed(run);

}

function draw() {
    //clear()
    noStroke();
    fill("#9ae69a")
    rect(0, 0, 950, 100);
    rect(0, 150, 500, 150);
    rect(0, 350, 320, 300)
    rect(0, 700, 950, 300)
    fill("#e69a9a")
    rect(1000, 600, 1000, 400)

    textAlign(LEFT);
    fill("black");
    textFont('Times New Roman');    
    textSize(70);    
    text("Simulador de detonacion nuclear", 8, 72.5);

    textFont("Courier New");
    textSize(50);
    text("Carga Explosiva", 15, 210)

    textSize(20);
    text(yield.value() + " kt", 375, 265) 

    textAlign(CENTER);
    textSize(80);
    text("Muertos", 200, 800)
    text("Heridos", 750, 800)
    textSize(60);
    textFont("Times New Roman");
    text(deaths, 200, 890)
    text(hurts, 750, 890)

    textAlign(LEFT);
    textSize(20);
    text("Las 4 zonas de la detonacion", 1010, 630)
    text("La bola de fuego: En el primer anillo, todo lo que queda dentro es evaporado, y", 1010, 660)
    text("la probabilidad de fatalidad es del 100%.", 1010, 690)
    text("Anillo de dano severo: La fuerza del impacto es tan fuerte que las estructuras", 1010, 720)
    text("de concreto reforzado colapsan y los afectados son atrapados en los escombros o", 1010, 750)
    text("sufren quemaduras de tercer grado. La probabilidad de fatalidad es alta.", 1010, 780)
    text("Anillo de dano moderado: Casas y construcciones livianas sufren danos", 1010, 810)
    text("estructurales y vehiculos salen despedidos. Se inician incendios simultaneos y", 1010, 840)
    text("los afectados pueden ser danados por los escombros o el fuego. La probabilidad", 1010, 870)
    text("de fatalidad es media.", 1010, 900)
    text("Anillo de dano liviano: Vidrios estallan a kilometros de distancia de la", 1010, 930)
    text("detonacion e individuos no protejidos todavia pueden sufrir dano por la", 1010, 960)
    text("radiacion. La probabilidad de fatalidad es baja.", 1010, 990)
}