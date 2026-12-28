//ESTE MENSAJE APARECERÁ EN LA CONSOLA CUANDO SE EJECUTE EL PROYECTO
//console.log("¡Hola, Códica!");
import _ from 'lodash';
//Encontrar elementos comunes entre dos arreglos
const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
const commonElements = _.intersection(array1, array2);
console.log(commonElements);

//Capitalizar texto
const text = "hola, mundo!";
const capitalizedText = _.capitalize(text);
console.log(capitalizedText);

//Capitalizar la primera letra de cada palabra
const sentence = "este es un ejemplo de capitalización";
const capitalizedSentence = _.startCase(sentence);
console.log(capitalizedSentence);


console.log(_.last(['uno', 'dos']));
