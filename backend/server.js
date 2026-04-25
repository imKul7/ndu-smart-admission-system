const express = require('express');
const cors = require('cors');

const authRoutes = require('./src/routes/auth.routes');
const applicantRoutes = require('./src/routes/applicant.routes');
const registrationRoutes = require('./src/routes/registration.routes');
const documentRoutes = require('./src/routes/document.routes');
const paymentRoutes = require('./src/routes/payment.routes');
const selectionRoutes = require('./src/routes/selection.routes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'NDU Backend API is running',
    project: 'Nusantara Digital University Smart Admission System',
    architecture: 'Service-Oriented Architecture',
    services: [
      'Auth Service',
      'Applicant Service',
      'Registration Service',
      'Document Service',
      'Payment Service',
      'Selection Service',
    ],
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/applicants', applicantRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/selections', selectionRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});