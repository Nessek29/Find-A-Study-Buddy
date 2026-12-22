-- Student Management Database Demo
-- Demonstrates SQL skills for portfolio
-- Author: Simbil Nessek

-- For MySQL 8. To run it again, drop the student_management database first.

-- Create database
CREATE DATABASE student_management;
USE student_management;

-- Create Students table
CREATE TABLE students (
    student_id VARCHAR(10) PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    program VARCHAR(50) NOT NULL,
    year_level INT NOT NULL,
    gpa DECIMAL(3,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Study Groups table
CREATE TABLE study_groups (
    group_id VARCHAR(10) PRIMARY KEY,
    group_name VARCHAR(100) NOT NULL,
    subject VARCHAR(50) NOT NULL,
    max_members INT DEFAULT 6,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Group Members junction table
CREATE TABLE group_members (
    group_id VARCHAR(10),
    student_id VARCHAR(10),
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (group_id, student_id),
    FOREIGN KEY (group_id) REFERENCES study_groups(group_id),
    FOREIGN KEY (student_id) REFERENCES students(student_id)
);

-- Create Study Sessions table
CREATE TABLE study_sessions (
    session_id INT AUTO_INCREMENT PRIMARY KEY,
    group_id VARCHAR(10),
    session_date DATE NOT NULL,
    topic VARCHAR(100) NOT NULL,
    duration_minutes INT NOT NULL,
    attendance_count INT DEFAULT 0,
    FOREIGN KEY (group_id) REFERENCES study_groups(group_id)
);

-- Insert sample students
INSERT INTO students (student_id, first_name, last_name, email, program, year_level, gpa) VALUES
('STU001', 'Alice', 'Johnson', 'alice.johnson@university.ca', 'Computer Science', 3, 3.8),
('STU002', 'Bob', 'Smith', 'bob.smith@university.ca', 'Mathematics', 2, 3.5),
('STU003', 'Carol', 'Davis', 'carol.davis@university.ca', 'Computer Science', 4, 3.9),
('STU004', 'David', 'Wilson', 'david.wilson@university.ca', 'Engineering', 3, 3.2),
('STU005', 'Eva', 'Brown', 'eva.brown@university.ca', 'Mathematics', 2, 3.7),
('STU006', 'Frank', 'Miller', 'frank.miller@university.ca', 'Computer Science', 2, 3.4),
('STU007', 'Grace', 'Taylor', 'grace.taylor@university.ca', 'Engineering', 4, 3.6),
('STU008', 'Henry', 'Clark', 'henry.clark@university.ca', 'Mathematics', 1, 3.1);

-- Insert study groups
INSERT INTO study_groups (group_id, group_name, subject, max_members) VALUES
('GRP001', 'CS Study Squad', 'Programming', 4),
('GRP002', 'Math Masters', 'Calculus', 3),
('GRP003', 'Engineering Excellence', 'Data Structures', 5);

-- Insert group members
INSERT INTO group_members (group_id, student_id) VALUES
('GRP001', 'STU001'),
('GRP001', 'STU003'),
('GRP001', 'STU006'),
('GRP002', 'STU002'),
('GRP002', 'STU005'),
('GRP003', 'STU004'),
('GRP003', 'STU007');

-- Insert study sessions
INSERT INTO study_sessions (group_id, session_date, topic, duration_minutes, attendance_count) VALUES
('GRP001', '2025-01-15', 'Data Structures and Algorithms', 120, 3),
('GRP001', '2025-01-22', 'Object-Oriented Programming', 90, 3),
('GRP002', '2025-01-16', 'Differential Equations', 90, 2),
('GRP002', '2025-01-23', 'Linear Algebra Review', 60, 2),
('GRP003', '2025-01-17', 'Database Design', 150, 2);

-- Query 1: Find all students with GPA above 3.5
SELECT 
    student_id,
    CONCAT(first_name, ' ', last_name) AS full_name,
    program,
    gpa
FROM students 
WHERE gpa > 3.5
ORDER BY gpa DESC;

-- Query 2: Get study group statistics
SELECT 
    sg.group_name,
    sg.subject,
    COUNT(gm.student_id) AS current_members,
    sg.max_members,
    ROUND((COUNT(gm.student_id) / sg.max_members) * 100, 2) AS capacity_percentage
FROM study_groups sg
LEFT JOIN group_members gm ON sg.group_id = gm.group_id
GROUP BY sg.group_id, sg.group_name, sg.subject, sg.max_members
ORDER BY capacity_percentage DESC;

-- Query 3: Find students not in any study group
SELECT 
    s.student_id,
    CONCAT(s.first_name, ' ', s.last_name) AS full_name,
    s.program,
    s.gpa
FROM students s
LEFT JOIN group_members gm ON s.student_id = gm.student_id
WHERE gm.student_id IS NULL
ORDER BY s.gpa DESC;

-- Query 4: Calculate average GPA by program
SELECT 
    program,
    COUNT(*) AS student_count,
    ROUND(AVG(gpa), 2) AS average_gpa,
    ROUND(MAX(gpa), 2) AS highest_gpa,
    ROUND(MIN(gpa), 2) AS lowest_gpa
FROM students
GROUP BY program
ORDER BY average_gpa DESC;

-- Query 5: Find study groups with most sessions
SELECT 
    sg.group_name,
    sg.subject,
    COUNT(ss.session_id) AS total_sessions,
    SUM(ss.duration_minutes) AS total_duration_minutes,
    ROUND(AVG(ss.attendance_count), 1) AS avg_attendance
FROM study_groups sg
LEFT JOIN study_sessions ss ON sg.group_id = ss.group_id
GROUP BY sg.group_id, sg.group_name, sg.subject
ORDER BY total_sessions DESC;

-- Query 6: Find potential study buddies (students with similar programs and GPA ranges)
SELECT 
    s1.student_id AS student1_id,
    CONCAT(s1.first_name, ' ', s1.last_name) AS student1_name,
    s1.program AS student1_program,
    s1.gpa AS student1_gpa,
    s2.student_id AS student2_id,
    CONCAT(s2.first_name, ' ', s2.last_name) AS student2_name,
    s2.program AS student2_program,
    s2.gpa AS student2_gpa,
    ABS(s1.gpa - s2.gpa) AS gpa_difference
FROM students s1
JOIN students s2 ON s1.student_id < s2.student_id
WHERE s1.program = s2.program 
    AND ABS(s1.gpa - s2.gpa) <= 0.5
ORDER BY s1.program, gpa_difference;

-- Query 7: Get comprehensive student profile with group information
SELECT 
    s.student_id,
    CONCAT(s.first_name, ' ', s.last_name) AS full_name,
    s.email,
    s.program,
    s.year_level,
    s.gpa,
    COALESCE(GROUP_CONCAT(sg.group_name SEPARATOR ', '), 'No groups') AS study_groups,
    COALESCE(COUNT(gm.group_id), 0) AS group_count
FROM students s
LEFT JOIN group_members gm ON s.student_id = gm.student_id
LEFT JOIN study_groups sg ON gm.group_id = sg.group_id
GROUP BY s.student_id, s.first_name, s.last_name, s.email, s.program, s.year_level, s.gpa
ORDER BY s.gpa DESC;

-- Query 8: Calculate study session statistics
SELECT 
    DATE(ss.session_date) AS session_date,
    sg.group_name,
    ss.topic,
    ss.duration_minutes,
    ss.attendance_count,
    ROUND(ss.attendance_count / sg.max_members * 100, 1) AS attendance_rate
FROM study_sessions ss
JOIN study_groups sg ON ss.group_id = sg.group_id
ORDER BY ss.session_date DESC;

-- Query 9: Find students who would benefit from study groups (high GPA, no groups)
SELECT 
    s.student_id,
    CONCAT(s.first_name, ' ', s.last_name) AS full_name,
    s.program,
    s.gpa,
    'Recommend joining a study group' AS recommendation
FROM students s
LEFT JOIN group_members gm ON s.student_id = gm.student_id
WHERE gm.student_id IS NULL 
    AND s.gpa >= 3.0
ORDER BY s.gpa DESC;

-- Query 10: Create a view for easy access to student statistics
-- EXISTS counts each student once, even one who is in several groups
CREATE VIEW student_statistics AS
SELECT 
    s.program,
    COUNT(*) AS total_students,
    ROUND(AVG(s.gpa), 2) AS avg_gpa,
    ROUND(MAX(s.gpa), 2) AS max_gpa,
    ROUND(MIN(s.gpa), 2) AS min_gpa,
    SUM(EXISTS (SELECT 1 FROM group_members gm WHERE gm.student_id = s.student_id)) AS students_in_groups,
    ROUND(AVG(EXISTS (SELECT 1 FROM group_members gm WHERE gm.student_id = s.student_id)) * 100, 1) AS participation_rate
FROM students s
GROUP BY s.program;

-- Query the view
SELECT * FROM student_statistics ORDER BY avg_gpa DESC;

-- Clean up (optional)
-- DROP DATABASE student_management;
