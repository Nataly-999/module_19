
const Electric = {
    name: 'lamp',
    power: '50',
}

const lamp = Object.create(Electric);
lamp.brightness = '50';

function ElectricProperties (lamp) {
    for (let key in lamp) {
        if (lamp.hasOwnProperty(key)) {
            console.log(key); 
        }   
    }
}