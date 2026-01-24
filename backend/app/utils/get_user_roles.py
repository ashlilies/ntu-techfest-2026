from sqlalchemy import text
from sqlalchemy.orm import Session

def get_user_roles(user_id: int, db: Session):
    """
    Fetch the roles (codes) for a given user from the database using raw SQL.
    Workaround for buggy sqlacodegen
    """
    query = text("""
        SELECT r.code
        FROM auth.user_role ur
        JOIN auth.role r ON ur.role_id = r.id
        WHERE ur.user_id = :user_id
    """)
    result = db.execute(query, {"user_id": user_id})
    roles = [row[0] for row in result.fetchall()]
    return roles