import datetime
from dateutil.relativedelta import relativedelta


def relativedelta_total_months(dt1: datetime.date,
                               dt2: datetime.date) -> int:
    rd = relativedelta(dt1, dt2)
    years = rd.years
    months_only = rd.months
    total_months = years * 12 + months_only
    return total_months
