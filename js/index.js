// Load Members
fetch('data/members.json')
    .then(response => response.json())
    .then(data => {
        const membersContainer = document.getElementById('members-container');
        data.people.forEach(member => {
            const memberCard = `
                <div class="col-md-4">
                    <div class="card member-card">
                        <img src="${member.image}" class="card-img-top" alt="${member.name}">
                        <div class="card-body">
                            <h5 class="card-title">${member.name}</h5>
                            <h6 class="card-subtitle mb-2 text-muted">${member.position}</h6>
                            <p class="card-text">${member.description}</p>
                        </div>
                    </div>
                </div>
            `;
            membersContainer.innerHTML += memberCard;
        });
    });

// Load Publications
fetch('data/publications.json')
    .then(response => response.json())
    .then(data => {
        const publicationList = document.getElementById('publication-list');
        data.publications.forEach(publication => {
            const publicationItem = `
                <li class="publication-item">
                    <strong>${publication.title}</strong><br>
                    <em>${publication.authors.join(', ')}</em><br>
                    ${publication.journal}, ${publication.year}<br>
                    <a href="${publication.link}" target="_blank">DOI: ${publication.doi}</a>
                </li>
            `;
            publicationList.innerHTML += publicationItem;
        });
    });

// Load Projects
fetch('projects/projects.json')
    .then(response => response.json())
    .then(data => {
        const projectsContainer = document.getElementById('projects-container');
        data.projects.forEach(projectDir => {
            fetch(`projects/${projectDir}/short.json`)
                .then(response => response.json())
                .then(projectData => {
                    const projectCard = `
                        <div class="col-md-4">
                            <div class="card project-card">
                                <img src="projects/${projectDir}/${projectData.Image}" class="card-img-top" alt="${projectData.Name}">
                                <div class="card-body">
                                    <h5 class="card-title">${projectData.Name}</h5>
                                    <p class="card-text">${projectData.Description}</p>
                                    <a href="projects/${projectDir}/index.html" class="btn btn-primary">Learn More</a>
                                </div>
                            </div>
                        </div>
                    `;
                    projectsContainer.innerHTML += projectCard;
                });
        });
    });