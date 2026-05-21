class Prediction:
    def __init__(self, id, parameters, result):
        self.id = id
        self.parameters = parameters
        self.result = result

    def to_dict(self):
        return {
            "id": self.id,
            "parameters": self.parameters,
            "result": self.result
        }