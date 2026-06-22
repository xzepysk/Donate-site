const express = require('express');
const path = require('path');
const data = require('./data');

const app = express();
const PORT = process.env.PORT || process.env.SERVER_PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Support ${data.name}</title>
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>
<body>
<div class="container">
  <div class="header">
    <div class="header-badge">${data.name}</div>
    <div class="window-buttons">
      <div class="btn-window"></div>
      <div class="btn-window"></div>
    </div>
  </div>
  
  <div class="window-frame">
    <div class="window-titlebar">
      <span>${data.domain}</span>
      <div class="window-buttons">
        <div class="btn-window btn-yellow"></div>
        <div class="btn-window btn-green"></div>
        <div class="btn-window btn-red"></div>
      </div>
    </div>
    
    <div class="content">
      <div class="photo-wrapper">
        <img src="${data.photoUrl}" alt="Foto">
        <div class="social-buttons">
          ${data.socials.map(s => 
            `<a href="${s.url}" target="_blank" class="social-btn">
               <i class="${s.icon}"></i>
             </a>`
          ).join('')}
        </div>
      </div>
      
      <h1>Hi there, i'am<br><span class="underline">${data.name}</span></h1>
      
      <div class="bio">${data.bio}</div>
      
      ${data.donations.map(btn => 
        `<a href="${btn.url}" target="_blank" class="donate-btn ${btn.color}">${btn.name}</a>`
      ).join('')}
    </div>
  </div>
</div>
</body>
</html>
  `);
});

app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));
