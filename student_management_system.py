#!/usr/bin/env python3
"""
Student Management System
A Python application for managing student data and study groups
Demonstrates: OOP, File I/O, Data Processing, JSON handling
"""

import json
import csv
from datetime import datetime
from typing import List, Dict, Optional
import os
import tempfile

class Student:
    """Represents a student with their information and study preferences"""
    
    def __init__(self, student_id: str, name: str, email: str, program: str, 
                 year: int, gpa: float = 0.0):
        self.student_id = student_id
        self.name = name
        self.email = email
        self.program = program
        self.year = year
        self.gpa = gpa
        self.study_preferences = {
            'subjects': [],
            'learning_style': '',
            'availability': [],
            'study_goals': []
        }
        self.created_at = datetime.now().isoformat()
    
    def add_study_preference(self, subject: str, learning_style: str = '', 
                            availability: str = '', study_goal: str = ''):
        """Add study preferences for the student"""
        if subject not in self.study_preferences['subjects']:
            self.study_preferences['subjects'].append(subject)
        
        if learning_style:
            self.study_preferences['learning_style'] = learning_style
        if availability:
            if availability not in self.study_preferences['availability']:
                self.study_preferences['availability'].append(availability)
        if study_goal and study_goal not in self.study_preferences['study_goals']:
            self.study_preferences['study_goals'].append(study_goal)
    
    def to_dict(self) -> Dict:
        """Convert student to dictionary for JSON serialization"""
        return {
            'student_id': self.student_id,
            'name': self.name,
            'email': self.email,
            'program': self.program,
            'year': self.year,
            'gpa': self.gpa,
            'study_preferences': self.study_preferences,
            'created_at': self.created_at
        }
    
    @classmethod
    def from_dict(cls, data: Dict) -> 'Student':
        """Create Student object from dictionary"""
        student = cls(
            data['student_id'],
            data['name'],
            data['email'],
            data['program'],
            data['year'],
            data.get('gpa', 0.0)
        )
        student.study_preferences = data.get('study_preferences', {
            'subjects': [],
            'learning_style': '',
            'availability': [],
            'study_goals': []
        })
        student.created_at = data.get('created_at', datetime.now().isoformat())
        return student
    
    def __str__(self) -> str:
        return f"Student({self.student_id}): {self.name} - {self.program} Year {self.year}"

class StudyGroup:
    """Represents a study group with members and activities"""
    
    def __init__(self, group_id: str, name: str, subject: str, max_members: int = 6):
        self.group_id = group_id
        self.name = name
        self.subject = subject
        self.max_members = max_members
        self.members: List[Student] = []
        self.sessions = []
        self.created_at = datetime.now().isoformat()
    
    def add_member(self, student: Student) -> bool:
        """Add a student, unless the group is full or they are already in it"""
        already_in = any(member.student_id == student.student_id for member in self.members)
        if not already_in and len(self.members) < self.max_members:
            self.members.append(student)
            return True
        return False
    
    def remove_member(self, student_id: str) -> bool:
        """Remove a student from the study group"""
        for i, member in enumerate(self.members):
            if member.student_id == student_id:
                del self.members[i]
                return True
        return False
    
    def add_session(self, date: str, topic: str, duration: int):
        """Add a study session to the group"""
        session = {
            'date': date,
            'topic': topic,
            'duration': duration,
            'attendance': len(self.members)
        }
        self.sessions.append(session)
    
    def get_group_stats(self) -> Dict:
        """Get statistics about the study group"""
        return {
            'group_id': self.group_id,
            'name': self.name,
            'subject': self.subject,
            'member_count': len(self.members),
            'max_members': self.max_members,
            'sessions_count': len(self.sessions),
            'average_gpa': sum(member.gpa for member in self.members) / len(self.members) if self.members else 0
        }
    
    def to_dict(self) -> Dict:
        """Convert study group to dictionary for JSON serialization"""
        return {
            'group_id': self.group_id,
            'name': self.name,
            'subject': self.subject,
            'max_members': self.max_members,
            'members': [member.to_dict() for member in self.members],
            'sessions': self.sessions,
            'created_at': self.created_at
        }

