function valid_email(column_name) {
  return `REGEXP_CONTAINS(${column_name},
    r'^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')`;
}

function positive_amount(column_name) {
  return `${column_name} > 0`;
}

module.exports = { valid_email, positive_amount };