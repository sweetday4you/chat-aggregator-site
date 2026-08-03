document.querySelectorAll('.nav a').forEach(link=>{if(link.getAttribute('href')===location.pathname.split('/').pop()){link.setAttribute('aria-current','page')}});
