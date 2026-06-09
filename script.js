async function loadProjects() {
  const projectList = document.getElementById('projectList');
  try {
    const response = await fetch('/api/projects');
    const projects = await response.json();
    projectList.innerHTML = projects.map(project => `
      <div class="project">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <p><strong>Tech:</strong> ${project.tech}</p>
        <a href="${project.link}">View</a>
      </div>
    `).join('');
  } catch (error) {
    projectList.innerHTML = '<p>Unable to load projects.</p>';
  }
}

document.getElementById('contactForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const status = document.getElementById('formStatus');
  const data = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };

  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  const result = await response.json();
  status.textContent = result.message;
  status.style.color = result.success ? 'green' : 'red';
  if (result.success) event.target.reset();
});

loadProjects();
