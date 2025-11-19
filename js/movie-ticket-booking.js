"use strict";
// Q5: Movie Ticket Booking (Objects + RegExp)
// Since no DOM, simulate form input and validate using RegExp
function validateName(name){
  return /^[A-Za-z ]+$/.test(name);
}
function validateEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validateSeats(seats){
  const n = Number(seats);
  return Number.isInteger(n) && n>=1 && n<=10;
}

function bookTicket(input){
  const {name,email,seats} = input;
  const errors = [];
  if(!validateName(name)) errors.push('Invalid name');
  if(!validateEmail(email)) errors.push('Invalid email');
  if(!validateSeats(seats)) errors.push('Invalid seats (1-10)');
  if(errors.length) { console.log('Validation failed:', errors); return null; }
  const booking = { name: name.trim(), email: email.trim(), seats: Number(seats) };
  console.log('Booking successful:', booking);
  // display ticket details (formatted)
  console.log(`--- Ticket ---\nName: ${booking.name}\nEmail: ${booking.email}\nSeats: ${booking.seats}\n`);
  return booking;
}

// Test cases
bookTicket({name:'John Doe', email:'john@example.com', seats:3});
bookTicket({name:'Invalid123', email:'bademail', seats:12});

module.exports = { validateName, validateEmail, validateSeats, bookTicket };