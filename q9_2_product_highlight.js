// Q2 - Product Highlight (jQuery)
// - Click product to highlight
// - Hover shows additional details
// - Favorite toggles selected class
// - Attribute selector styles discounted items
// - Alert if out of stock when clicking

$(function () {
  const $products = $('#productsList');

  // Style discounted products using attribute selector (demonstration):
  // select articles with data-discount attribute and add a small badge
  $products.find('article[data-discount]').each(function () {
    const $p = $(this);
    const disc = $p.attr('data-discount');
    $p.prepend(`<div class="discount-badge">-${disc}%</div>`);
    $p.css('border-color', '#f39c12');
  });

  // Click on a product to toggle highlight - using event delegation on parent
  $products.on('click', '.product', function (e) {
    // If click was on favorite icon, don't toggle highlight here
    if ($(e.target).closest('.favorite').length) return;

    const $this = $(this);
    // If out of stock (data-stock === "0"), show alert instead
    const stock = Number($this.attr('data-stock') || 0);
    if (stock === 0) {
      alert('This product is out of stock');
      return;
    }

    // Toggle highlight class
    $this.toggleClass('highlight');
  });

  // Hover to show details: using mouseenter / mouseleave
  $products.on('mouseenter', '.product', function () {
    $(this).find('.details').stop(true).slideDown(150);
  }).on('mouseleave', '.product', function () {
    $(this).find('.details').stop(true).slideUp(150);
  });

  // Favorite icon toggles 'selected' class; using delegated click handler
  $products.on('click', '.favorite', function (e) {
    e.stopPropagation(); // prevent parent click handler
    $(this).toggleClass('selected');
    // update symbol
    $(this).text($(this).hasClass('selected') ? '★' : '☆');
  });
});
