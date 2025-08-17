def getData(file_path):
    try:
        f = open(file_path, 'r')
        data = f.read()
        f.close()
        return data
    except:
        return None

def processData(data):
    lines = data.split('\n')
    result = []
    for line in lines:
        if len(line) > 0:
            parts = line.split(',')
            if len(parts) >= 2:
                try:
                    number = int(parts[1])
                    if number > 0:
                        result.append({'name': parts[0], 'value': number})
                except:
                    pass
    return result