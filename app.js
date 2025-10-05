document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.getElementById('main-content');
    const navLinksContainer = document.querySelector('#navbarNav .navbar-nav');
    let siteData = {};

    // Cargar datos desde el archivo JSON
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            siteData = data;
            renderHome(); // Renderiza la página de inicio al cargar
            generateNavLinks(); // Genera los links de los cursos en el nav
        })
        .catch(error => console.error('Error al cargar los datos:', error));

    // Función para generar los links de navegación de los cursos
    function generateNavLinks() {
        siteData.cursos.forEach(curso => {
            const li = document.createElement('li');
            li.className = 'nav-item';
            li.innerHTML = `<a class="nav-link fw-bold" href="#" onclick="renderCourseDetail(${curso.id}, event)">${curso.titulo}</a>`;
            navLinksContainer.appendChild(li);
        });
    }
    
    // Función para renderizar la vista principal (las 7 cards)
    window.renderHome = (event) => {
        if (event) event.preventDefault();
        mainContent.innerHTML = ''; // Limpiar contenido
        
        siteData.cursos.forEach(curso => {
            const cardHtml = `
                <div class="col-lg-4 col-md-6">
                    <div class="card h-100 course-card shadow" onclick="renderCourseDetail(${curso.id})">
                        <img src="${curso.imagen}" class="card-img-top" alt="${curso.titulo}">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title fw-bold">${curso.titulo}</h5>
                            <p class="card-text">${curso.descripcion}</p>
                            <button class="btn btn-dark mt-auto">Ver detalles</button>
                        </div>
                    </div>
                </div>
            `;
            mainContent.innerHTML += cardHtml;
        });
    };

    // Función para renderizar el detalle de un curso
    window.renderCourseDetail = (id, event) => {
        if (event) event.preventDefault();
        const curso = siteData.cursos.find(c => c.id === id);
        if (!curso) return;

        mainContent.innerHTML = `
            <div class="col-md-5 text-center">
                <img src="${curso.imagen}" alt="${curso.titulo}" class="img-fluid course-detail-img">
            </div>
            <div class="col-md-7 course-detail-topics">
                <h2 class="mb-4 fw-bold">${curso.titulo}</h2>
                <p>${curso.descripcion}</p>
                <h4 class="mt-4">Cursos:</h4>
                <ul>
                    ${curso.temario.map(tema => `<li>${tema}</li>`).join('')}
                </ul>
                <button class="btn btn-secondary mt-3" onclick="renderHome(event)">Volver a Cursos</button>
            </div>
        `;
    };

    // Función para renderizar la sección "Quiénes Somos"
    window.renderQuienesSomos = (event) => {
        if (event) event.preventDefault();
        // Desestructurar todos los campos, incluyendo los nuevos
        const { titulo, descripcion, mision, vision, imagen } = siteData.quienesSomos;
        
        mainContent.innerHTML = `
            <div class="row">
                <div class="col-md-5 text-center mb-4">
                    <img src="${imagen}" alt="${titulo}" class="img-fluid course-detail-img shadow rounded">
                </div>
                <div class="col-md-7">
                    <h2 class="mb-4 fw-bold text-primary">${titulo}</h2>
                    <p style="font-size: 1.1rem; text-align: justify;">${descripcion}</p>

                    <div class="mt-5">
                        
                        <h3 class="fw-bold text-success">NUESTRA MISIÓN</h3>
                        <p style="font-align: justify;">${mision}</p>
                        
                        <hr>

                        <h3 class="fw-bold text-info">NUESTRA VISIÓN</h3>
                        <p style="font-align: justify;">${vision}</p>

                    </div>
                    <button class="btn btn-secondary mt-4" onclick="renderHome(event)">Volver a Cursos</button>
                </div>
            </div>
        `;
    };
});