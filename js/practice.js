// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
// My name and city stay the same so they're const, but visits goes up by 1 so it's let.
const myName = "Deepak";
const myCity = "Mississauga";
let visits = 0;
visits = visits + 1;
show(`Hello, ${myName} from ${myCity}. Visits: ${visits}`);

// Task 2: Function and if (ticketLabel)
// This function looks at the age and gives back Child, Adult or Senior.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }
  return "Senior";
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);


// Task 3: Array of places
// A list of 5 cities where we print the count, the last city, and then go through each one.
const places = ["Toronto", "Mississauga", "Brampton", "Oakville", "Hamilton"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(place);
}

// Task 4: Array of objects
// Each menu item has a title, category and price, and the loop prints them like "Latte: $4".
const menu = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Bagel", category: "Snacks", price: 2 },
  { title: "Soup", category: "Meals", price: 6 }
];
for (const item of menu) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)
// This function goes through every item, keeps adding the price, and returns the final total.
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}
show(`Total: $${totalPrice(menu)}`);