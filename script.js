let yield;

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
    console.log("Total Deaths: " + floor(deathCount));
    console.log("Total Hurt: " + floor(hurtCount));
}

function setup() {
    createCanvas(1000, 1000);
    background("white")
    textFont('Times New Roman');
    
    fill("#8CE68C")
    noStroke();
    rect(0, 0, 600, 100);
    rect(0, 150, 500, 175);
    rect(0, 400, 300, 400)
    textSize(70);
    fill("black");
    text("Mierda con Caca", 15, 72.5);

    textFont("Courier New");
    textSize(40);
    text("Carga Explosiva", 15, 200)
    yield = createSlider(10, 1000);
    yield.position(10, 225);
    yield.size(200);

    for (let i = 0; i < worldData.length; i++) {
        worldData[i][3] = createCheckbox(worldData[i][0])
    }
}

function draw() {
}