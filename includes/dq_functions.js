module.exports = {
  completeness: (table, column) => `
    SELECT *
    FROM ${table}
    WHERE ${column} IS NULL
  `,

  uniqueness: (table, column) => `
    SELECT ${column}, COUNT(*) AS cnt
    FROM ${table}
    GROUP BY ${column}
    HAVING cnt > 1
  `,

  validity: (table, column, valuesArray) => `
    SELECT *
    FROM ${table}
    WHERE ${column} NOT IN (${valuesArray.map(v => `'${v}'`).join(", ")})
  `
};