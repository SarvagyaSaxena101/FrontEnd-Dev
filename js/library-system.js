"use strict";
// Q3: Library Management System (Classes + Objects)
class Book {
  constructor(title, author, ISBN, isIssued=false){
    this.title = title;
    this.author = author;
    this.ISBN = ISBN;
    this.isIssued = isIssued;
  }
  issueBook(){
    if(this.isIssued) return false;
    this.isIssued = true;
    return true;
  }
  returnBook(){
    if(!this.isIssued) return false;
    this.isIssued = false;
    return true;
  }
  info(){
    return `${this.title} by ${this.author} (ISBN: ${this.ISBN}) - ${this.isIssued? 'Issued' : 'Available'}`;
  }
}

// Sample collection
const library = [
  new Book('1984','George Orwell','ISBN001'),
  new Book('Clean Code','Robert C. Martin','ISBN002', true),
  new Book('You Don\'t Know JS','Kyle Simpson','ISBN003')
];

// Display available books
console.log('Available books:');
library.filter(b=>!b.isIssued).forEach(b=>console.log(b.info()));

// Issue a book by searching ISBN
function issueByISBN(isbn){
  const book = library.find(b=>b.ISBN === isbn);
  if(!book) { console.log('Book not found'); return; }
  if(book.issueBook()) console.log(`Issued: ${book.title}`);
  else console.log(`Cannot issue (already issued): ${book.title}`);
}

// Test issuing
issueByISBN('ISBN003');
issueByISBN('ISBN002');

console.log('\nLibrary status:');
library.forEach(b=>console.log(b.info()));

module.exports = { Book, library, issueByISBN };