class StudentManagementSystem:
    """Main system for managing students and study groups"""
    
    def __init__(self, data_file: str = "student_data.json"):
        self.data_file = data_file
        self.students: List[Student] = []
        self.study_groups: List[StudyGroup] = []
        self.load_data()
    
    def load_data(self):
        """Load student and study group data from JSON file"""
        if os.path.exists(self.data_file):
            try:
                with open(self.data_file, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                
                # Load students
                for student_data in data.get('students', []):
                    student = Student.from_dict(student_data)
                    self.students.append(student)
                
                # Load study groups
                for group_data in data.get('study_groups', []):
                    group = StudyGroup(
                        group_data['group_id'],
                        group_data['name'],
                        group_data['subject'],
                        group_data['max_members']
                    )
                    group.sessions = group_data.get('sessions', [])
                    group.created_at = group_data.get('created_at', datetime.now().isoformat())
                    
                    # Reconstruct members
                    for member_data in group_data.get('members', []):
                        member = Student.from_dict(member_data)
                        group.members.append(member)
                    
                    self.study_groups.append(group)
                    
            except (ValueError, KeyError, TypeError, AttributeError) as e:
                # Stop here: carrying on would save an empty list over the damaged file
                raise ValueError(f"{self.data_file} is damaged and was left as it is: {e!r}") from e
    
    def save_data(self):
        """Save all data to JSON file"""
        data = {
            'students': [student.to_dict() for student in self.students],
            'study_groups': [group.to_dict() for group in self.study_groups],
            'last_updated': datetime.now().isoformat()
        }
        
        # Write a new file, then swap it in, so a crash can't leave half a file
        temporary = f"{self.data_file}.tmp"
        with open(temporary, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2)
        os.replace(temporary, self.data_file)
    
    def add_student(self, student: Student) -> bool:
        """Add a new student to the system"""
        # Check if student already exists
        if any(s.student_id == student.student_id for s in self.students):
            print(f"Student with ID {student.student_id} already exists")
            return False
        
        self.students.append(student)
        self.save_data()
        return True
    
    def find_student(self, student_id: str) -> Optional[Student]:
        """Find a student by ID"""
        for student in self.students:
            if student.student_id == student_id:
                return student
        return None
    
    def create_study_group(self, name: str, subject: str, max_members: int = 6) -> StudyGroup:
        """Create a new study group"""
        numbers = [int(group.group_id.rsplit('_', 1)[-1]) for group in self.study_groups]
        group_id = f"GROUP_{max(numbers, default=0) + 1:03d}"
        group = StudyGroup(group_id, name, subject, max_members)
        self.study_groups.append(group)
        self.save_data()
        return group
    
    def join_group(self, group: StudyGroup, student: Student) -> bool:
        """Add a student to a group and save it"""
        if not group.add_member(student):
            return False
        self.save_data()
        return True
    
    def find_compatible_students(self, subject: str, min_gpa: float = 0.0) -> List[Student]:
        """Find students interested in a specific subject with minimum GPA"""
        compatible = []
        for student in self.students:
            if (subject in student.study_preferences['subjects'] and 
                student.gpa >= min_gpa):
                compatible.append(student)
        return compatible
    
    def generate_study_recommendations(self, student_id: str) -> List[Dict]:
        """Generate study recommendations for a student"""
        student = self.find_student(student_id)
        if not student:
            return []
        
        recommendations = []
        
        # Find compatible study groups
        for group in self.study_groups:
            if (group.subject in student.study_preferences['subjects'] and
                all(member.student_id != student_id for member in group.members) and
                len(group.members) < group.max_members):
                recommendations.append({
                    'type': 'study_group',
                    'group_id': group.group_id,
                    'name': group.name,
                    'subject': group.subject,
                    'available_spots': group.max_members - len(group.members)
                })
        
        # Find students who share any subject, most shared subjects first
        subjects = student.study_preferences['subjects']
        buddies = []
        for other in self.students:
            common = [s for s in other.study_preferences['subjects'] if s in subjects]
            if common and other.student_id != student_id:
                buddies.append({
                    'type': 'study_buddy',
                    'student_id': other.student_id,
                    'name': other.name,
                    'program': other.program,
                    'common_subjects': common
                })
        recommendations.extend(sorted(buddies, key=lambda buddy: -len(buddy['common_subjects'])))
        
        return recommendations
    
    def export_to_csv(self, filename: str = "students_export.csv"):
        """Export student data to CSV file"""
        try:
            with open(filename, 'w', newline='', encoding='utf-8') as csvfile:
                fieldnames = ['student_id', 'name', 'email', 'program', 'year', 'gpa', 
                             'subjects', 'learning_style', 'created_at']
                writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
                
                writer.writeheader()
                for student in self.students:
                    row = {
                        'student_id': student.student_id,
                        'name': student.name,
                        'email': student.email,
                        'program': student.program,
                        'year': student.year,
                        'gpa': student.gpa,
                        'subjects': ', '.join(student.study_preferences['subjects']),
                        'learning_style': student.study_preferences['learning_style'],
                        'created_at': student.created_at
                    }
                    writer.writerow(row)
            
            print(f"Student data exported to {filename}")
            return True
        except OSError as e:
            print(f"Error exporting to CSV: {e}")
            return False
    
    def get_system_stats(self) -> Dict:
        """Get overall system statistics"""
        total_students = len(self.students)
        total_groups = len(self.study_groups)
        active_groups = len([g for g in self.study_groups if len(g.members) > 0])
        
        programs = {}
        for student in self.students:
            programs[student.program] = programs.get(student.program, 0) + 1
        
        return {
            'total_students': total_students,
            'total_study_groups': total_groups,
            'active_groups': active_groups,
            'programs_distribution': programs,
            'average_gpa': sum(s.gpa for s in self.students) / total_students if total_students > 0 else 0
        }

def main():
    """Main function to demonstrate the Student Management System"""
    print("🎓 Student Management System")
    print("=" * 40)
    
    # Start from an empty file each time, so running the demo twice gives the same result
    data_file = os.path.join(tempfile.mkdtemp(), "student_data.json")
    sms = StudentManagementSystem(data_file)
    
    # Create sample students
    students_data = [
        ("STU001", "Alice Johnson", "alice@university.ca", "Computer Science", 3, 3.8),
        ("STU002", "Bob Smith", "bob@university.ca", "Mathematics", 2, 3.5),
        ("STU003", "Carol Davis", "carol@university.ca", "Computer Science", 4, 3.9),
        ("STU004", "David Wilson", "david@university.ca", "Engineering", 3, 3.2),
        ("STU005", "Eva Brown", "eva@university.ca", "Mathematics", 2, 3.7)
    ]
    
    print("\n📝 Adding sample students...")
    for data in students_data:
        student = Student(*data)
        student.add_study_preference("Programming", "Visual", "Evenings", "Exam Prep")
        if data[3] == "Mathematics":
            student.add_study_preference("Calculus", "Kinesthetic", "Weekends", "Homework")
        
        sms.add_student(student)
        print(f"✅ Added: {student}")
    
    # Create study groups
    print("\n👥 Creating study groups...")
    cs_group = sms.create_study_group("CS Study Squad", "Programming", 4)
    math_group = sms.create_study_group("Math Masters", "Calculus", 3)
    
    # Add members to groups
    cs_students = sms.find_compatible_students("Programming")
    for student in cs_students[:3]:
        sms.join_group(cs_group, student)
    
    math_students = sms.find_compatible_students("Calculus")
    for student in math_students[:2]:
        sms.join_group(math_group, student)
    
    print(f"✅ CS Group: {len(cs_group.members)} members")
    print(f"✅ Math Group: {len(math_group.members)} members")
    
    # Add study sessions
    cs_group.add_session("2025-01-15", "Data Structures", 120)
    math_group.add_session("2025-01-16", "Differential Equations", 90)
    sms.save_data()
    
    # Generate recommendations
    print("\n🔍 Generating study recommendations...")
    recommendations = sms.generate_study_recommendations("STU001")
    print(f"Found {len(recommendations)} recommendations for STU001")
    
    for rec in recommendations[:3]:  # Show first 3 recommendations
        if rec['type'] == 'study_group':
            print(f"📚 Study Group: {rec['name']} ({rec['available_spots']} spots available)")
        else:
            print(f"👤 Study Buddy: {rec['name']} - {rec['program']}")
    
    # Export data
    print("\n📊 Exporting data...")
    sms.export_to_csv(os.path.join(os.path.dirname(data_file), "students_export.csv"))
    
    # Show system statistics
    print("\n📈 System Statistics:")
    stats = sms.get_system_stats()
    print(f"Total Students: {stats['total_students']}")
    print(f"Total Groups: {stats['total_study_groups']}")
    print(f"Active Groups: {stats['active_groups']}")
    print(f"Average GPA: {stats['average_gpa']:.2f}")
    
    print("\n🎉 Student Management System demonstration completed!")
    print(f"Data saved to {data_file}")

if __name__ == "__main__":
    main()
