import json
from flask import Flask, Response, request, send_from_directory
app = Flask(__name__, static_folder='.', static_url_path='')

@app.route('/Un-Rooted')
def index():
  return send_from_directory('.', 'testTitle.html')

@app.route('/mergeAlbertAbhinoor/<path:filename>')
def fix_old_paths(filename):
  return send_from_directory('.', filename)

@app.route("/getMoney")
def getMoney():
  with open('money.json', 'w') as file:
    json.dump({'money': 60}, file)
  with open("money.json", "r") as file:
    data = json.load(file)
  return Response(json.dumps(data), mimetype="application/json")

@app.route("/changeMoney", methods=["POST"])
def changeMoney():
  with open("money.json", "r") as file:
    data = json.load(file)
  amount = request.json["amount"]
  if (data["money"]+amount)>=0:
    data["money"] += amount
    with open("money.json", "w") as file:
      json.dump(data, file)
    result = {"success": True, "money": data["money"]}
  return Response(json.dumps(result), mimetype="application/json")

if __name__ == '__main__':
    app.run(debug=True)
if __name__ == '__main__':
  app.run(debug=True)