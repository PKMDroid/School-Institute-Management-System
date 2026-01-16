from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from ..extensions import db
from ..models import User, Student, Teacher, Course, Enrollment

bp = Blueprint("school", __name__, url_prefix="/api")


def require_roles(*roles):
    """
    Simple role gate. Usage:
      require_roles("admin", "teacher")
    """
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user or user.role not in roles:
        return None, (jsonify({"error": "Forbidden"}), 403)
    return user, None


# Students

@bp.get("/students")
@jwt_required()
def students_list():
    user, err = require_roles("admin", "teacher")
    if err:
        return err

    students = Student.query.order_by(Student.created_at.desc()).all()
    return jsonify([s.to_dict() for s in students]), 200


@bp.post("/students")
@jwt_required()
def students_create():
    user, err = require_roles("admin")
    if err:
        return err

    data = request.get_json(silent=True) or {}
    required = ["admission_no", "first_name", "last_name"]
    missing = [k for k in required if not (data.get(k) or "").strip()]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

    student = Student(
        admission_no=data["admission_no"].strip(),
        first_name=data["first_name"].strip(),
        last_name=data["last_name"].strip(),
        email=(data.get("email") or None),
        phone=(data.get("phone") or None),
        year=(data.get("year") or None),
        stream=(data.get("stream") or None),
    )

    db.session.add(student)
    db.session.commit()
    return jsonify(student.to_dict()), 201


@bp.get("/students/<int:student_id>")
@jwt_required()
def students_get(student_id):
    user, err = require_roles("admin", "teacher")
    if err:
        return err

    s = Student.query.get_or_404(student_id)
    return jsonify(s.to_dict()), 200


@bp.patch("/students/<int:student_id>")
@jwt_required()
def students_update(student_id):
    user, err = require_roles("admin")
    if err:
        return err

    s = Student.query.get_or_404(student_id)
    data = request.get_json(silent=True) or {}

    for field in ["admission_no", "first_name", "last_name", "email", "phone", "year", "stream"]:
        if field in data:
            val = data.get(field)
            setattr(s, field, val.strip() if isinstance(val, str) else val)

    db.session.commit()
    return jsonify(s.to_dict()), 200


@bp.delete("/students/<int:student_id>")
@jwt_required()
def students_delete(student_id):
    user, err = require_roles("admin")
    if err:
        return err

    s = Student.query.get_or_404(student_id)
    db.session.delete(s)
    db.session.commit()
    return jsonify({"deleted": True}), 200


# Teachers

@bp.get("/teachers")
@jwt_required()
def teachers_list():
    user, err = require_roles("admin", "teacher")
    if err:
        return err

    teachers = Teacher.query.order_by(Teacher.created_at.desc()).all()
    return jsonify([t.to_dict() for t in teachers]), 200


@bp.post("/teachers")
@jwt_required()
def teachers_create():
    user, err = require_roles("admin")
    if err:
        return err

    data = request.get_json(silent=True) or {}
    required = ["staff_no", "first_name", "last_name"]
    missing = [k for k in required if not (data.get(k) or "").strip()]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

    teacher = Teacher(
        staff_no=data["staff_no"].strip(),
        first_name=data["first_name"].strip(),
        last_name=data["last_name"].strip(),
        email=(data.get("email") or None),
        phone=(data.get("phone") or None),
        department=(data.get("department") or None),
    )

    db.session.add(teacher)
    db.session.commit()
    return jsonify(teacher.to_dict()), 201


# Courses (Classes)

@bp.get("/courses")
@jwt_required()
def courses_list():
    user, err = require_roles("admin", "teacher")
    if err:
        return err

    courses = Course.query.order_by(Course.created_at.desc()).all()
    return jsonify([c.to_dict() for c in courses]), 200


@bp.post("/courses")
@jwt_required()
def courses_create():
    user, err = require_roles("admin")
    if err:
        return err

    data = request.get_json(silent=True) or {}
    required = ["code", "name"]
    missing = [k for k in required if not (data.get(k) or "").strip()]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

    course = Course(
        code=data["code"].strip(),
        name=data["name"].strip(),
        teacher_id=data.get("teacher_id"),
    )

    db.session.add(course)
    db.session.commit()
    return jsonify(course.to_dict()), 201


