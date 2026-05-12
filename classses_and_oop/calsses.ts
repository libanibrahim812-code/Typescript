class Car {
constructor(public brand: string, private year: number) {}

getInfo() {
return `${this.brand} was made in ${this.year}`;
}
}
let myCar = new Car("Toyota", 2020);
console.log(myCar.getInfo());