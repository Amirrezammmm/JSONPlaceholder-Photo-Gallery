    $(document).ready(function() {
      $.ajax({
        url: 'https://jsonplaceholder.typicode.com/photos?_limit=20',
        method: 'GET',
        success: function(photos) {
          photos.forEach(function(photo) {
            const html = `
              <div class="photo-card">
                <img src="${photo.thumbnailUrl}" alt="${photo.title}">
                <div class="photo-title">${photo.title}</div>
              </div>
            `;
            $('#gallery').append(html);
          });
        },
        error: function() {
          $('#gallery').html("<p style='color:red;'>خطا در دریافت عکس‌ها</p>");
        }
      });
    });