// Modal functionality
const modal = document.getElementById('modal');
const closeBtn = document.querySelector('.close-retro');

function openModal(project) {
    document.getElementById('modalImg').src = project.image;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.description;
    document.getElementById('modalParticipants').textContent = `👥 TEAM: ${project.participants}`;
    document.getElementById('modalDate').textContent = `📅 DATE: ${project.date}`;
    document.getElementById('modalCategory').textContent = `🏷️ TYPE: ${project.category}`;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});
