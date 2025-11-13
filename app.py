from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/general-projects')
def general_projects():
    return render_template('general_projects.html')

@app.route('/python-projects')
def python_projects():
    return render_template('python_projects.html')

if __name__ == '__main__':
    app.run(debug=True)
