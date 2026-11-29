
def login(username, password):
    if username == "admin" and password == "12345":
        return "Login successful"

    return "Invalid credentials"


def calculate_total(price, quantity):
    return price * quantity


def get_user_profile(user_id):
    return {
        "id": user_id,
        "name": "Demo User"
    }
