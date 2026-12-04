const setupSQL = `
CREATE TABLE departments (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE employees (
    id INTEGER PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    department_id INTEGER REFERENCES departments(id),
    salary INTEGER NOT NULL
);

INSERT INTO departments VALUES
    (1, 'Support'), (2, 'Engineering'), (3, 'Operations'), (4, 'Design');

INSERT INTO employees (id, first_name, last_name, salary, department_id) VALUES
    (1, 'Maya',  'Reed',  60000, 1),
    (2, 'Leo',   'Park',  52000, 1),
    (3, 'Nina',  'Bell',  90000, 2),
    (4, 'Omar',  'Chen',  90000, 2),
    (5, 'Iris',  'Vale',  72000, 3),
    (6, 'Theo',  'West',  49000, 1),
    (7, 'Jules', 'Stone', 46000, NULL),
    (8, 'Ari',   'Lane',  78000, 3);
`;

const schema = [
  ['employees', 'id, first_name, last_name, salary, department_id (nullable FK)'],
  ['departments', 'id, name'],
];

function expectRows(columns, expected) {
  return rows => rows.length === expected.length && rows.every((row, i) =>
    Object.keys(row).length === columns.length &&
    columns.every((column, j) => row[column] === expected[i][j])
  );
}

const challenges = [
  {
    id: 'ai-filter',
    category: 'Interview drills',
    difficulty: 'Easy',
    title: 'Find the Support employees',
    description: 'Return every employee column for Support (department_id = 1). Sort by id ascending.',
    hint: 'Use SELECT *, then filter by department_id with WHERE.',
    expectedQuery: `SELECT *
FROM employees
WHERE department_id = 1
ORDER BY id;`,
    explanation: 'WHERE chooses rows. SELECT * returns all fields for those rows. ORDER BY makes the order explicit.',
    validateResult: expectRows(
      ['id', 'first_name', 'last_name', 'salary', 'department_id'],
      [[1, 'Maya', 'Reed', 60000, 1], [2, 'Leo', 'Park', 52000, 1], [6, 'Theo', 'West', 49000, 1]],
    ),
  },
  {
    id: 'ai-sort',
    category: 'Interview drills',
    difficulty: 'Easy',
    title: 'Sort salaries',
    description: 'Return id and salary for every employee. Sort salary highest first. For tied salaries, sort id lowest first.',
    hint: 'ORDER BY can have a separate sort direction for each column.',
    expectedQuery: `SELECT id, salary
FROM employees
ORDER BY salary DESC, id ASC;`,
    explanation: 'DESC puts higher salaries first. At 90,000, the second sort key puts id 3 before id 4. ASC is the default.',
    validateResult: expectRows(
      ['id', 'salary'],
      [[3, 90000], [4, 90000], [8, 78000], [5, 72000], [1, 60000], [2, 52000], [6, 49000], [7, 46000]],
    ),
  },
  {
    id: 'ai-like',
    category: 'Interview drills',
    difficulty: 'Easy',
    title: 'Match the second letter',
    description: 'Return id and last_name for employees whose last name has e as its second character. Sort by id.',
    hint: 'An underscore matches one character. A percent sign matches any number of characters.',
    expectedQuery: `SELECT id, last_name
FROM employees
WHERE last_name LIKE '_e%'
ORDER BY id;`,
    explanation: 'The underscore consumes the first character, e fixes the second character, and % matches the rest. Chen has e third, so it is excluded.',
    validateResult: expectRows(['id', 'last_name'], [[1, 'Reed'], [3, 'Bell'], [6, 'West']]),
  },
  {
    id: 'ai-distinct',
    category: 'Interview drills',
    difficulty: 'Easy',
    title: 'List departments with employees',
    description: 'Return each unique non-NULL department_id in employees once. Sort by department_id.',
    hint: 'Use DISTINCT on one column and IS NOT NULL to exclude unassigned employees.',
    expectedQuery: `SELECT DISTINCT department_id
FROM employees
WHERE department_id IS NOT NULL
ORDER BY department_id;`,
    explanation: 'DISTINCT applies to the selected values. Adding employee id to SELECT would make every row distinct again.',
    validateResult: expectRows(['department_id'], [[1], [2], [3]]),
  },
  {
    id: 'ai-having',
    category: 'Follow-ups',
    difficulty: 'Medium',
    title: 'Filter rows, then groups',
    description: 'Count employees earning at least 50,000 per department. Return department_id and employee_count for departments with at least two qualifying employees, sorted by department_id.',
    hint: 'Filter by salary before grouping. Filter by COUNT(*) after grouping.',
    expectedQuery: `SELECT department_id, COUNT(*) AS employee_count
FROM employees
WHERE salary >= 50000 AND department_id IS NOT NULL
GROUP BY department_id
HAVING COUNT(*) >= 2
ORDER BY department_id;`,
    explanation: 'Support has three employees, but only two meet the salary threshold. WHERE filters those individual rows first. HAVING checks the resulting count.',
    validateResult: expectRows(['department_id', 'employee_count'], [[1, 2], [2, 2], [3, 2]]),
  },
  {
    id: 'ai-left-join',
    category: 'Follow-ups',
    difficulty: 'Medium',
    title: 'Keep an empty department',
    description: 'Return department_id and employee_count for every department, including those with no employees. Sort by department_id.',
    hint: 'Start from departments and use LEFT JOIN. Count a column from the matching employee rows.',
    expectedQuery: `SELECT d.id AS department_id, COUNT(e.id) AS employee_count
FROM departments AS d
LEFT JOIN employees AS e ON e.department_id = d.id
GROUP BY d.id
ORDER BY d.id;`,
    explanation: 'Design has a NULL-extended join row. COUNT(e.id) ignores the NULL, so Design has zero employees. COUNT(*) would count that row.',
    validateResult: expectRows(['department_id', 'employee_count'], [[1, 3], [2, 2], [3, 2], [4, 0]]),
  },
  {
    id: 'ai-null',
    category: 'Follow-ups',
    difficulty: 'Easy',
    title: 'Find unassigned employees',
    description: 'Return id and first_name for employees whose department_id is NULL. Sort by id.',
    hint: 'Use IS NULL for a missing value.',
    expectedQuery: `SELECT id, first_name
FROM employees
WHERE department_id IS NULL
ORDER BY id;`,
    explanation: 'Comparing to NULL with = returns UNKNOWN. A WHERE clause retains only rows where its condition is true.',
    validateResult: expectRows(['id', 'first_name'], [[7, 'Jules']]),
  },
];

export default { challenges, setupSQL, schema };
