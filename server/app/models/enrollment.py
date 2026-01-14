from sqlalchemy.orm import validates
from sqlalchemy import CheckConstraint
from app.database import db

class Enrollment(db.Model):
    __tablename__ = "enrollments"
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    course_id = db.Column(db.Integer, db.ForeignKey("courses.id"), nullable=False)
    grade = db.Column(db.Integer)
    status = db.Column(db.String(20), default="pending")
    is_active = db.Column(db.Boolean, default=True)
    
    user = db.relationship("User", back_populates="enrollments")
    course = db.relationship("Course", back_populates="enrollments")
    
    __table_args__ = (
        CheckConstraint("grade >= 0 AND grade <= 100", name="grade_range"),
    )
    
    @validates("grade")
    def validate_grade(self, key, grade):
        if grade is not None and not (0 <= grade <= 100):
            raise ValueError("Grade must be between 0 and 100")
        return grade
    
    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "course_id": self.course_id,
            "grade": self.grade,
            "status": self.status,
            "is_active": self.is_active
        }