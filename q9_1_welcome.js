// Q1 - Welcome Page Greeting (jQuery)
// On page load: set greeting based on time, show interactions for buttons and clicks

$(function () {
  // Determine time of day and set greeting text
  const hour = new Date().getHours();
  let greetingText = 'Hello';
  if (hour < 12) greetingText = 'Good Morning';
  else if (hour < 18) greetingText = 'Good Afternoon';
  else greetingText = 'Good Evening';

  // Use jQuery to set text of greeting element
  $('#greeting').text(`${greetingText}, visitor!`);

  // Clicking the greeting shows an alert; using jQuery .on('click') to attach handler
  $('#greeting').on('click', function () {
    alert($(this).text()); // show the same greeting as alert
  });

  // Change Greeting button: replace greeting text with a motivational quote
  $('#changeGreetingBtn').on('click', function () {
    const quotes = [
      'Progress, not perfection.',
      'Ship fast, learn faster.',
      'Make it work, make it right, make it fast.'
    ];
    // Pick random quote and set text
    const q = quotes[Math.floor(Math.random() * quotes.length)];
    $('#greeting').text(q);
  });

  // Toggle visibility of welcome messages using .toggleClass
  $('#toggleWelcomeBtn').on('click', function () {
    // toggles the custom hidden class on welcome texts
    $('.welcomeText').toggleClass('hidden');
  });
});
