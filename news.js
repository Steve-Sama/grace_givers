fetch('news.json')
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById('news-grid');

    data.forEach(article => {
      const card = document.createElement('div');
      card.className = 'news-card';
      card.innerHTML = `
        <img src="${article.image}" alt="${article.title}" class="news-image">
        <h4>${article.title}</h4>
        <p class="news-date">${article.date}</p>
        <p class="news-excerpt">${article.excerpt}</p>
        <p class="news-full">${article.full_content}</p>
        <button class="read-more-btn">Read More</button>
      `;
      container.appendChild(card);
    });

    // Toggle Read More / Read Less
    const buttons = document.querySelectorAll('.read-more-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const fullText = btn.previousElementSibling;
        fullText.classList.toggle('show');
        btn.textContent = fullText.classList.contains('show') ? 'Read Less' : 'Read More';
      });
    });
  })
  .catch(error => console.error('Error loading news:', error));
