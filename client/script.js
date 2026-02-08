document.getElementById('qr-form').addEventListener('submit', function (e) {
  e.preventDefault(); // 🔥 very important

  const data = {
    name: document.getElementById('qr-name').value,
    hobby: document.getElementById('qr-hobby').value,
    email: document.getElementById('qr-email').value,
    skills: document
      .getElementById('qr-skills')
      .value.split(',')
      .map(skill => skill.trim())
  };

  fetch('http://localhost:3000/generate-qr', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ data })
  })
    .then(res => res.blob())
    .then(blob => {
      const img = document.createElement('img');
      img.src = URL.createObjectURL(blob);

      const result = document.getElementById('qr-result');
      result.innerHTML = '';
      result.appendChild(img);
    })
    .catch(err => console.error('QR error:', err));
});
