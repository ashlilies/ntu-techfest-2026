import os

def getenv(key: str):
    val = os.getenv(key)
    if val == None:
        raise EnvironmentVariableMissingException()
    return val

class EnvironmentVariableMissingException(Exception):
    pass
