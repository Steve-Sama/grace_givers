fetch('programs.json')
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById('program-grid');

    data.forEach(program => {
      const div = document.createElement('div');
      div.className = 'program-item';
      div.innerHTML = `
        <img src="${program.image}" alt="${program.title}" style="width:100%;border-radius:10px;margin-bottom:15px;">
        <h4>${program.title}</h4>
        <p>${program.description}</p>
        <ul>
          ${program.key_points.map(point => `<li>${point}</li>`).join('')}
        </ul>
      `;
      container.appendChild(div);
    });
  })
  .catch(error => console.error('Error loading programs:', error));
