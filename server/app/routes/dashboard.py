from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from ..extensions import db
from ..models import User, Student, Teacher, Course, Enrollment

bp = Blueprint("dashboard", __name__, url_prefix="/api/dashboard")


@bp.get("/summary")
@jwt_required()
def summary():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404

    # ADMIN: global stats
    if user.role == "admin":
        students_count = db.session.query(Student).count()
        teachers_count = db.session.query(Teacher).count()
        courses_count = db.session.query(Course).count()
        enrollments_count = db.session.query(Enrollment).count()

        recent_students = Student.query.order_by(Student.created_at.desc()).limit(5).all()
        recent_courses = Course.query.order_by(Course.created_at.desc()).limit(5).all()
        recent_grades = Enrollment.query.order_by(Enrollment.created_at.desc()).limit(5).all()

        return jsonify({
            "user": user.to_dict(),
            "scope": "global",
            "counts": {
                "students": students_count,
                "teachers": teachers_count,
                "courses": courses_count,
                "grades": enrollments_count,
            },
            "recent": {
                "students": [s.to_dict() for s in recent_students],
                "courses": [c.to_dict() for c in recent_courses],
                "grades": [e.to_dict() for e in recent_grades],
            }
        }), 200

    # TEACHER: scoped to their courses if linked; otherwise global read-only counts
    if user.role == "teacher":
        teacher = Teacher.query.get(user.teacher_id) if user.teacher_id else None

        if teacher:
            my_courses = Course.query.filter_by(teacher_id=teacher.id).order_by(Course.created_at.desc()).all()
            my_course_ids = [c.id for c in my_courses]

            grades_q = Enrollment.query
            if my_course_ids:
                grades_q = grades_q.filter(Enrollment.course_id.in_(my_course_ids))

            recent_grades = grades_q.order_by(Enrollment.created_at.desc()).limit(10).all()

            return jsonify({
                "user": user.to_dict(),
                "scope": "teacher",
                "teacher": teacher.to_dict(),
                "counts": {
                    "my_courses": len(my_courses),
                    "my_grades_recorded": grades_q.count() if my_course_ids else 0,
                },
                "recent": {
                    "courses": [c.to_dict() for c in my_courses[:5]],
                    "grades": [e.to_dict() for e in recent_grades],
                }
            }), 200

        # teacher user not linked -> still works, but not scoped
        return jsonify({
            "user": user.to_dict(),
            "scope": "teacher_unlinked",
            "counts": {
                "students": db.session.query(Student).count(),
                "courses": db.session.query(Course).count(),
                "grades": db.session.query(Enrollment).count(),
            },
            "recent": {
                "grades": [e.to_dict() for e in Enrollment.query.order_by(Enrollment.created_at.desc()).limit(10).all()]
            }
        }), 200

    # STUDENT: personal transcript + personal summary
    if user.role == "student":
        if not user.student_id:
            return jsonify({"error": "Student account is not linked to a student record."}), 400

        student = Student.query.get(user.student_id)
        if not student:
            return jsonify({"error": "Linked student record not found"}), 404

        enrollments = (
            Enrollment.query
            .filter_by(student_id=student.id)
            .order_by(Enrollment.year.desc().nullslast(), Enrollment.term.desc().nullslast(), Enrollment.created_at.desc())
            .all()
        )

        # compute simple stats
        grades_count = len(enrollments)
        avg_score = None
        numeric_scores = [e.score for e in enrollments if e.score is not None]
        if numeric_scores:
            avg_score = round(sum(numeric_scores) / len(numeric_scores), 2)

        # group transcript
        grouped = {}
        for e in enrollments:
            key = (e.year or "N/A", e.term or "N/A")
            grouped.setdefault(key, []).append(e.to_dict())

        transcript = [{"year": k[0], "term": k[1], "records": v} for k, v in grouped.items()]

        # show the latest 5 grade records too
        recent = sorted(enrollments, key=lambda x: x.created_at or 0, reverse=True)[:5]

        return jsonify({
            "user": user.to_dict(),
            "scope": "student",
            "student": student.to_dict(),
            "counts": {
                "grades_recorded": grades_count,
                "average_score": avg_score,
            },
            "recent": {
                "grades": [e.to_dict() for e in recent],
            },
            "transcript": transcript
        }), 200

    return jsonify({"error": "Forbidden"}), 403
