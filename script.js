// Filter / Map / Sort / Reduce

const tour = [
    {name: 'Samarqand tarixi', price: 500000, day:2, rating: 4},
    {name: "Buxoro Mo'jizalari", price: 350000, day: 1, rating: 4.5},
    {name: "Xiva Sayohati", price: 700000, day: 3, rating: 4.9},
    {name: "Toshkent City Tour", price: 200000, day: 1, rating: 4.2},
]

//Filter - "Narxi 400.000 dan qimmat turlar"
const expensiveTours = tour.filter((tours) => {
    return tours.price > 400000
})
console.log(expensiveTours)


//Map - "20% skidka"
const skidka = tour.map(tours => (
    {name: tours.name, eskiNarx: tours.price, yangiNarx: tours.price * 0.8  
}));
console.log(skidka)


//Sort - "Narxi arzonidan qimmatiga"
const arzon = tour.sort((a, b) => {
    return a.price - b.price
});
console.log(arzon)


//Reduce - "Jami summa"
const jami = tour.reduce((sum, t) => sum + t.price, 0);
console.log(`Jami summa : ${jami}`)

//Reduce - "O'rtacha reytingi"
const ortacha = tour.reduce((sum, t) => sum + t.rating, 0) / tour.length;
console.log(`O'rtacha reytingi : ${ortacha}`)
