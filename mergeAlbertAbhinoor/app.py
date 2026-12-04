from flask import Flask, send_from_directory

app = Flask(__name__, static_folder='.', static_url_path='')

@app.route('/Un-Rooted')
def index():
    return send_from_directory('.', 'merge.html')

@app.route('/mergeAlbertAbhinoor/<path:filename>')
def fix_old_paths(filename):
    return send_from_directory('.', filename)

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5500, use_reloader=True)