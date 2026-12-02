// Sistema de filtrado
let currentPersonFilter = 'all';
let currentCategoryFilter = '';

const filterButtons = document.querySelectorAll('.filter-btn-retro');
const categorySelect = document.getElementById('category-filter');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentPersonFilter = btn.dataset.filter;
        applyFilters();
    });
});

categorySelect.addEventListener('change', (e) => {
    currentCategoryFilter = e.target.value;
    applyFilters();
});

function applyFilters() {
    let filtered = allProjects;

    // Filtro por persona
    if (currentPersonFilter !== 'all') {
        filtered = filtered.filter(project => {
            if (currentPersonFilter === 'ambos') {
                return project.participants.includes('Ambos');
            } else if (currentPersonFilter === 'EPS') {
                return project.participants.includes('EPS') || project.participants.includes('Persona 1 y');
            } else if (currentPersonFilter === 'person2') {
                return project.participants.includes('Persona 2') || project.participants.includes('Persona 2 y');
            }
            return false;
        });
    }

    // Filtro por categoría
    if (currentCategoryFilter) {
        filtered = filtered.filter(project => 
            project.category.toLowerCase() === currentCategoryFilter.toLowerCase()
        );
    }

    renderProjects(filtered);
}
