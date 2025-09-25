
const Electric = {
    name: 'lamp',
    power: '50',
}

const lamp = Object.create(Electric);
lamp.brightness = '50';

function CheckElectricProperties (brightness, lamp) {
    return lamp.hasOwnProperty(brightness)
}

console.log(CheckElectricProperties('brightness', lamp)); 