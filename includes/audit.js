function audit_columns() {
  return `
    CURRENT_TIMESTAMP() AS processed_at,
    'dataform' AS processed_by
  `;
}

module.exports = { audit_columns }