import os
import json

path = os.path.dirname(os.path.abspath(__file__))
script_file = "record.json"

with open(script_file, "w") as f:
    f.write("{}")

with open(os.path.join(path, script_file), "r") as file:
    read_data = json.load(file)

def read_all(filename):
    with open(os.path.join(path, filename), 'r') as file:
        return file.read()

def read_data_process(current_folder):
    try:
        for item in os.listdir(current_folder):
            path = os.path.join(current_folder, item)
            print(path)

            if any((item.endswith(k) for k in ["py", "bat", "exe", "jpg", "png", "gitignore", "md"])):
                continue

            if "node_modules" in path or "venv" in path or script_file in path:
                continue

            if os.path.isfile(path):
                content = read_all(path)
                read_data[path] = content

            elif os.path.isdir(path):
                read_data_process(path)

    except Exception as error:
        print(f"Error during search: {error}")

read_data_process(path)

with open(os.path.join(path, script_file), "w") as file:
    json.dump(read_data, file, indent=4)

