def remove_exponent(num):
    """
    https://stackoverflow.com/questions/11227620/drop-trailing-zeros-from-decimal
    """
    return num.to_integral() if num == num.to_integral() else num.normalize()
