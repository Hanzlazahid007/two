document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname;

  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (currentPath.endsWith(href) ||
        (currentPath === '/' && href === '/') ||
        (currentPath.includes(href) && href !== '/')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});
