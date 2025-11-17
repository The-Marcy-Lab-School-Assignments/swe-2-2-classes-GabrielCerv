class Rectangle {

  constructor(length, width) {
    this.length = length
    this.width = width
  }
  getArea() {
    return this.length * this.width
  }
  getPerimeter() {
    return 2 * (this.length + this.width);
  }
  isSquare() {
    return this.length === this.width
  }
}

class Vehicle {
  passengers = [];
  constructor(type, capacity, color) {
    this.type = type;
    this.capacity = capacity
    color ? this.color = color : this.color = "black"
  }
  paint(color) {
    return this.color = color
  }
  addPassenger(passenger) {
    if (this.capacity === this.passengers.length) {
      return -1
    }
    this.passengers.push(passenger)
    return this.passengers.length
  }
};


class PasswordManager {
  #password
  constructor(password) {
    this.#password = password;
  }

  checkPassword(attempt) {
    if (attempt === this.#password) {
      return true
    } else {
      return false
    }
  }

  setPassword(oldPassword, newPassword) {
    if (oldPassword === this.#password) {
      this.#password = newPassword
      return true
    }
    return false
  }
}

class TodoList {
  #lists = []
  constructor(title) {
    this.title = title
  }
  addItem(description) {
    this.#lists.push(description)
    return this.#lists.length
  }
  removeItem(description) {
    if (this.#lists.includes(description)) {
      this.#lists.splice(this.#lists.indexOf(description), 1)
      return description
    }
    return null
  }
  getItems() {
    return [...this.#lists]
  }
}

class BankAccount {
  #balance
  static #balanceTotal = 0
  constructor(firstName, lastName, balance) {
    this.firstName = firstName;
    this.lastName = lastName;
    balance ? this.#balance = balance : this.#balance = 0
    BankAccount.#balanceTotal += this.#balance

  }
  deposit(amount) {
    this.#balance += amount;
    BankAccount.#balanceTotal += amount
    return `Your balance is $${this.#balance.toFixed(2)}`
  }
  withdraw(amount) {
    if (amount > this.#balance) {
      return `You do not have enough funds.`
    }
    this.#balance -= amount
    BankAccount.#balanceTotal -= amount
    return `Your balance is $${this.#balance.toFixed(2)}.`
  }
  static getTotalHoldings() {
    return BankAccount.#balanceTotal
  }
  showBalance() {
    return `Your balance is $${this.#balance.toFixed(2)}`
  }
}

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
