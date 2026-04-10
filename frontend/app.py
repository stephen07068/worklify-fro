"""
app.py — Worklify Remote Jobs eRecruitment Platform (Decoupled Frontend)
====================================================
Flask frontend acts as a static server returning Jinja templates.
All data fetching and auth is handled client-side via JavaScript calling the Worklify_API.
The backend API URL is injected via the API_URL environment variable (set on Railway).
"""

import os
from flask import Flask, render_template
from datetime import datetime

app = Flask(__name__)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'worklify-secret-key-2024-xyz')

# The URL of the deployed Worklify API — set this as an env var on Railway
API_URL = os.environ.get('API_URL', 'http://localhost:5001/api')

@app.context_processor
def inject_globals():
    return {'now': datetime.utcnow(), 'api_url': API_URL}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/jobs')
def jobs():
    return render_template('jobs.html')

@app.route('/jobs/<int:job_id>/apply')
def apply(job_id):
    # Pass job_id so the JS knows which job to fetch and apply for
    return render_template('apply.html', job_id=job_id)

@app.route('/register')
def register():
    return render_template('register.html')

@app.route('/login')
def login():
    return render_template('login.html')

@app.route('/forgot-password')
def forgot_password():
    return render_template('forgot_password.html')

@app.route('/reset-password')
def reset_password():
    return render_template('reset_password.html')

@app.route('/application-letter')
def application_letter():
    return render_template('application_letter.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/admin')
def admin_dashboard():
    return render_template('admin_dashboard.html')

@app.route('/admin/jobs/create')
def admin_create_job():
    return render_template('admin_job_form.html', job_id=None)

@app.route('/admin/jobs/<int:job_id>/edit')
def admin_edit_job(job_id):
    return render_template('admin_job_form.html', job_id=job_id)

if __name__ == '__main__':
    print("[START] Worklify Frontend running on http://127.0.0.1:5000")
    print("        This frontend now relies on the API running on port 5001")
    app.run(debug=True, host='0.0.0.0', port=5000)
