from sqlalchemy.orm import validates
from app.database import db, bcrypt

class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)

    # Replace username with email
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)

    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), nullable=False)

    enrollments = db.relationship(
        "Enrollment",
        back_populates="user",
        cascade="all, delete"
    )

    def set_password(self, password):
        self.password_hash = bcrypt.generate_password_hash(password).decode("utf-8")

    def check_password(self, password):
        return bcrypt.check_password_hash(self.password_hash, password)

    @validates("email")
    def validate_email(self, key, email):
        # Basic validation (not perfect RFC validation, but practical)
        if not email or "@" not in email:
            raise ValueError("Invalid email address")

        email = email.strip().lower()

        if len(email) > 255:
            raise ValueError("Email must be 255 characters or less")

        return email

    def to_dict(self):
        return {
            "id": self.id,
            "email": self.email,
            "role": self.role
        }
