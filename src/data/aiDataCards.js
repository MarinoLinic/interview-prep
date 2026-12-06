function card(category, question, answer, example, readMore) {
  return { category, question, answer, example, readMore };
}

function mockCard(question, answer, example, followUp) {
  return { category: 'Mock round', question, answer, example, followUp };
}

export const interviewCards = [
  card('Python', 'Add two lists element by element. What should [2, 4, 6] and [1, 3, 5] produce?',
    'Pair the values at each position, add the pair, and append one sum to the result. For equal-length inputs, zip gives the pairs in order. The result is [3, 7, 11].',
    `left = [2, 4, 6]
right = [1, 3, 5]
result = []
for a, b in zip(left, right):
    result.append(a + b)
print(result)  # [3, 7, 11]`,
    'Start by saying what happens to the first pair. Then dictate the loop and the append. Using left + right would concatenate the lists.'),
  card('Python', 'How would your element-wise sum work for 1,000 pairs? Where does append belong?',
    'Use a loop that visits each position once. Read the corresponding elements and append their sum inside the loop. Return or print the completed list afterward.',
    `left = [2, 4, 6]
right = [1, 3, 5]
result = []
for index in range(len(left)):
    result.append(left[index] + right[index])
print(result)  # [3, 7, 11]`,
    'For n pairs this takes O(n) time and O(n) output space. append changes the list in place and returns None.'),
  card('Python', 'Write the pairwise sum with a while loop. What makes it stop?',
    'Start the index at zero. Continue while it is less than the list length, append the next sum, and increment the index. The test fails when the index reaches the length.',
    `left = [2, 4, 6]
right = [1, 3, 5]
result = []
index = 0
while index < len(left):
    result.append(left[index] + right[index])
    index += 1
print(result)  # [3, 7, 11]`),
  card('Python', 'Count the even values in [6, 3, -4, 7, 0]. Explain the condition and predict the result.',
    'Loop through the list and increment a counter when the remainder after division by 2 is zero. The values 6, -4, and 0 are even, so the count is 3.',
    `numbers = [6, 3, -4, 7, 0]
count = 0
for number in numbers:
    if number % 2 == 0:
        count += 1
print(count)  # 3`,
    'The divisibility test works for negative integers and zero. With an empty list, the counter stays at zero.'),
  card('Python', 'What is the difference between a list and a tuple?',
    'Both are ordered sequences and can contain any number of objects. A list supports changing, adding, or removing entries. A tuple has fixed entries after creation. Use a list for a growing collection and a tuple for a fixed group of values.',
    `coordinates = (3, 8)
one_coordinate = (3,)
readings = [3]
readings.append(8)`,
    'The comma makes (3,) a one-item tuple. If a tuple contains a mutable object, that object can still change.'),
  card('Python', 'What does it mean that Python is dynamically typed?',
    'Objects have types at runtime. A name can refer to an integer now and to a string later. Ordinary type annotations help tools and readers, but Python does not enforce them by itself at runtime.',
    `value = 7
value = "seven"
print(type(value))  # <class 'str'>`),
  card('Python', 'How do lists and dictionaries differ? Can a list contain mixed types?',
    'A list is indexed by position. A dictionary maps keys to values. Lists can contain objects of different types. Use a list for a sequence of records and a dictionary for the named fields in one record.',
    `values = [42, "hello", None]
employee = {"name": "Maya", "salary": 60000}
print(values[0], employee["name"])  # 42 Maya`),
  card('Python', 'What is try/except for? Give an example.',
    'Put an operation that can fail in try. Catch the specific exception you expect and handle it there. Converting a string that does not represent an integer can raise ValueError.',
    `try:
    amount = int("unknown")
except ValueError:
    print("Enter a whole number.")`),
  card('Python', 'What is the difference between a class and an object? Can one class have several instances?',
    'A class defines behavior and how instance state is initialized. Each object created from the class is an instance. Two instances can share methods while holding different state.',
    `class Employee:
    def __init__(self, name):
        self.name = name

maya = Employee("Maya")
leo = Employee("Leo")
print(maya.name, leo.name)  # Maya Leo`),
  card('SQL', 'What is the structure of a basic SELECT query?',
    'SELECT chooses columns or expressions. FROM identifies the table. WHERE optionally filters individual rows.',
    `SELECT first_name, last_name
FROM employees
WHERE salary >= 60000;`),
  card('SQL', 'How do you return unique values from a column?',
    'Use SELECT DISTINCT. It removes duplicate result rows across all selected columns. Selecting two columns returns unique combinations of those two values.',
    `SELECT DISTINCT department_id
FROM employees
WHERE department_id IS NOT NULL;`),
  card('SQL', 'How do WHERE and HAVING differ?',
    'WHERE filters individual rows before grouping. HAVING filters the groups after aggregation. First keep employees with salaries of at least 50,000, then keep departments with at least two of those employees.',
    `SELECT department_id, COUNT(*) AS employee_count
FROM employees
WHERE salary >= 50000 AND department_id IS NOT NULL
GROUP BY department_id
HAVING COUNT(*) >= 2;`),
  card('SQL', 'How do AND and OR differ? What could go wrong when you combine them?',
    'AND requires both conditions to be true. OR requires at least one, including when both are true. AND binds more tightly than OR, so write parentheses to make the groups explicit.',
    `SELECT id, first_name
FROM employees
WHERE (department_id = 1 OR department_id = 2)
  AND salary >= 60000;`),
  card('SQL', 'Name common joins and explain which rows a LEFT JOIN preserves.',
    'INNER returns matched pairs. LEFT keeps all left rows, adding NULLs for missing right fields. RIGHT keeps the right rows. FULL OUTER keeps unmatched rows from both sides. CROSS returns every pair.',
    undefined,
    'Use “left table” and “rows” in your answer. If departments is on the left, its empty departments survive. One left row can produce several rows when the right side has several matches.'),
  card('SQL', 'Can you join more than two tables in one query?',
    'Yes. Add each table with its own join and match condition. The maximum is database-specific. SQLite allows up to 64 tables in a join. Check keys and cardinality as you add joins.',
    undefined,
    'Trace a common chain such as customers → orders → order_items. Explain why one customer can appear more than once.'),
  card('SQL', 'Return all columns for employees in department 1.',
    'Use SELECT * and put the department condition in WHERE. If the condition compares a department name, use a quoted string and the table that contains the name.',
    `SELECT *
FROM employees
WHERE department_id = 1;`),
  card('SQL', 'Sort employees from highest to lowest salary. How do you reverse the sort?',
    'Use ORDER BY salary DESC for highest first and ASC for lowest first. ASC is the default. Add a second sort key such as id if the order of tied salaries matters.',
    `SELECT id, salary
FROM employees
ORDER BY salary DESC, id ASC;`),
  card('SQL', 'What does last_name LIKE \'_e%\' look for?',
    'It matches names whose second character is e. The underscore matches exactly one character and the percent sign matches zero or more characters after the e. Reed and Bell match. Chen does not.',
    `SELECT id, last_name
FROM employees
WHERE last_name LIKE '_e%';`),
  card('AI', 'What is generative AI?',
    'Generative AI uses patterns learned from data to produce content from inputs. For example, a language model can generate text or suggest code. Check facts against sources and run proposed code against examples.',
    undefined,
    'Give one real example. Describe the request, what the model produced, and how you checked it.'),
  card('AI', 'Which language models have you used, and which task suited each?',
    'Name two models you have used. Pick one real task, explain what you gave the model, and describe how you judged the result. For a coding task, mention the expected behavior and a test that could catch a mistake.'),
  card('AI', 'When would you use a different model for a coding task?',
    'Choose based on the task and evidence from your own use. A quick explanation and a multi-file change need different checks. Compare models on a task you understand and judge whether the result works, how long it takes, and how much review it needs.'),
  card('AI', 'What do Ask, Plan, and Agent modes typically do in a coding tool?',
    'Ask is for explanation or exploration. Plan works out the changes and checks before implementation. Agent can carry out work such as edits and commands within granted permissions. Exact abilities vary by product and settings.',
    undefined,
    'Use one example across the modes. Find where a bug is, plan the fix and tests, then implement the agreed change.'),
  card('Screening', 'Give a short overview of your education, experience, and motivation.',
    'Start with your degree or current role. Describe one relevant project and what you personally built. Close with the skill you want next and how mentoring and a team project would help. Aim for 45 to 60 seconds.'),
  card('Screening', 'How did you learn about AI formally or on your own?',
    'Name a concrete project, course, lecture, or experiment. Explain one concept you learned and what you built or explained yourself. Be ready to describe one decision and its result.'),
  card('Screening', 'How do you keep up with AI? What would you like to learn next?',
    'Name a source you actually follow and a claim you tested. For the next topic, name a skill and a practical example, such as evaluating a model that extracts facts from documents.'),
  card('Screening', 'If resources were unlimited, what data or AI product would you build?',
    'Pick one audience and one problem. Explain the input, what the product would generate, and how you would measure usefulness. For instance, a research wiki could turn public reports into comparable charts linked to their original evidence.'),
  card('Screening', 'What have you done with Python and SQL?',
    'Give an example for each. For Python, describe an input, processing step, and output you owned. For SQL, explain a query you used, what it returned, and how you checked the rows.'),
  card('Screening', 'Can you attend in person, and when can you take the next interview?',
    'Check the actual cohort dates, hours, location, and work commitments. Answer availability directly. Repeat the interview slot, duration, and time zone before the call ends.'),
  card('Screening', 'What would you ask the recruiter or engineers at the end?',
    'Ask a question that helps you understand the work. For a recruiter, ask how mentors give feedback during the team project. For an engineer, ask for a project example and how the team knew it worked.'),
];

