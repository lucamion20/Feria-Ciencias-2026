let Carga;

let worldData = [
    ["Moscow, Russia", 13100000],
    ["Paris, France", 2040000],
    ["Beijing, China", 222000000],
    ["Tel Aviv, Israel", 494900],
    ["New York, USA", 8500000],
    ["London, England", 9100000],
    ["Pyongyang, North Korea", 3200000],
    ["Mumbai, India", 14400000], 
    ["Karachi, Pakistan", 18800000],
    ["CABA, Argentina", 3100000]
]

function setup() {
    createCanvas(1000, 300);
    background("cyan")
    textFont('Times New Roman');
    textSize(40);

    text("Carga Explosiva", 0, 45)
    Carga = createSlider(0, 255);
    Carga.position(10, 70);
    Carga.size(200);
}

function draw() {
}