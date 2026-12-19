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
  {
    id: 'ai-and-or',
    category: 'Interview drills',
    difficulty: 'Easy',
    title: 'Combine AND and OR safely',
    description: 'Return id and salary for employees in department 1 or 2 who earn at least 55,000. Sort by id.',
    hint: 'Wrap the OR condition in parentheses so AND does not bind only to department_id = 2.',
    expectedQuery: `SELECT id, salary
FROM employees
WHERE (department_id = 1 OR department_id = 2)
  AND salary >= 55000
ORDER BY id;`,
    explanation: 'AND binds tighter than OR. Without parentheses, employees in department 1 with salaries below 55,000 (ids 2 and 6) also pass.',
    validateResult: expectRows(['id', 'salary'], [[1, 60000], [3, 90000], [4, 90000]]),
  },
  {
    id: 'ai-between-in',
    category: 'Interview drills',
    difficulty: 'Easy',
    title: 'Filter with IN and BETWEEN',
    description: 'Return id, first_name, and salary for employees in department 1 or 3 whose salary is between 52,000 and 75,000 inclusive. Sort by id.',
    hint: 'Use department_id IN (1, 3) and salary BETWEEN 52000 AND 75000.',
    expectedQuery: `SELECT id, first_name, salary
FROM employees
WHERE department_id IN (1, 3)
  AND salary BETWEEN 52000 AND 75000
ORDER BY id;`,
    explanation: 'IN replaces chained OR checks on one column. BETWEEN includes both endpoints, so Leo at 52,000 is included.',
    validateResult: expectRows(
      ['id', 'first_name', 'salary'],
      [[1, 'Maya', 60000], [2, 'Leo', 52000], [5, 'Iris', 72000]],
    ),
  },
  {
    id: 'ai-count-null',
    category: 'Follow-ups',
    difficulty: 'Easy',
    title: 'COUNT(*) vs COUNT(column)',
    description: 'Return one row with all_employees (total rows) and assigned_employees (employees with a non-NULL department_id).',
    hint: 'Use COUNT(*) alongside COUNT(department_id).',
    expectedQuery: `SELECT COUNT(*) AS all_employees,
       COUNT(department_id) AS assigned_employees
FROM employees;`,
    explanation: 'COUNT(*) counts every row including NULLs (8). COUNT(department_id) skips Jules because department_id is NULL (7).',
    validateResult: expectRows(['all_employees', 'assigned_employees'], [[8, 7]]),
  },
  {
    id: 'ai-top-n',
    category: 'Follow-ups',
    difficulty: 'Easy',
    title: 'Top 3 highest salaries',
    description: 'Return id and salary for the 3 highest-paid employees. Break ties by lowest id first.',
    hint: 'Order by salary DESC, id ASC, then limit to 3 rows.',
    expectedQuery: `SELECT id, salary
FROM employees
ORDER BY salary DESC, id ASC
LIMIT 3;`,
    explanation: 'LIMIT 3 returns exactly three rows. If an interviewer asks for the top 3 distinct salary levels including ties, use DENSE_RANK() over salary DESC.',
    validateResult: expectRows(['id', 'salary'], [[3, 90000], [4, 90000], [8, 78000]]),
  },
  {
    id: 'ai-left-join-on',
    category: 'Follow-ups',
    difficulty: 'Medium',
    title: 'Filter right table in ON',
    description: 'For every department (including empty ones), return department_id and high_earners: the count of employees earning at least 60,000. Sort by department_id.',
    hint: 'Put e.salary >= 60000 inside the LEFT JOIN ON clause, and count e.id.',
    expectedQuery: `SELECT d.id AS department_id, COUNT(e.id) AS high_earners
FROM departments AS d
LEFT JOIN employees AS e
    ON e.department_id = d.id AND e.salary >= 60000
GROUP BY d.id
ORDER BY d.id;`,
    explanation: 'Filtering e.salary >= 60000 in WHERE would discard Design\'s NULL-extended row. Placing it in ON keeps all four departments and COUNT(e.id) gives Design 0.',
    validateResult: expectRows(['department_id', 'high_earners'], [[1, 1], [2, 2], [3, 2], [4, 0]]),
  },
  {
    id: 'ai-join-having',
    category: 'Follow-ups',
    difficulty: 'Medium',
    title: 'Join, filter rows, group, and average',
    description: 'Return department (department name), employee_count, and avg_salary for departments with at least 2 employees earning at least 50,000. Sort by department ascending.',
    hint: 'JOIN departments to employees, filter salary >= 50000 in WHERE, GROUP BY d.id, d.name, and filter COUNT(e.id) >= 2 in HAVING.',
    expectedQuery: `SELECT d.name AS department,
       COUNT(e.id) AS employee_count,
       AVG(e.salary) AS avg_salary
FROM departments AS d
INNER JOIN employees AS e ON e.department_id = d.id
WHERE e.salary >= 50000
GROUP BY d.id, d.name
HAVING COUNT(e.id) >= 2
ORDER BY department ASC;`,
    explanation: 'WHERE removes Theo (49,000) and unassigned Jules before grouping. Support still has Maya (60,000) and Leo (52,000), averaging 56,000.',
    validateResult: expectRows(
      ['department', 'employee_count', 'avg_salary'],
      [['Engineering', 2, 90000], ['Operations', 2, 75000], ['Support', 2, 56000]],
    ),
  },
];

export default { challenges, setupSQL, schema };
