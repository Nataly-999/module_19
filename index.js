class Electric {
    constructor(ownName, power, isTurned) {
        // console.log(ownName, power, isTurned);
        this.name = ownName; //название
        this.power = power ? power : 220;
        this.isTurned = isTurned; //прибор выключен
    }

    turnOn() {
        this.isTurned = true;
        console.log(`Прибор ${this.name} включен. Мощность: ${this.power} Вт`);
    }

    turnOff() {
        this.isTurned = false;
        console.log(`Прибор ${this.name} выключен. Мощность: ${this.power} Вт`);
    }
}


class LihgtElectric extends Electric {
    constructor(brightness, ownName, power, isTurned){
        super(ownName, power, isTurned);
        this.brightness = brightness; //Яркость прибора
    }

    measure(lumens=10) {
        this.brightness = lumens;
        console.log(`Прибор ${this.name} светит на ${this.brightness}`);
    }
}

class TechnicalElectric extends Electric {
    constructor(isPortable, ownName, power, isTurned){
        super(ownName, power, isTurned);
        this.isPortable = isPortable;
    }

    sleep(){
        console.log(`Прибор ${this.name} переведен в спящий режим`)
        this.power *= 2; //уменьшаем мощность 
    }
}

const lamp = new LihgtElectric (50, 'Лампа', 50, false);
lamp.turnOn(); //Лампа включена
lamp.turnOff(); //Лампа выключена
lamp.measure();


const computer = new TechnicalElectric (true,'Компьютер', 550, true);
computer.turnOn(); //Компьютер включен
computer.turnOff(); //Компьютер выключен*/
computer.sleep();


/*function Electric (name, power) {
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
computer.turnOut(); //Компьютер выключен*/