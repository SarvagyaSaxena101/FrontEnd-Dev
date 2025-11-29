// Q1 - Live Search using jQuery AJAX
// Sends GET request with query parameter as user types

$(function () {
  const $searchBox = $('#searchBox');
  const $loading = $('#loading');
  const $results = $('#results');

  $searchBox.on('keyup', function () {
    const query = $(this).val().trim();

    if (!query) {
      $results.empty();
      $loading.hide();
      return;
    }

    // Show loading indicator
    $loading.show();

    // Send GET request with query parameter
    $.ajax({
      url: 'http://localhost:3001/products',
      type: 'GET',
      dataType: 'json',
      data: { q: query },
      success: function (data) {
        $loading.hide();
        
        // Filter products based on query (client-side)
        const filtered = data.filter(p =>
          p.name.toLowerCase().includes(query.toLowerCase())
        );

        if (filtered.length === 0) {
          $results.html('<p class="no-results">No products found</p>');
          return;
        }

        let html = '';
        filtered.forEach(product => {
          html += `
            <div class="product-item">
              <img src="${product.image}" alt="${product.name}"/>
              <div class="product-info">
                <h4>${product.name}</h4>
                <p>Price: $${product.price.toFixed(2)}</p>
              </div>
            </div>
          `;
        });
        $results.html(html);
      },
      error: function () {
        $loading.hide();
        $results.html('<p class="no-results">Error loading products. Please try again.</p>');
      }
    });
  });
});
