CREATE TABLE roles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  role_id INT NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE programs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(20) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  degree_level VARCHAR(20) NOT NULL,
  tuition_start DECIMAL(12,2) DEFAULT 0
);

CREATE TABLE applicants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  registration_number VARCHAR(50) UNIQUE,
  national_id VARCHAR(30),
  birth_place VARCHAR(80),
  birth_date DATE,
  gender VARCHAR(20),
  phone VARCHAR(30),
  address TEXT,
  school_name VARCHAR(150),
  graduation_year VARCHAR(10),
  pathway VARCHAR(50),
  status VARCHAR(50) DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE applicant_program_choices (
  id INT PRIMARY KEY AUTO_INCREMENT,
  applicant_id INT NOT NULL,
  program_id INT NOT NULL,
  choice_order INT NOT NULL,
  FOREIGN KEY (applicant_id) REFERENCES applicants(id),
  FOREIGN KEY (program_id) REFERENCES programs(id)
);

CREATE TABLE documents (
  id INT PRIMARY KEY AUTO_INCREMENT,
  applicant_id INT NOT NULL,
  document_type VARCHAR(50) NOT NULL,
  file_name VARCHAR(255),
  file_url VARCHAR(255),
  verification_status VARCHAR(30) DEFAULT 'pending',
  notes TEXT,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (applicant_id) REFERENCES applicants(id)
);

CREATE TABLE payments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  applicant_id INT NOT NULL,
  invoice_number VARCHAR(50) UNIQUE,
  amount DECIMAL(12,2) NOT NULL,
  method VARCHAR(50),
  payment_status VARCHAR(30) DEFAULT 'unpaid',
  proof_file VARCHAR(255),
  paid_at TIMESTAMP NULL,
  FOREIGN KEY (applicant_id) REFERENCES applicants(id)
);

CREATE TABLE selection_results (
  id INT PRIMARY KEY AUTO_INCREMENT,
  applicant_id INT NOT NULL,
  decision_status VARCHAR(30) NOT NULL,
  accepted_program_id INT NULL,
  announcement_date DATETIME NULL,
  notes TEXT,
  FOREIGN KEY (applicant_id) REFERENCES applicants(id),
  FOREIGN KEY (accepted_program_id) REFERENCES programs(id)
);

CREATE TABLE notifications (
  id INT PRIMARY KEY AUTO_INCREMENT,
  applicant_id INT NOT NULL,
  channel VARCHAR(30),
  title VARCHAR(150),
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (applicant_id) REFERENCES applicants(id)
);
