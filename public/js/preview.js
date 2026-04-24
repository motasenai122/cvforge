let previewDebounce;

function updatePreview(formData) {
    const previewContainer = document.getElementById('preview-container');
    
    // Clear debounce if any
    clearTimeout(previewDebounce);

    previewDebounce = setTimeout(() => {
        const template = formData.template || 'classic';
        const photoHtml = formData.photo ? `<img src="${formData.photo}" class="preview-photo">` : '';

        const educationHtml = (formData.education || []).map(edu => `
            <div class="preview-item">
                <div class="preview-item-header">
                    <span class="preview-item-title">${edu.course || ''}</span>
                    <span class="preview-item-date">${edu.startYear || ''} - ${edu.endYear || ''}</span>
                </div>
                <div class="preview-item-sub">${edu.institution || ''}</div>
            </div>
        `).join('');

        const experienceHtml = (formData.experience || []).map(exp => `
            <div class="preview-item">
                <div class="preview-item-header">
                    <span class="preview-item-role">${exp.role || ''}</span>
                    <span class="preview-item-date">${exp.startDate || ''} - ${exp.endDate || ''}</span>
                </div>
                <div class="preview-item-sub">${exp.company || ''}</div>
                <p class="preview-item-desc">${exp.description || ''}</p>
            </div>
        `).join('');

        const skillsHtml = (formData.skills || []).map(skill => `
            <span class="preview-skill-tag">${skill}</span>
        `).join('');

        previewContainer.innerHTML = `
            <div class="preview-layout preview-template-${template}">
                <header class="preview-header-area">
                    ${photoHtml}
                    <div class="preview-info">
                        <h1 class="preview-name">${formData.personalData.fullName || 'Seu Nome'}</h1>
                        <div class="preview-contact">
                            ${formData.personalData.email || ''} <span>&bull;</span> 
                            ${formData.personalData.phone || ''} <span>&bull;</span> 
                            ${formData.personalData.cityState || ''}
                        </div>
                    </div>
                </header>

                <section class="preview-section-item">
                    <h2 class="preview-section-title">Objetivo</h2>
                    <p class="preview-objective-text">${formData.objective || 'Seu objetivo profissional aparecerá aqui...'}</p>
                </section>

                <section class="preview-section-item">
                    <h2 class="preview-section-title">Experiência</h2>
                    <div class="preview-list">${experienceHtml || '<p class="empty-msg">Adicione experiências...</p>'}</div>
                </section>

                <section class="preview-section-item">
                    <h2 class="preview-section-title">Formação</h2>
                    <div class="preview-list">${educationHtml || '<p class="empty-msg">Adicione formação...</p>'}</div>
                </section>

                <section class="preview-section-item">
                    <h2 class="preview-section-title">Habilidades</h2>
                    <div class="preview-skills-container">${skillsHtml || '<p class="empty-msg">Adicione habilidades...</p>'}</div>
                </section>
            </div>
        `;
        
        document.querySelector('.preview-status').textContent = 'Sincronizado';
    }, 500);
    
    document.querySelector('.preview-status').textContent = 'Digitando...';
}

window.Preview = { updatePreview };
