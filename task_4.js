
function Electric (name, power) {
    this.name = name, //название
    this.power = power, //мощность
    this.isTurned = false; //прибор выключен
}


function LihgtElectric (name, power, brightness) {
    this.name = name, //название
    this.power = power, //мощность
    this.isTurned = false; //прибор выключен
    this.brightness = brightness; //Яркость прибора
}

LihgtElectric.prototype = new Electric ();

function TechnicalElectric (name, power, isPortable) {
    this.name = name, //название
    this.power = power, //мощность
    this.isTurned = false; //прибор выключен
    this.isPortable = isPortable; //   
}

TechnicalElectric = new Electric ();


Electric.prototype.turnOn = function () {
    if (!this.isTurned) {
        this.isTurned = true;
        console.log('Прибор ${this.name}  включен. Мощность: ${this.power} Вт');
    }
    else {
        console.log('Прибор ${this.name}  уже включен');
    }
}

Electric.prototype.turnOut = function () {
    if (this.isTurned) {
        this.isTurned = false;
        console.log('Прибор ${this.name}  выключен');
    }
    else {
        console.log('Прибор ${this.name}  уже выключен');
    }
}

const lamp = new LihgtElectric('Лампа', '50', 'Ярко');

//const lamp = new Electric ('Лампа', 50);
const computer = new Electric ('Компьютер', 550);

lamp.turnOn(); //Лампа включена
computer.turnOn(); //Компьютер включен
lamp.turnOut(); //Лампа выключена
computer.turnOut(); //Компьютер выключен