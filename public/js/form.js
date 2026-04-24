document.addEventListener('DOMContentLoaded', () => {
    let currentStep = 1;
    const totalSteps = 5;
    const form = document.getElementById('cv-form');
    const skills = new Set();
    let photoBase64 = '';

    // --- DOM Elements ---
    const steps = document.querySelectorAll('.form-step');
    const stepIndicators = document.querySelectorAll('.step');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const submitBtn = document.getElementById('submit-btn');
    const eduList = document.getElementById('education-list');
    const expList = document.getElementById('experience-list');
    const skillsInput = document.getElementById('skills-input');
    const skillsTags = document.getElementById('skills-tags');
    const photoInput = document.getElementById('photo-upload');

    // --- Dynamic Field Templates ---
    const createEduItem = (data = {}) => {
        const div = document.createElement('div');
        div.className = 'dynamic-item';
        div.innerHTML = `
            <button type="button" class="remove-btn">&times;</button>
            <div class="input-grid">
                <div class="input-group"><label>Curso</label><input type="text" name="course" value="${data.course || ''}" required></div>
                <div class="input-group"><label>Instituição</label><input type="text" name="institution" value="${data.institution || ''}" required></div>
                <div class="input-group"><label>Ano Início</label><input type="number" name="startYear" value="${data.startYear || ''}" required></div>
                <div class="input-group"><label>Ano Fim</label><input type="text" name="endYear" value="${data.endYear || ''}" placeholder="2023 ou Atual" required></div>
            </div>
        `;
        div.querySelector('.remove-btn').onclick = () => div.remove();
        return div;
    };

    const createExpItem = (data = {}) => {
        const div = document.createElement('div');
        div.className = 'dynamic-item';
        div.innerHTML = `
            <button type="button" class="remove-btn">&times;</button>
            <div class="input-grid">
                <div class="input-group"><label>Empresa</label><input type="text" name="company" value="${data.company || ''}" required></div>
                <div class="input-group"><label>Cargo</label><input type="text" name="role" value="${data.role || ''}" required></div>
                <div class="input-group"><label>Data Início (MM/YYYY)</label><input type="text" name="startDate" value="${data.startDate || ''}" required></div>
                <div class="input-group"><label>Data Fim (MM/YYYY)</label><input type="text" name="endDate" value="${data.endDate || ''}" placeholder="01/2023 ou Atual" required></div>
                <div class="input-group full-width"><label>Descrição</label><textarea name="description" required>${data.description || ''}</textarea></div>
            </div>
        `;
        div.querySelector('.remove-btn').onclick = () => div.remove();
        return div;
    };

    // --- Step Navigation ---
    const updateSteps = () => {
        steps.forEach((s, i) => s.classList.toggle('active', i + 1 === currentStep));
        stepIndicators.forEach((ind, i) => ind.classList.toggle('active', i + 1 <= currentStep));
        
        prevBtn.classList.toggle('hidden', currentStep === 1);
        nextBtn.classList.toggle('hidden', currentStep === totalSteps);
        submitBtn.classList.toggle('hidden', currentStep !== totalSteps);
    };

    const validateCurrentStep = () => {
        const activeStepEl = document.getElementById(`step-${currentStep}`);
        const inputs = activeStepEl.querySelectorAll('input, textarea');
        let valid = true;

        inputs.forEach(input => {
            if (input.required && !input.value) {
                valid = false;
                input.style.borderColor = 'var(--danger)';
            } else {
                input.style.borderColor = '';
            }
        });

        if (currentStep === 1) {
            const email = document.getElementById('email').value;
            if (email && !/^\S+@\S+\.\S+$/.test(email)) {
                valid = false;
                document.getElementById('email').style.borderColor = 'var(--danger)';
            }
        }
        if (currentStep === 2) {
            const obj = document.getElementById('objective').value;
            if (obj.length < 30) valid = false;
        }
        
        return valid;
    };

    nextBtn.onclick = () => {
        if (validateCurrentStep()) {
            currentStep++;
            updateSteps();
        } else {
            alert('Por favor, preencha todos os campos obrigatórios corretamente.');
        }
    };

    prevBtn.onclick = () => {
        currentStep--;
        updateSteps();
    };

    // --- Dynamic Events ---
    document.getElementById('add-education').onclick = () => eduList.appendChild(createEduItem());
    document.getElementById('add-experience').onclick = () => expList.appendChild(createExpItem());

    skillsInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const val = skillsInput.value.trim();
            if (val && !skills.has(val)) {
                skills.add(val);
                renderSkills();
                skillsInput.value = '';
                triggerPreview();
            }
        }
    };

    const renderSkills = () => {
        skillsTags.innerHTML = '';
        skills.forEach(skill => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.innerHTML = `${skill} <span class="tag-remove">&times;</span>`;
            tag.querySelector('.tag-remove').onclick = () => {
                skills.delete(skill);
                renderSkills();
                triggerPreview();
            };
            skillsTags.appendChild(tag);
        });
    };

    photoInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                photoBase64 = event.target.result;
                triggerPreview();
            };
            reader.readAsDataURL(file);
        }
    };

    // --- Form Data Capture ---
    const getFormData = () => {
        const fd = new FormData(form);
        const data = {
            template: fd.get('template'),
            personalData: {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                cityState: document.getElementById('cityState').value,
                linkedin: document.getElementById('linkedin').value
            },
            objective: document.getElementById('objective').value,
            education: [],
            experience: [],
            skills: Array.from(skills),
            photo: photoBase64
        };

        eduList.querySelectorAll('.dynamic-item').forEach(item => {
            data.education.push({
                course: item.querySelector('[name="course"]').value,
                institution: item.querySelector('[name="institution"]').value,
                startYear: item.querySelector('[name="startYear"]').value,
                endYear: item.querySelector('[name="endYear"]').value
            });
        });

        expList.querySelectorAll('.dynamic-item').forEach(item => {
            data.experience.push({
                company: item.querySelector('[name="company"]').value,
                role: item.querySelector('[name="role"]').value,
                startDate: item.querySelector('[name="startDate"]').value,
                endDate: item.querySelector('[name="endDate"]').value,
                description: item.querySelector('[name="description"]').value
            });
        });

        return data;
    };

    const triggerPreview = () => {
        const data = getFormData();
        window.Preview.updatePreview(data);
        window.Storage.saveDraft(data);
    };

    form.oninput = triggerPreview;

    // --- Objective Char Count ---
    document.getElementById('objective').oninput = (e) => {
        const count = e.target.value.length;
        const display = e.target.nextElementSibling;
        display.textContent = `${count} / 30 caracteres`;
        display.style.color = count >= 30 ? 'var(--success)' : 'var(--danger)';
        triggerPreview();
    };

    // --- LocalStorage Recovery ---
    const draft = window.Storage.getDraft();
    if (draft && confirm('Deseja restaurar o rascunho salvo?')) {
        document.getElementById('fullName').value = draft.personalData.fullName || '';
        document.getElementById('email').value = draft.personalData.email || '';
        document.getElementById('phone').value = draft.personalData.phone || '';
        document.getElementById('cityState').value = draft.personalData.cityState || '';
        document.getElementById('linkedin').value = draft.personalData.linkedin || '';
        document.getElementById('objective').value = draft.objective || '';
        
        photoBase64 = draft.photo || '';
        draft.skills.forEach(s => skills.add(s));
        renderSkills();

        draft.education.forEach(edu => eduList.appendChild(createEduItem(edu)));
        draft.experience.forEach(exp => expList.appendChild(createExpItem(exp)));
        
        document.querySelector(`input[name="template"][value="${draft.template}"]`).checked = true;
        
        triggerPreview();
    } else {
        // Add one empty item by default
        eduList.appendChild(createEduItem());
        expList.appendChild(createExpItem());
    }

    // --- Submission ---
    form.onsubmit = async (e) => {
        e.preventDefault();
        
        if (skills.size < 3) {
            alert('Por favor, adicione pelo menos 3 habilidades.');
            return;
        }

        const data = getFormData();
        submitBtn.disabled = true;
        submitBtn.textContent = 'Gerando PDF...';

        try {
            const response = await fetch('/api/generate-pdf', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                const errData = await response.json();
                alert('Erro: ' + (errData.errors ? errData.errors.map(e => e.msg).join(', ') : 'Falha na geração'));
                return;
            }

            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `curriculo_${data.personalData.fullName.replace(/\s+/g, '_')}.pdf`;
            a.click();
            URL.revokeObjectURL(url);
            
            alert('Currículo gerado com sucesso!');
        } catch (error) {
            console.error(error);
            alert('Erro de conexão com o servidor.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Gerar PDF';
        }
    };
});
