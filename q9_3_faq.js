// Q3 - Interactive FAQ (jQuery)
// Features:
// 1. Click question -> toggle answer visibility
// 2. Hover -> change question color
// 3. Double-click question -> collapse all answers
// 4. Focus on answer input -> highlight parent question
// 5. Blur from input -> reset background color

$(function () {
  const $faq = $('#faqList');

  // 1. Toggle answer visibility on click using event delegation
  $faq.on('click', '.question', function () {
    // toggle next sibling .answer
    $(this).next('.answer').slideToggle(150);
  });

  // 2. Hover change question color
  $faq.on('mouseenter', '.question', function () {
    $(this).addClass('hovered');
  }).on('mouseleave', '.question', function () {
    $(this).removeClass('hovered');
  });

  // 3. Double-click to collapse all answers
  $faq.on('dblclick', '.question', function () {
    $faq.find('.answer').slideUp(150);
  });

  // 4. Focus on any input inside answer -> highlight parent question
  $faq.on('focus', '.answer input', function () {
    const $answer = $(this).closest('.answer');
    $answer.prev('.question').css('background', '#fff7cc');
  });

  // 5. Blur -> reset background color
  $faq.on('blur', '.answer input', function () {
    const $answer = $(this).closest('.answer');
    $answer.prev('.question').css('background', '');
  });
});
