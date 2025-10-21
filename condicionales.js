// priemra forma de crear un sistema condicionado:
const variableExample = 'maneskin';

const conditioneitor = () => {
    // esta es la forma menos optima de condicionar un resultado   
    if(variableExample === 'exampleText') {
        return console.log('It is true')
    } else if (variableExample === 'sugarbaby') {
        return console.log('It is false')
    } else if (variableExample === 'maneskin') {
        return console.log('not is false & not is true')
    } else {
        return console.log('It is false');
    }
}

conditioneitor();

// segunda forma de crear un sistema condicionado:

const numberVariables = 33;

let formObject = numberVariables;

switch (formObject) {
    case 33:
        console.log(`this ${formObject} is true`)
        break;
    case 34:
        console.log('It is false');
        break;
    case 35:
        console.log('It is false');
        break;
    default:
        console.log('It is false');
        break;
}