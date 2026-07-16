-- Database schema for SHENova ONE platform

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'USER',
    onboarding_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS onboarding_profiles (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    age INT,
    education VARCHAR(255),
    career_goal VARCHAR(255),
    country VARCHAR(100),
    skills TEXT, -- Comma separated
    interests TEXT, -- Comma separated
    financial_status VARCHAR(100),
    current_challenges TEXT,
    success_score INT DEFAULT 0,
    growth_index INT DEFAULT 0,
    risk_level VARCHAR(50) DEFAULT 'Medium',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS opportunities (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(100) NOT NULL, -- SCHOLARSHIP, INTERNSHIP, GRANT, JOB
    provider VARCHAR(255) NOT NULL,
    description TEXT,
    acceptance_probability INT DEFAULT 75,
    difficulty VARCHAR(50) DEFAULT 'Medium',
    success_tips TEXT,
    deadline VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_achievements (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    xp_rewarded INT DEFAULT 100,
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS chat_messages (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    sender VARCHAR(50) NOT NULL, -- 'USER' or 'AI'
    message TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed some default opportunities for the demo
INSERT INTO opportunities (title, type, provider, description, acceptance_probability, difficulty, success_tips, deadline)
VALUES 
('Tech Women Scholarship 2026', 'SCHOLARSHIP', 'Google Women Techmakers', 'Scholarship supporting women in computer science and engineering fields.', 85, 'Medium', 'Highlight your open source contributions and leadership experience in university clubs.', '2026-09-30')
ON CONFLICT DO NOTHING;

INSERT INTO opportunities (title, type, provider, description, acceptance_probability, difficulty, success_tips, deadline)
VALUES 
('AI Research Fellowship', 'SCHOLARSHIP', 'Meta AI Lab', 'Fellowship focusing on deep learning, generative AI, and safety architectures.', 62, 'Hard', 'Submit a detailed research proposal aligning with Meta Open Source LLM models.', '2026-10-15')
ON CONFLICT DO NOTHING;

INSERT INTO opportunities (title, type, provider, description, acceptance_probability, difficulty, success_tips, deadline)
VALUES 
('SheStarts Incubator Grant', 'GRANT', 'Global Women Founders Fund', 'Seed grant supporting early stage tech startups founded by women.', 74, 'Medium', 'Clearly demonstrate your product-market fit, competitor SWOT analysis and Business Canvas.', '2026-11-01')
ON CONFLICT DO NOTHING;