export const practiceCards = [
  card('Python', 'Follow-up: the two lists might have different lengths. Reject a mismatch and cover empty inputs.',
    'Agree on the contract before coding. If unequal lengths are invalid, check the lengths first and raise ValueError. Two empty lists return an empty list.',
    `def pair_sums(left, right):
    if len(left) != len(right):
        raise ValueError("Expected equal-length lists")
    return [a + b for a, b in zip(left, right)]

assert pair_sums([2, 4], [1, 3]) == [3, 7]
assert pair_sums([], []) == []`,
    'By default zip stops at the shorter input. Python 3.10+ also provides zip(left, right, strict=True). Test the mismatch path explicitly.'),
  card('Python', 'A CSV has salary strings such as "45000", "", and "unknown". Parse valid rows without stopping the import.',
    'Try converting each value. Catch ValueError for bad text and collect the row number and reason. Return valid results and a rejection count so failures are visible.',
    `values = ["45000", "", "unknown"]
salaries = []
rejected = []
for row_number, raw in enumerate(values, start=1):
    try:
        salaries.append(int(raw))
    except ValueError:
        rejected.append(row_number)

assert salaries == [45000]
assert rejected == [2, 3]`),
  card('Python', 'How would you count records by department in one pass?',
    'Use a dictionary keyed by department. Initialize missing counts to zero. Update the count once for each record.',
    `departments = ["Support", "Engineering", "Support"]
counts = {}
for department in departments:
    counts[department] = counts.get(department, 0) + 1
assert counts == {"Support": 2, "Engineering": 1}`),
  card('SQL', 'A LEFT JOIN is dropping departments with no active employees. Where might the filter be wrong?',
    'A WHERE filter on the right-side active flag can discard the NULL-extended rows. If every department should survive, put the active filter in ON with the match condition. Count the right-side id to get zero for departments without matches.',
    `SELECT d.id, COUNT(e.id) AS active_count
FROM departments AS d
LEFT JOIN employees AS e
    ON e.department_id = d.id AND e.active = 1
GROUP BY d.id;`,
    'This example assumes employees has an active column. In the SQL lab, practice the same placement with a salary threshold.'),
  card('SQL', 'How would you handle ties when asked for the three highest salaries?',
    'Ask whether they want exactly three employees or everybody in the top three salary levels. For exactly three employees, sort by salary descending and employee id ascending, then LIMIT 3 in SQLite. For the top three distinct salaries with ties, use DENSE_RANK over salary.',
    `SELECT id, salary
FROM employees
ORDER BY salary DESC, id ASC
LIMIT 3;`),
  card('SQL', 'How do COUNT(*), COUNT(column), and IS NULL behave with missing data?',
    'COUNT(*) counts rows. COUNT(column) counts rows whose column value is present. Use IS NULL to find missing values and IS NOT NULL to find present values.',
    `SELECT COUNT(*) AS all_employees,
       COUNT(department_id) AS assigned_employees
FROM employees;`),
  card('HTML', 'Make an accessible search form with an input and submit button.',
    'Use a form and a visible label whose for attribute matches the input id. Give the input a name so its value is submitted. Use a button with type="submit".',
    `<form action="/search" method="get">
  <label for="query">Search reports</label>
  <input id="query" name="q" type="search" required>
  <button type="submit">Search</button>
</form>`),
  card('HTML', 'When would you use a link, a button, or an HTML table?',
    'A link navigates to another resource. A button performs an action on the current page or submits a form. A table organizes data with meaningful row and column relationships. Use th for headers and a caption when the table needs a title.'),
  card('HTML', 'A data dashboard shows a chart and filter controls. What should still work with a keyboard?',
    'Each control should be reachable in a sensible order with visible focus and a clear accessible name. Use native buttons and inputs. Give the chart a text summary or a table so the important data is available without pointing at individual marks.'),
  card('Cloud', 'How would you deploy a small Python app that reads a database?',
    'Use a managed app runtime and a managed database to start. Set configuration and secrets in the hosting environment. Run migrations deliberately, check a health endpoint, and collect logs. Explain how you would roll back a bad deployment and restore data from a backup.'),
  card('Cloud', 'When would you use object storage, a relational database, or a queue?',
    'Use object storage for files such as reports and exports. Use a relational database for records you need to query and join. Use a queue when work can happen asynchronously, such as processing uploaded reports. A worker can take jobs from the queue and write results to the database.'),
  card('Cloud', 'A processing job was retried after a network failure. How do you avoid duplicate output?',
    'Give the job or source record a stable key. Use a unique constraint and an insert-or-update where appropriate. Acknowledge the job after the write succeeds and test a retry after the first write. The goal is for rerunning the same job to leave the same durable result.'),
  card('Data pipelines', 'Sketch a small pipeline for turning public reports into a dashboard.',
    'Store the original documents with source identifiers and dates. Parse and validate fields, normalize units, and keep rejected rows. Load reviewed records into tables with stable keys. Build the dashboard from those tables and make each value traceable back to its source.'),
  card('Data pipelines', 'One input file suddenly has new columns and fewer rows. What do you check before publishing?',
    'Compare the schema and row count with the last successful run. Check whether names, types, units, or coverage changed. Save the original, record what failed, and keep the last verified output available until the new data is understood. Test the parser against both versions.'),
  card('Data pipelines', 'A dashboard total doubles after adding a join. How do you debug it?',
    'Check the grain of each table and count rows before and after the join. Look for duplicate keys and one-to-many matches. Aggregate to the required grain before joining when needed, and verify the total against a small sample you can calculate by hand.'),
  card('AI', 'How would you evaluate a model that extracts facts from documents?',
    'Create a small reviewed set with normal and difficult examples. Compare extracted fields and cited passages with the reviewed answers. Track misses and unsupported claims separately. Review errors by type and hold back a set of examples to test the next change.'),
  card('AI', 'What is retrieval-augmented generation, and what can still go wrong?',
    'Retrieve relevant passages at question time and give them to the model as evidence for its answer. The retrieval step can miss the right passage, the sources can disagree, and the model can misread them. Check citation accuracy and allow the system to say when the evidence is insufficient.'),
  card('AI', 'An AI coding agent proposes a change across several files. What do you check before accepting it?',
    'Review the diff for scope, inspect the assumptions and edge cases, and run tests through the normal entry point. Check that the generated change preserves behavior for existing inputs. You should be able to explain and maintain the final code yourself.'),
  card('HR follow-up', 'Describe a team project and explain exactly what you owned.',
    'Use one real example. Briefly explain the shared goal, what you personally implemented or coordinated, how teammates used your work, and what the team delivered. Prepare a demo or other concrete evidence if you can share it.'),
  card('HR follow-up', 'Tell me about a mistake or feedback that changed your approach.',
    'Describe the situation, the concrete feedback or defect, what you changed, and how you checked the result. Choose an example where you can explain the change in your own words.'),
  card('HR follow-up', 'Why apply now, and what role would you pursue afterward?',
    'Connect your current skills to one next step. For example, explain how you want to take a local Python pipeline through deployment with a team, then use that experience in a junior data engineering or development role.'),

  mockCard('2 min. Walk me through one project. Which part did you build yourself, and what did you check before sharing it?',
    'Describe who needed it, one input, what your code or decisions changed, and what the user sees. Identify a specific choice you made and one check you actually ran. If you used AI assistance, name the part it helped with and explain how you reviewed it.',
    undefined,
    'Follow-up: Show me one source or example and trace it through to the published result. What would you improve next? Choose one project you can actually open.'),
  mockCard('4 min. From [4, 3, 4, 0, -2, -2, 3], return each even number once in its original order. Write a function and predict the result.',
    'Keep an output list for order and a set of values already included. Visit each number once, add it only if it is even and unseen, and return [4, 0, -2]. An empty input returns an empty list.',
    `def unique_evens(numbers):
    seen = set()
    result = []
    for number in numbers:
        if number % 2 == 0 and number not in seen:
            seen.add(number)
            result.append(number)
    return result

assert unique_evens([4, 3, 4, 0, -2, -2, 3]) == [4, 0, -2]
assert unique_evens([]) == []
assert unique_evens([1, 3]) == []`,
    'Follow-up: Why keep both objects? The list preserves input order and a set gives expected constant-time membership checks. The loop takes expected O(n) time and O(n) space. Sorting the result would change the requested order.'),
  mockCard('5 min. In the SQL lab, return id and salary for employees in department 1 or 2 who earn at least 55,000. Sort by id. What changes if you omit the parentheses around the OR?',
    'Group the department choices before combining them with the salary threshold. The correct ids are 1, 3, and 4. Without parentheses, AND binds first, so ids 2 and 6 from department 1 also pass.',
    `SELECT id, salary
FROM employees
WHERE (department_id = 1 OR department_id = 2)
  AND salary >= 55000
ORDER BY id;`,
    'Follow-up: Rewrite the department condition with IN (1, 2). To return just the unique departments, select DISTINCT department_id and sort by department_id.'),
  mockCard('3 min. A game agent learns through rewards. Explain state, action, and reward. How would you check whether it learned a better policy?',
    'A state describes the situation, an action is a choice available to the agent, and a reward is feedback after it acts. In a tabular approach, the learned values estimate expected future return for state-action pairs. Compare the trained policy with a simple baseline on fresh runs under comparable conditions.',
    undefined,
    'Follow-up: Pick a concrete game state and action, then say what gets rewarded. Use a measure such as success rate or average return across several attempts. Explain which result you did or did not measure in your actual project.'),
  mockCard('3 min. Show one row from a public report as an HTML table. Give it a caption, column headers, and a keyboard-accessible link to the source.',
    'Use a caption to name the table, th with scope="col" for column headers, td for values, and an anchor with descriptive link text. The source link should work with keyboard focus.',
    `<table>
  <caption>Published reports</caption>
  <thead>
    <tr>
      <th scope="col">Year</th>
      <th scope="col">Source</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>2025</td>
      <td><a href="/reports/2025">Read the 2025 report</a></td>
    </tr>
  </tbody>
</table>`,
    'Follow-up: If a control updates the current table in place, use a button. If it opens another resource, use a link.'),
  mockCard('4 min. A nightly Python import loses its connection after writing half a batch. Users still need yesterday’s dashboard. What do you do?',
    'Keep serving the last verified batch and show its date. Retry a transient failure with a limit. Stage the new batch, validate it, and publish it as one unit. Use stable keys or a batch identifier so repeating the job cannot double the data.',
    undefined,
    'Follow-up: Force a failure halfway through and rerun the same input. Check that the stable output remains visible during the failure, then verify the completed import has one copy of each record. Name the signal that tells you the job failed.'),
  mockCard('4 min. An AI tool extracts conflicting values from two reports. How would you decide what to publish?',
    'Inspect the original passages. Check whether the reports use the same definition, unit, period, and population, and whether a later release revised the number. Preserve both sources. Publish a qualified value if you can explain the choice, or show the disagreement if it remains unresolved.',
    undefined,
    'Follow-up: Build a small reviewed set with a clean match, a different unit, and a genuine disagreement. Check both the extracted number and its cited passage. Use deterministic parsing for a stable table if it gives more reliable results.'),
];
