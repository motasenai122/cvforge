const express = require('express');
const router = express.Router();
const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const { body, validationResult } = require('express-validator');
const buildHtml = require('../utils/buildHtml');

// Validation rules
const validateCV = [
  body('template').isIn(['classic', 'modern', 'minimal']).withMessage('Invalid template'),
  body('personalData.fullName').isLength({ min: 3 }).withMessage('Full name must be at least 3 characters'),
  body('personalData.email').isEmail().withMessage('Invalid email'),
  body('personalData.phone').notEmpty().withMessage('Phone is required'),
  body('personalData.cityState').notEmpty().withMessage('City/State is required'),
  body('objective').isLength({ min: 30 }).withMessage('Objective must be at least 30 characters'),
  body('education').isArray({ min: 1 }).withMessage('At least one education entry is required'),
  body('experience').isArray({ min: 1 }).withMessage('At least one experience entry is required'),
  body('skills').isArray({ min: 3 }).withMessage('At least 3 skills are required'),
];

router.post('/generate-pdf', validateCV, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const data = req.body;
    const templatePath = path.join(__dirname, `../templates/${data.template}.html`);
    
    if (!fs.existsSync(templatePath)) {
      return res.status(404).json({ error: 'Template not found' });
    }

    const templateContent = fs.readFileSync(templatePath, 'utf8');
    const finalHtml = buildHtml(templateContent, data);

    const browser = await puppeteer.launch({ 
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      headless: 'new'
    });
    const page = await browser.newPage();
    
    await page.setContent(finalHtml, { waitUntil: 'networkidle0' });
    const pdf = await page.pdf({ 
      format: 'A4', 
      printBackground: true,
      margin: {
        top: '10mm',
        right: '10mm',
        bottom: '10mm',
        left: '10mm'
      }
    });

    await browser.close();

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="curriculo.pdf"',
      'Content-Length': pdf.length
    });
    res.send(pdf);

  } catch (error) {
    console.error('PDF Generation Error:', error);
    res.status(500).json({ error: 'Failed to generate PDF' });
  }
});

module.exports = router;
