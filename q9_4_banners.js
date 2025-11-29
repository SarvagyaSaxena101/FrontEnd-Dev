// Q4 - Special Offer Banner (jQuery)
// Implements hide/show, slide up/down, fade in/out and automatic rotation.

$(function () {
  const $banners = $('#banners .banner');
  let rotationIndex = 0;
  let rotationTimer = null;

  $('#hideBtn').on('click', function () {
    // hide specific banners (hide all for demo)
    $banners.hide();
  });

  $('#showBtn').on('click', function () {
    $banners.show();
  });

  $('#slideUpBtn').on('click', function () {
    $banners.slideUp(300);
  });

  $('#slideDownBtn').on('click', function () {
    $banners.slideDown(300);
  });

  $('#fadeInBtn').on('click', function () {
    $banners.fadeIn(400);
  });

  $('#fadeOutBtn').on('click', function () {
    $banners.fadeOut(400);
  });

  function startRotation() {
    if (rotationTimer) return;
    rotationTimer = setInterval(() => {
      // fadeOut current, fadeIn next
      const $current = $banners.eq(rotationIndex);
      rotationIndex = (rotationIndex + 1) % $banners.length;
      const $next = $banners.eq(rotationIndex);
      $current.fadeOut(500, function () {
        $next.fadeIn(500);
      });
    }, 5000);
  }

  function stopRotation() {
    clearInterval(rotationTimer);
    rotationTimer = null;
  }

  // Initialize: hide all then show first so rotation works
  $banners.hide();
  $banners.eq(0).show();
  startRotation();

  // Pause rotation when user hovers over banners
  $('#banners').on('mouseenter', stopRotation).on('mouseleave', startRotation);
});
