//Ex1
/*var x = 5 
let y = 10 
const z = 15 

x = 10
y = 15 
z = 20
*/
// On remarque qu'on ne peut pas changer la valeur d'une constante z.
//Ex2
/*function testScope() { 
if (true) { 
var a = "var visible partout"; 
let b = "let visible ici seulement"; 
} 
console.log(a); 
console.log(b); // Pourquoi erreur ? 
} 
testScope(); 
*/
// On remarque que let existe que dans le bloc if et non pas a l'exterieure.

//Ex3
/*
function sayHello(name) { 
return `Bonjour ${name}`; 
} 
const sayHelloArrow = (name) => `Bonjour ${name}`; 
*/
//La fonction fleches est utilisee pour faire des fonctions simples à une ligne et ne possede pas d'objet arguments et ne peut pas etre utiliser comme constructeur alors que la fonction classique peut faire cela.

//Ex4
/*const person = { 
  name: "Sara", 
  sayHello: function () { 
    console.log("Bonjour " + this.name); 
  }, 
  sayHelloArrow: () => { 
    console.log("Bonjour " + this.name); 
  }, 
}; 
 
person.sayHello(); 
person.sayHelloArrow(); 
//La fonction flechee n'a pas acces aux this alors que la fonction simple a acces.
*/

//Etape 2 :
// index.js 
/*
import message, { PI, carre } from "./mathUtils.js"; 
 
message(); //  Module mathUtils chargé ! 
console.log("PI =", PI); 
console.log("Carré de 5 =", carre(5)); 
*/

//Ex5
/*
const fruits = ["pomme", "banane", "orange"]; 
fruits.push("kiwi"); 
fruits.pop(); 
console.log(fruits); 
//.push ajoute un element, .pop enleve un element.
*/

//Ex6
/*
const nums = [1, 2, 3, 4, 5]; 
 
// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2)); 
 
// Garde seulement les nombres pairs 
console.log(nums.filter(n => n % 2 === 0)); 
 
// Calcule la somme totale 
console.log(nums.reduce((sum, n) => sum + n, 0));


//Ex7
console.log(nums.find(n => n > 3)); 
console.log(nums.some(n => n < 0)); 
console.log(nums.every(n => n > 0));
//.some : Vérifie si au moins un élément satisfait une condition
//.find : Trouve le premier élément qui satisfait une condition
//.every : Vérifie si tous les éléments satisfont une condition
*/

//Ex8
/*
const user = { id: 1, name: "Ali", city: "Rabat" }; 
 
// Déstructuration 
const { name, city } = user; 
console.log(`${name} habite à ${city}`); 
 
// Renommage 
const { name: fullName, ...rest } = user; 
console.log(fullName); 
console.log(rest); 
//Déstructuration = extraire des propriétés d'un objet dans des variables
//Renommage = donner un nouveau nom aux variables extraites
//Rest (...) = récupérer les propriétés non extraites dans un nouvel objet
*/

//Ex9 - Promise simple 
/*
const p = new Promise((resolve) => { 
  setTimeout(() => resolve("Opération terminée !"), 2000); 
}); 
 
p.then(result => console.log(result)); 
// setTimeout c'est pour retarder l'affichage du message en ms.
*/

//Ex10 - async/await 
/*
async function getUsers() { 
  try { 
    const res = await 
fetch("https://jsonplaceholder.typicode.com/users"); 
    const data = await res.json(); 
    console.log(data); 
  } catch (e) { 
    console.error("Erreur :", e.message); 
  } 
} 
 
getUsers();
*/

//Ex11 - Template literals
/*
const name = "Nadia"; 
const hour = new Date().getHours(); 
console.log(`Bonjour ${name}, il est ${hour}h`); 
*/

//Ex12 - Spread / Rest 
/*
const arr1 = [1, 2]; 
const arr2 = [...arr1, 3, 4]; 
console.log(arr2); 
function sum(...numbers) { 
return numbers.reduce((a, b) => a + b, 0); 
} 
console.log(sum(1, 2, 3, 4)); 
*/

//Ex13 - Optional chaining et Nullish coalescing 
/*
const settings = { theme: null }; 
console.log(settings.theme ?? "light"); // light 
const user2 = { profile: { email: "x@y.com" } }; 
console.log(user2.profile?.email); // x@y.com 
console.log(user2.address?.city);  // undefined 
*/

//Gestion des produits

const produits = [ 
{ nom: "Lait", prix: 10, expireLe: "2025-12-01" }, 
{ nom: "Yaourt", prix: 5, expireLe: "2024-01-01" }, 
{ nom: "Jus", prix: 8, expireLe: "2026-02-15" }, 
]; 
const aujourdHui = new Date(); 
const valides = produits.filter(p => new Date(p.expireLe) > 
aujourdHui); 
const total = valides.reduce((s, p) => s + p.prix, 0); 
console.log("Produits valides :", valides); 
console.log("Total :", total, "DH"); 