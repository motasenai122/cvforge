/**
 * Replaces placeholders in the HTML template with actual data.
 * @param {string} html - The HTML template string.
 * @param {object} data - The data to inject.
 * @returns {string} - The processed HTML.
 */
function buildHtml(html, data) {
  let processedHtml = html;

  // Handle single values
  processedHtml = processedHtml.replace(/{{fullName}}/g, data.personalData.fullName || '');
  processedHtml = processedHtml.replace(/{{email}}/g, data.personalData.email || '');
  processedHtml = processedHtml.replace(/{{phone}}/g, data.personalData.phone || '');
  processedHtml = processedHtml.replace(/{{cityState}}/g, data.personalData.cityState || '');
  processedHtml = processedHtml.replace(/{{linkedin}}/g, data.personalData.linkedin || '');
  processedHtml = processedHtml.replace(/{{objective}}/g, data.objective || '');

  // Handle photo (base64)
  const photoHtml = data.photo ? `<img src="${data.photo}" class="profile-photo" alt="Profile Photo">` : '';
  processedHtml = processedHtml.replace(/{{photo}}/g, photoHtml);

  // Handle Education
  const educationHtml = data.education.map(edu => `
    <div class="item">
      <div class="header">
        <span class="course">${edu.course}</span>
        <span class="dates">${edu.startYear} - ${edu.endYear}</span>
      </div>
      <div class="institution">${edu.institution}</div>
    </div>
  `).join('');
  processedHtml = processedHtml.replace(/{{education}}/g, educationHtml);

  // Handle Experience
  const experienceHtml = data.experience.map(exp => `
    <div class="item">
      <div class="header">
        <span class="role">${exp.role}</span>
        <span class="dates">${exp.startDate} - ${exp.endDate}</span>
      </div>
      <div class="company">${exp.company}</div>
      <div class="description">${exp.description}</div>
    </div>
  `).join('');
  processedHtml = processedHtml.replace(/{{experience}}/g, experienceHtml);

  // Handle Skills
  const skillsHtml = data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('');
  processedHtml = processedHtml.replace(/{{skills}}/g, skillsHtml);

  return processedHtml;
}

module.exports = buildHtml;
