let product = " wireless headphones PRO ";
product = product.trim().toLowerCase().split(' ').map(w=>w? w[0].toUpperCase()+w.slice(1):'').join(' ');
product = product.replace(/\bPro\b/i,'Pro Edition');
console.log('Cleaned Title:', product);
console.log('Length:', product.length);