import sys
import tempfile
import unittest
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from student_management_system import Student, StudentManagementSystem, main


class StudentManagementTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.file = Path(folder.name) / "data.json"
        self.system = StudentManagementSystem(str(self.file))
        self.ana = self.add("S1", "Ana", "Programming", "Calculus")
        self.ben = self.add("S2", "Ben", "Calculus")
        self.zoe = self.add("S3", "Zoë", "Programming", "Calculus")

    def add(self, student_id, name, *subjects):
        student = Student(student_id, name, f"{student_id}@example.com", "CS", 1, 3.0)
        for subject in subjects:
            student.add_study_preference(subject, "Visual", "Evenings", "Exam Prep")
        self.system.add_student(student)
        return student

    def test_group_members_are_still_there_after_a_restart(self):
        group = self.system.create_study_group("Night Owls", "Programming")
        self.assertTrue(self.system.join_group(group, self.ana))
        again = StudentManagementSystem(str(self.file))
        self.assertEqual([m.name for m in again.study_groups[0].members], ["Ana"])
        self.assertEqual(again.find_student("S3").name, "Zoë")

    def test_a_student_joins_once_and_a_full_group_is_closed(self):
        group = self.system.create_study_group("Pair", "Programming", 2)
        self.assertEqual([group.add_member(s) for s in (self.ana, self.ana, self.ben, self.zoe)],
                         [True, False, True, False])

    def test_recommendations_use_every_subject_and_skip_joined_groups(self):
        group = self.system.create_study_group("Night Owls", "Programming")
        names = [r["name"] for r in self.system.generate_study_recommendations("S1")]
        self.assertEqual(names, ["Night Owls", "Zoë", "Ben"])
        group.add_member(self.ana)
        names = [r["name"] for r in self.system.generate_study_recommendations("S1")]
        self.assertEqual(names, ["Zoë", "Ben"])

    def test_group_ids_stay_unique_after_a_group_is_removed(self):
        self.system.create_study_group("One", "Programming")
        self.system.create_study_group("Two", "Programming")
        del self.system.study_groups[0]
        self.assertEqual(self.system.create_study_group("Three", "Programming").group_id, "GROUP_003")

    def test_a_damaged_file_is_not_overwritten(self):
        self.file.write_text("{bad")
        with self.assertRaisesRegex(ValueError, "damaged"):
            StudentManagementSystem(str(self.file))
        self.assertEqual(self.file.read_text(), "{bad")

    def test_the_demo_runs(self):
        screen = StringIO()
        with redirect_stdout(screen):
            main()
        self.assertIn("CS Group: 3 members", screen.getvalue())


if __name__ == "__main__":
    unittest.main()
