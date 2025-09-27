  const blogPages = [
    "/blog/1.html",
    "/blog/2.html",
    "/blog/3.html"
  ];

  const randomPage = blogPages[Math.floor(Math.random() * blogPages.length)];

  fetch(randomPage)
    .then(res => res.text())
    .then(html => {
      document.getElementById("blogPosts").innerHTML = html;
    })
    .catch(err => {
      document.getElementById("blogPosts").innerHTML = "<p>Erro ao carregar blog.</p>";
      console.error(err);
    });
