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