@bp.patch("/courses/<int:course_id>")
@jwt_required()
def courses_update(course_id):
    user, err = require_roles("admin")
    if err:
        return err

    c = Course.query.get_or_404(course_id)
    data = request.get_json(silent=True) or {}

    for field in ["code", "name", "teacher_id"]:
        if field in data:
            val = data.get(field)
            setattr(c, field, val.strip() if isinstance(val, str) else val)

    db.session.commit()
    return jsonify(c.to_dict()), 200


@bp.delete("/courses/<int:course_id>")
@jwt_required()
def courses_delete(course_id):
    user, err = require_roles("admin")
    if err:
        return err

    c = Course.query.get_or_404(course_id)
    db.session.delete(c)
    db.session.commit()
    return jsonify({"deleted": True}), 200

# Enrollments & Grades

@bp.get("/enrollments")
@jwt_required()
def enrollments_list():
    user, err = require_roles("admin", "teacher")
    if err:
        return err

    enrollments = Enrollment.query.order_by(Enrollment.created_at.desc()).all()
    return jsonify([e.to_dict() for e in enrollments]), 200


@bp.post("/enrollments")
@jwt_required()
def enrollments_create():
    user, err = require_roles("admin", "teacher")
    if err:
        return err

    data = request.get_json(silent=True) or {}
    required = ["student_id", "course_id"]
    missing = [k for k in required if data.get(k) is None]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

    e = Enrollment(
        student_id=int(data["student_id"]),
        course_id=int(data["course_id"]),
        term=(data.get("term") or None),
        year=(data.get("year") or None),
        score=data.get("score"),
        grade=(data.get("grade") or None),
    )

    db.session.add(e)
    db.session.commit()
    return jsonify(e.to_dict()), 201


@bp.patch("/enrollments/<int:enrollment_id>")
@jwt_required()
def enrollments_update(enrollment_id):
    user, err = require_roles("admin", "teacher")
    if err:
        return err

    e = Enrollment.query.get_or_404(enrollment_id)
    data = request.get_json(silent=True) or {}

    for field in ["term", "year", "score", "grade"]:
        if field in data:
            val = data.get(field)
            setattr(e, field, val.strip() if isinstance(val, str) else val)

    db.session.commit()
    return jsonify(e.to_dict()), 200


@bp.delete("/enrollments/<int:enrollment_id>")
@jwt_required()
def enrollments_delete(enrollment_id):
    user, err = require_roles("admin")
    if err:
        return err

    e = Enrollment.query.get_or_404(enrollment_id)
    db.session.delete(e)
    db.session.commit()
    return jsonify({"deleted": True}), 200

# Transcripts (computed)

@bp.get("/students/<int:student_id>/transcript")
@jwt_required()
def student_transcript(student_id):
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404

    # Admin/Teacher can view any student transcript
    # Student can only view their own transcript
    if user.role == "student":
        if not user.student_id:
            return jsonify({"error": "Student account is not linked to a student record."}), 400
        if user.student_id != student_id:
            return jsonify({"error": "Forbidden"}), 403

    if user.role not in {"admin", "teacher", "student"}:
        return jsonify({"error": "Forbidden"}), 403

    student = Student.query.get_or_404(student_id)
    enrollments = (
        Enrollment.query
        .filter_by(student_id=student_id)
        .order_by(Enrollment.year.desc().nullslast(), Enrollment.term.desc().nullslast())
        .all()
    )

    grouped = {}
    for e in enrollments:
        key = (e.year or "N/A", e.term or "N/A")
        grouped.setdefault(key, []).append(e.to_dict())

    transcript = [{"year": k[0], "term": k[1], "records": v} for k, v in grouped.items()]

    return jsonify({"student": student.to_dict(), "transcript": transcript}), 200



