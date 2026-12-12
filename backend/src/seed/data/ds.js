import { course, department, M, Q } from '../helpers.js';

export default department('DS', [
  course('python-for-data-science', 'Python for Data Science', 'Programming', 'Beginner', 24,
    'Learn the Python you need for data work: core syntax, data structures, functions and the NumPy foundation.',
    ['python', 'numpy', 'programming', 'lists', 'functions'],
    [
      M('Python Basics and Data Types', 25, 'Variables, numbers, strings and booleans, and how Python decides types at run time.', `
        Python is dynamically typed: a variable is just a name bound to an object, and the object carries the type. Writing x = 5 makes x refer to an int; writing x = "five" later rebinds it to a str. Use type(x) to check what you have.

        The core scalar types are int (whole numbers of any size), float (64-bit decimals), bool (True/False, which behave like 1 and 0 in arithmetic), str (immutable text) and None (the absence of a value).

        - Integer division uses //, the remainder uses %, and powers use **. So 7 // 2 is 3, 7 % 2 is 1 and 2 ** 3 is 8.
        - Floats are approximate: 0.1 + 0.2 gives 0.30000000000000004, so compare floats with math.isclose rather than ==.
        - Strings support slicing: s[1:4] takes characters 1 to 3, and s[::-1] reverses the string.
        - f-strings format values inline: f"{price:.2f}" shows a number with two decimals.

        Python uses indentation, not braces, to mark blocks, so consistent four-space indentation is part of the syntax.`),
      M('Lists, Tuples, Sets and Dictionaries', 30, 'The four built-in collections and when to choose each one.', `
        Python's built-in collections cover most everyday data handling.

        - A list is ordered and mutable: nums = [3, 1, 2]; nums.append(5); nums.sort(). Indexing starts at 0 and nums[-1] is the last item.
        - A tuple is ordered but immutable: point = (2, 3). Because it cannot change, a tuple can be a dictionary key and is often used to return several values from a function.
        - A set holds unique, unordered items: set([1, 1, 2]) is {1, 2}. Membership tests (x in s) are very fast, and sets support union |, intersection & and difference -.
        - A dictionary maps keys to values: ages = {"asha": 21}. Lookups by key take constant time on average. Use ages.get("ravi", 0) to supply a default instead of raising KeyError.

        Comprehensions build collections in one readable line: [x * x for x in range(5) if x % 2 == 0] gives [0, 4, 16], and {name: len(name) for name in names} builds a dictionary.

        Choosing the right structure matters for speed: checking membership in a list scans every element, while a set or dict answers almost instantly even with millions of items.`),
      M('Control Flow and Functions', 30, 'Conditions, loops, and writing reusable functions with default and keyword arguments.', `
        Control flow decides which code runs. if, elif and else choose between branches; for loops iterate over any iterable (lists, strings, ranges, dictionary items); while loops repeat until a condition becomes false. break leaves a loop early and continue skips to the next round.

        Functions package logic for reuse:

        - def area(w, h=1): return w * h defines a function with a default argument, so area(4) returns 4.
        - Keyword arguments make calls readable: area(h=2, w=5).
        - *args collects extra positional arguments into a tuple and **kwargs collects extra keyword arguments into a dict.
        - A function without a return statement returns None.

        Lambdas are small anonymous functions, handy as sort keys: sorted(people, key=lambda p: p["age"]).

        A common trap is a mutable default argument such as def add(item, bucket=[]). The list is created once, when the function is defined, so every call shares it. Use bucket=None and create a new list inside the function instead.

        enumerate(items) gives index and value together, and zip(a, b) pairs up two sequences, which removes most manual index counting.`),
      M('Working with Files and Modules', 25, 'Reading and writing files safely, and organising code with modules and packages.', `
        Data science work starts with reading data from files. The with statement opens a file and guarantees it is closed, even if an error happens:

        with open("scores.csv") as f:
            for line in f:
                print(line.strip())

        Mode "r" reads, "w" overwrites, "a" appends and "b" switches to binary. For structured data use the standard library: the csv module parses comma-separated files and json.load turns a JSON file into dictionaries and lists.

        Modules let you split code into files. import math gives you math.sqrt, from statistics import mean imports one name, and import numpy as np creates the short alias everyone uses. A folder of modules with an __init__.py file is a package.

        - Install third-party packages with pip install pandas, ideally inside a virtual environment (python -m venv .venv) so each project keeps its own versions.
        - Guard script code with if __name__ == "__main__": so it runs only when the file is executed directly, not when imported.

        Errors are handled with try / except: catching specific exceptions such as FileNotFoundError keeps real bugs visible instead of hiding them.`),
      M('NumPy Arrays and Vectorisation', 35, 'Why NumPy arrays are fast and how broadcasting replaces loops.', `
        NumPy is the numerical foundation of the Python data stack. Its ndarray stores elements of one type in a contiguous block of memory, so operations run in optimised C code instead of the Python interpreter.

        - Create arrays with np.array([1, 2, 3]), np.zeros((2, 3)), np.arange(0, 10, 2) or np.linspace(0, 1, 5).
        - arr.shape gives the dimensions, arr.dtype the element type and arr.reshape(3, 2) changes the shape without copying data.
        - Vectorised operations act on every element at once: arr * 2 doubles each value and np.sqrt(arr) takes element-wise square roots.

        Broadcasting lets arrays of different shapes combine. A (3, 3) matrix plus a (3,) vector adds the vector to every row, because NumPy stretches dimensions of size one to match.

        Boolean indexing filters data: arr[arr > 0] keeps only positive values. Aggregations such as arr.sum(), arr.mean(axis=0) and arr.max() summarise along an axis; axis=0 works down columns and axis=1 across rows.

        Replacing Python loops with vectorised NumPy expressions is often 10 to 100 times faster, which is why pandas and scikit-learn are built on top of it.`),
    ],
    [
      Q('Python Basics and Data Types', 'What does 7 // 2 evaluate to in Python 3?', ['3.5', '3', '4', '1'], 1, '// is floor division, so 7 // 2 is 3. / would give 3.5 and % would give the remainder 1.'),
      Q('Python Basics and Data Types', 'Why should two floats be compared with math.isclose instead of ==?', ['== does not work on floats', 'Floats are stored approximately in binary', 'isclose is faster', 'Floats are immutable'], 1, 'Values like 0.1 cannot be represented exactly in binary, so 0.1 + 0.2 == 0.3 is False. isclose allows a small tolerance.'),
      Q('Lists, Tuples, Sets and Dictionaries', 'Which collection can be used as a dictionary key?', ['list', 'set', 'tuple', 'dict'], 2, 'Dictionary keys must be immutable and hashable. Tuples are immutable; lists, sets and dicts are not.'),
      Q('Lists, Tuples, Sets and Dictionaries', 'What does this expression produce?', ['[0, 1, 4, 9, 16]', '[0, 4, 16]', '[1, 9]', '[4, 16]'], 1, 'The comprehension squares only the even numbers 0, 2 and 4, giving [0, 4, 16].', '[x * x for x in range(5) if x % 2 == 0]'),
      Q('Control Flow and Functions', 'What does a Python function return if it has no return statement?', ['0', 'An empty string', 'None', 'It raises an error'], 2, 'Every Python function returns something; without an explicit return the result is None.'),
      Q('Control Flow and Functions', 'Why is def add(item, bucket=[]) a common bug?', ['Lists cannot be default arguments', 'The same list is shared by every call', 'It makes the function slower', 'bucket becomes a tuple'], 1, 'Default values are evaluated once when the function is defined, so all calls reuse and grow the same list.'),
      Q('Working with Files and Modules', 'What is the main advantage of opening files with a with statement?', ['It reads faster', 'The file is closed automatically, even on errors', 'It converts the file to a list', 'It locks the file for other users'], 1, 'The with statement uses a context manager that always closes the file when the block ends.'),
      Q('Working with Files and Modules', 'Which file mode adds to the end of an existing file without erasing it?', ['"r"', '"w"', '"a"', '"x"'], 2, '"a" opens for appending. "w" truncates the file first, "r" only reads and "x" fails if the file exists.'),
      Q('NumPy Arrays and Vectorisation', 'Why are NumPy operations usually much faster than Python loops?', ['They use more memory', 'They run compiled code over contiguous, single-type arrays', 'They skip some elements', 'They run on the GPU by default'], 1, 'ndarrays store one dtype contiguously, so vectorised operations run in optimised C rather than the interpreter.'),
      Q('NumPy Arrays and Vectorisation', 'For a 2-D array, what does arr.mean(axis=0) return?', ['The mean of every row', 'The mean of every column', 'One overall mean', 'The median of each column'], 1, 'axis=0 collapses the rows, so you get one mean per column.'),
    ]),

  course('statistics-and-probability', 'Statistics & Probability', 'Statistics', 'Beginner', 28,
    'Describe data, reason about chance and test hypotheses: the maths behind every data science decision.',
    ['statistics', 'probability', 'distributions', 'hypothesis testing', 'mean'],
    [
      M('Descriptive Statistics', 25, 'Summarise data with measures of centre and spread.', `
        Descriptive statistics summarise a dataset so you can understand it at a glance.

        Measures of central tendency describe a typical value:
        - The mean is the sum divided by the count. It uses every value but is pulled by outliers.
        - The median is the middle value of the sorted data. It is robust to outliers, which is why incomes and house prices are usually reported as medians.
        - The mode is the most frequent value and is the only one of the three that works for categorical data.

        Measures of spread describe how far values scatter:
        - The range is maximum minus minimum and depends only on two extreme points.
        - Variance is the average squared deviation from the mean; the standard deviation is its square root, so it is in the same units as the data.
        - The interquartile range (IQR) is Q3 minus Q1, the spread of the middle 50%. Points more than 1.5 × IQR beyond the quartiles are commonly flagged as outliers.

        When the mean is much larger than the median, the distribution is right-skewed: a long tail of large values drags the mean upwards. Always look at a histogram or box plot alongside the numbers.`),
      M('Probability Rules', 30, 'Sample spaces, the addition and multiplication rules, conditional probability and Bayes.', `
        Probability measures how likely an event is on a scale from 0 (impossible) to 1 (certain). For equally likely outcomes, P(A) is the number of favourable outcomes divided by the size of the sample space.

        - Complement rule: P(not A) = 1 − P(A).
        - Addition rule: P(A or B) = P(A) + P(B) − P(A and B). If A and B cannot happen together (mutually exclusive), the last term is zero.
        - Multiplication rule: P(A and B) = P(A) × P(B | A). If A and B are independent, P(B | A) = P(B), so the probabilities simply multiply.

        Conditional probability P(A | B) = P(A and B) / P(B) is the probability of A once we know B has happened.

        Bayes' theorem reverses a condition: P(A | B) = P(B | A) × P(A) / P(B). It explains why a test that is 99% accurate for a rare disease still produces many false positives: when the prior P(disease) is tiny, most positive results come from the large healthy group.

        Two events can be mutually exclusive or independent, but not both (unless one has probability zero), because knowing one happened tells you the other did not.`),
      M('Probability Distributions', 30, 'Binomial, Poisson and normal distributions and where each one appears.', `
        A probability distribution describes all the values a random variable can take and how likely each one is.

        Discrete distributions count things:
        - Binomial: the number of successes in n independent trials with success probability p. Mean = np, variance = np(1 − p). Example: heads in 10 coin tosses.
        - Poisson: the number of events in a fixed interval when events occur independently at an average rate λ. Mean and variance both equal λ. Example: calls arriving at a help desk per hour.

        Continuous distributions measure things:
        - Normal (Gaussian): the symmetric bell curve described by its mean μ and standard deviation σ. About 68% of values lie within 1σ of the mean, 95% within 2σ and 99.7% within 3σ (the empirical rule).
        - Uniform: every value in an interval is equally likely.
        - Exponential: the waiting time between Poisson events.

        A z-score, z = (x − μ) / σ, says how many standard deviations a value is from the mean and lets you compare values measured on different scales. For a continuous variable the probability of any single exact value is zero; probabilities come from areas under the density curve.`),
      M('Sampling and the Central Limit Theorem', 30, 'Why sample means behave predictably and how confidence intervals work.', `
        We rarely measure a whole population, so we draw a sample and use statistics such as the sample mean to estimate population parameters. Random sampling is essential; a biased sample, such as surveying only app users about phone habits, gives confidently wrong answers.

        The Central Limit Theorem (CLT) states that the distribution of the sample mean approaches a normal distribution as the sample size grows, whatever the shape of the population, provided the observations are independent and the variance is finite. In practice n ≥ 30 is a common rule of thumb.

        - The spread of the sample mean is the standard error: SE = σ / √n. Quadrupling the sample size halves the standard error.
        - A 95% confidence interval for the mean is roughly x̄ ± 1.96 × SE.

        A 95% confidence interval does not mean there is a 95% chance the true mean is inside this particular interval. It means the procedure captures the true mean in 95% of repeated samples.

        When σ is unknown and the sample is small, use the t-distribution, which has heavier tails than the normal and approaches it as the degrees of freedom increase.`),
      M('Hypothesis Testing', 30, 'Null and alternative hypotheses, p-values, errors and common tests.', `
        Hypothesis testing decides whether data provide enough evidence against a default claim.

        - The null hypothesis H0 states no effect or no difference (for example, the new design does not change conversion rate).
        - The alternative hypothesis H1 states the effect you are looking for.
        - The significance level α, often 0.05, is the risk of wrongly rejecting H0 that you are willing to accept.

        The p-value is the probability of seeing data at least as extreme as yours if H0 were true. If p < α, reject H0. A small p-value is evidence against H0; it is not the probability that H0 is true, and it does not measure how large or important the effect is.

        Two kinds of mistakes are possible:
        - Type I error: rejecting a true H0 (a false positive), with probability α.
        - Type II error: failing to reject a false H0 (a false negative). Power = 1 − P(Type II) grows with sample size and effect size.

        Common tests: the t-test compares means, the chi-square test checks association between categorical variables, and ANOVA compares means across three or more groups. Running many tests inflates false positives, so corrections such as Bonferroni are used.`),
    ],
    [
      Q('Descriptive Statistics', 'Which measure of centre is least affected by extreme outliers?', ['Mean', 'Median', 'Range', 'Variance'], 1, 'The median depends only on the middle position, so a few extreme values barely move it.'),
      Q('Descriptive Statistics', 'If a dataset’s mean is far larger than its median, the distribution is most likely…', ['Symmetric', 'Left-skewed', 'Right-skewed', 'Uniform'], 2, 'A long tail of large values pulls the mean above the median, which is right (positive) skew.'),
      Q('Probability Rules', 'For independent events A and B with P(A)=0.5 and P(B)=0.4, what is P(A and B)?', ['0.9', '0.2', '0.1', '0.45'], 1, 'For independent events the probabilities multiply: 0.5 × 0.4 = 0.2.'),
      Q('Probability Rules', 'What does Bayes’ theorem let you compute?', ['P(A or B) from P(A) and P(B)', 'P(A | B) from P(B | A)', 'The mean of a distribution', 'The sample size needed'], 1, 'Bayes reverses a conditional probability using the prior P(A) and the evidence P(B).'),
      Q('Probability Distributions', 'Which distribution models the number of emails received per hour at a constant average rate?', ['Normal', 'Binomial', 'Poisson', 'Uniform'], 2, 'Counts of independent events in a fixed interval at rate λ follow a Poisson distribution.'),
      Q('Probability Distributions', 'In a normal distribution, roughly what share of values lies within two standard deviations of the mean?', ['68%', '90%', '95%', '99.7%'], 2, 'The empirical rule: about 68% within 1σ, 95% within 2σ and 99.7% within 3σ.'),
      Q('Sampling and the Central Limit Theorem', 'What does the Central Limit Theorem say about sample means?', ['They equal the population mean', 'Their distribution becomes approximately normal as n grows', 'They are always skewed', 'They do not depend on sample size'], 1, 'Whatever the population shape, the distribution of the sample mean tends to normal for large n.'),
      Q('Sampling and the Central Limit Theorem', 'If the sample size is multiplied by 4, the standard error of the mean…', ['doubles', 'halves', 'is divided by 4', 'stays the same'], 1, 'SE = σ / √n, and √4 = 2, so the standard error halves.'),
      Q('Hypothesis Testing', 'A Type I error is…', ['Failing to reject a false null hypothesis', 'Rejecting a true null hypothesis', 'Using the wrong test', 'Having too small a sample'], 1, 'A Type I error is a false positive: rejecting H0 when it is actually true. Its probability is α.'),
      Q('Hypothesis Testing', 'A p-value of 0.03 with α = 0.05 means…', ['H0 is true with probability 0.03', 'We reject H0', 'The effect is large', 'We accept H1 with certainty'], 1, 'Since p < α, the data are unlikely under H0, so H0 is rejected. It says nothing about effect size or certainty.'),
    ]),

  course('data-wrangling-with-pandas', 'Data Wrangling with Pandas', 'Data Engineering', 'Beginner', 22,
    'Load, clean, reshape and combine tabular data with pandas, the workhorse of everyday data analysis.',
    ['pandas', 'dataframe', 'cleaning', 'groupby', 'merge'],
    [
      M('Series and DataFrames', 25, 'The two pandas data structures and how to load data into them.', `
        pandas provides two core structures. A Series is a one-dimensional labelled array; a DataFrame is a two-dimensional table whose columns are Series sharing one index.

        - Load data with pd.read_csv("sales.csv"), pd.read_excel, pd.read_json or pd.read_sql.
        - Inspect it with df.head(), df.info() (column types and non-null counts), df.describe() (summary statistics) and df.shape.
        - Select one column with df["price"] (a Series) or several with df[["price", "qty"]] (a DataFrame).

        Every row has an index label. By default it is 0, 1, 2…, but df.set_index("order_id") makes a meaningful column the index, which speeds up lookups and makes joins clearer.

        Column types matter: a numeric column read as object (text) usually contains a stray symbol such as "₹" or "N/A". Fix it with pd.to_numeric(df["price"], errors="coerce"), which turns unparseable values into NaN so you can handle them explicitly. Dates should be converted with pd.to_datetime so you can filter by month or compute durations.

        Operations on columns are vectorised, just like NumPy: df["total"] = df["price"] * df["qty"] creates a new column without any loop.`),
      M('Selecting and Filtering Data', 25, 'loc, iloc and boolean masks for picking exactly the rows and columns you need.', `
        pandas has two explicit indexers, and mixing them up is a classic source of bugs.

        - .loc selects by label: df.loc[10, "price"] or df.loc[df["city"] == "Chennai", ["name", "price"]]. Label slices include the end point.
        - .iloc selects by integer position: df.iloc[0] is the first row and df.iloc[:5, 1:3] takes the first five rows of columns 1 and 2. Position slices exclude the end point, like Python lists.

        Boolean masks filter rows. Combine conditions with & (and), | (or) and ~ (not), and wrap each condition in parentheses because of operator precedence: df[(df["qty"] > 5) & (df["city"] == "Madurai")].

        Helpful shortcuts:
        - df.query("qty > 5 and city == 'Madurai'") expresses the same filter as a string.
        - df["city"].isin(["Chennai", "Coimbatore"]) tests membership in a list.
        - df.nlargest(10, "price") returns the ten most expensive rows.

        Assigning to a filtered copy can trigger SettingWithCopyWarning. Write df.loc[mask, "discount"] = 0.1 to modify the original DataFrame in one step instead of chaining two indexing operations.`),
      M('Cleaning Missing and Messy Data', 30, 'Find and treat missing values, duplicates and inconsistent text.', `
        Real datasets are messy, and cleaning usually takes most of an analysis.

        Missing values appear as NaN (or NaT for dates). Count them with df.isna().sum(). Then choose a strategy:
        - Drop rows or columns with df.dropna() when the missing part is small and random.
        - Fill with df.fillna(value): a constant, the column median for skewed numbers, or the mode for categories.
        - Carry values forward with ffill() for time series where the last known value still applies.

        Duplicates are found with df.duplicated() and removed with df.drop_duplicates(subset=["email"]) when only some columns define a duplicate.

        Text needs standardising: df["city"].str.strip().str.title() removes stray spaces and fixes capitalisation, so "chennai " and "Chennai" count as one city. .str.replace and .str.contains handle patterns.

        Types should match meaning: convert categories with astype("category") to save memory and dates with pd.to_datetime.

        Always record what you changed. Filling missing salaries with the mean, for example, shrinks the variance and can hide a real pattern, such as missing values clustering in one department.`),
      M('Grouping and Aggregation', 30, 'Split-apply-combine with groupby, pivot tables and value counts.', `
        Most business questions are group questions: sales per region, average marks per course, orders per month. pandas answers them with the split-apply-combine pattern of groupby.

        - df.groupby("region")["sales"].sum() splits rows by region, sums sales in each group and combines the results into a Series.
        - .agg runs several functions at once: df.groupby("course").agg(avg=("marks", "mean"), n=("marks", "count")).
        - Grouping by several columns creates a MultiIndex; .reset_index() turns it back into normal columns.
        - transform returns a result the same length as the original, which is perfect for adding a group-level value to every row, such as each student's mark minus their class average.

        pivot_table reshapes while aggregating: df.pivot_table(index="month", columns="region", values="sales", aggfunc="sum") gives a month-by-region grid, and fill_value=0 replaces empty cells.

        value_counts() is the quickest frequency table for a single column, and normalize=True returns proportions instead of counts.

        Time-based grouping uses resample on a datetime index: df.resample("ME")["sales"].sum() produces monthly totals.`),
      M('Merging and Reshaping Data', 30, 'Joining tables with merge, stacking with concat, and wide versus long formats.', `
        Data usually arrives in several tables that must be combined.

        pd.merge works like a SQL join:
        - how="inner" keeps only keys present in both tables.
        - how="left" keeps every row of the left table and fills missing matches with NaN.
        - how="outer" keeps all keys from both sides.
        - Use on="student_id", or left_on and right_on when the key columns have different names.

        Check joins carefully. If a key repeats in both tables, the result multiplies rows (a many-to-many join). The validate="one_to_many" argument makes pandas raise an error if the relationship is not what you expect, and indicator=True adds a column showing where each row came from.

        pd.concat stacks DataFrames vertically (axis=0) or side by side (axis=1). It is the right tool for combining monthly files with the same columns.

        Reshaping changes the layout without changing the data:
        - melt converts wide data (one column per month) into long data (a month column and a value column), which plotting and grouping prefer.
        - pivot does the reverse, spreading a long column back out into several columns.`),
    ],
    [
      Q('Series and DataFrames', 'What does df.info() show?', ['Summary statistics such as mean and std', 'Column names, types and non-null counts', 'The first five rows', 'A correlation matrix'], 1, 'info() lists each column with its dtype and how many non-missing values it has.'),
      Q('Series and DataFrames', 'A price column is read as object type. What is the most likely cause?', ['The file is too large', 'Some values contain text such as "N/A" or a currency symbol', 'pandas cannot store numbers', 'The index is missing'], 1, 'One non-numeric entry makes pandas store the whole column as text; pd.to_numeric with errors="coerce" fixes it.'),
      Q('Selecting and Filtering Data', 'What is the difference between .loc and .iloc?', ['.loc is faster', '.loc uses labels, .iloc uses integer positions', '.iloc only works on columns', 'There is no difference'], 1, '.loc selects by index and column labels; .iloc selects by zero-based integer position.'),
      Q('Selecting and Filtering Data', 'Which filter correctly keeps rows where qty > 5 and city is Madurai?', ['df[df.qty > 5 and df.city == "Madurai"]', 'df[(df.qty > 5) & (df.city == "Madurai")]', 'df[df.qty > 5 & df.city == "Madurai"]', 'df.filter(qty > 5, city="Madurai")'], 1, 'Element-wise conditions are combined with & and each comparison must be wrapped in parentheses.'),
      Q('Cleaning Missing and Messy Data', 'Which call counts missing values in every column?', ['df.count()', 'df.isna().sum()', 'df.dropna()', 'df.nunique()'], 1, 'isna() marks missing cells as True, and sum() adds the Trues per column.'),
      Q('Cleaning Missing and Messy Data', 'Why might filling every missing salary with the mean be a poor choice?', ['It raises an error', 'It shrinks the variance and can hide patterns in what is missing', 'It deletes rows', 'It changes the column type'], 1, 'Imputing a constant reduces spread and erases information about why values were missing.'),
      Q('Grouping and Aggregation', 'What does df.groupby("region")["sales"].sum() return?', ['The total of all sales', 'Total sales for each region', 'The number of regions', 'Sales sorted by region'], 1, 'groupby splits by region, sums sales within each group and returns one total per region.'),
      Q('Grouping and Aggregation', 'Which method returns a group result aligned to every original row?', ['agg', 'transform', 'pivot', 'value_counts'], 1, 'transform broadcasts the group-level result back to the original shape, e.g. each row’s group mean.'),
      Q('Merging and Reshaping Data', 'Which merge keeps every row of the left table even when there is no match?', ['inner', 'left', 'right', 'cross'], 1, 'A left join keeps all left rows and fills unmatched right-side columns with NaN.'),
      Q('Merging and Reshaping Data', 'Which function turns wide data (one column per month) into long data?', ['pivot', 'melt', 'concat', 'stack_columns'], 1, 'melt gathers several columns into key and value columns, producing long format.'),
    ]),

  course('data-visualization', 'Data Visualization', 'Visual Analytics', 'Beginner', 18,
    'Choose the right chart, build it with Matplotlib and Seaborn, and design visuals that tell an honest story.',
    ['matplotlib', 'seaborn', 'charts', 'dashboards', 'storytelling'],
    [
      M('Choosing the Right Chart', 25, 'Match the chart type to the question you are answering.', `
        A chart should answer one question clearly. Start from the question, then pick the form.

        - Comparison between categories: a bar chart. Sort the bars by value and start the axis at zero, because bar length encodes the quantity.
        - Change over time: a line chart. Time runs left to right on the x-axis.
        - Distribution of one numeric variable: a histogram or box plot. A histogram shows shape and modes; a box plot compares spread across groups compactly.
        - Relationship between two numeric variables: a scatter plot, optionally with a trend line.
        - Part of a whole: a stacked bar, or a pie chart only when there are two or three slices, since people judge angles poorly.
        - Many values across two categories: a heatmap.

        Position along a common scale is the most accurate visual encoding, followed by length, then angle and area, then colour intensity. That ranking explains why bar and dot charts usually beat pie charts and bubble charts for precise comparison.

        Avoid 3-D effects and dual y-axes unless you have a strong reason: both make it easy to misread the data. When in doubt, choose the simplest chart that answers the question.`),
      M('Matplotlib Fundamentals', 30, 'Figures, axes and the object-oriented way to build plots.', `
        Matplotlib is the base plotting library in Python. Its object-oriented interface gives you full control:

        fig, ax = plt.subplots(figsize=(8, 4))
        ax.plot(months, sales, marker="o")
        ax.set_title("Monthly sales")
        ax.set_xlabel("Month")
        ax.set_ylabel("Sales (₹ lakh)")
        fig.savefig("sales.png", dpi=150, bbox_inches="tight")

        - A Figure is the whole canvas; an Axes is one plot area with its own x and y axis. plt.subplots(2, 2) returns a grid of four Axes.
        - Common plot methods: ax.plot (lines), ax.bar and ax.barh (bars), ax.scatter, ax.hist and ax.boxplot.
        - ax.legend() shows labels passed with label="…", and ax.grid(alpha=0.3) adds light grid lines.
        - sharex=True keeps several subplots on the same x scale so readers can compare them.

        Prefer the object-oriented style (ax.set_title) over the pyplot state machine (plt.title) in scripts and notebooks with several charts, because it is always clear which plot you are changing.

        bbox_inches="tight" trims extra white space when saving, and a dpi of 150 to 300 keeps text sharp in reports.`),
      M('Statistical Plots with Seaborn', 25, 'High-level statistical charts built directly from DataFrames.', `
        Seaborn sits on top of Matplotlib and works directly with pandas DataFrames, mapping columns to visual properties.

        - sns.histplot(data=df, x="marks", hue="department") draws overlapping histograms coloured by department.
        - sns.boxplot(data=df, x="course", y="marks") compares distributions across courses, and sns.violinplot also shows their shape.
        - sns.scatterplot(data=df, x="hours", y="marks", hue="level") shows a relationship with a third variable as colour; sns.regplot adds a fitted regression line with a confidence band.
        - sns.heatmap(df.corr(numeric_only=True), annot=True, cmap="vlag", center=0) shows a correlation matrix; a diverging palette centred on zero separates positive from negative correlations.
        - sns.pairplot(df) draws scatter plots for every pair of numeric columns, which is a fast first look at a new dataset.
        - sns.countplot(data=df, x="city") counts rows per category.

        Figure-level functions such as sns.relplot and sns.catplot create small multiples with col= and row=, splitting one chart into a panel per group.

        Every Seaborn function returns Matplotlib objects, so titles, labels and saving still use the Matplotlib methods you already know.`),
      M('Design Principles for Clear Charts', 25, 'Remove clutter, use colour with intent and label directly.', `
        Good design makes the important pattern obvious in a few seconds.

        - Maximise the data-ink ratio: remove heavy borders, background fills and unnecessary grid lines so the data stands out.
        - Use colour with purpose. Show one highlight colour for the series you are talking about and grey for context, rather than a rainbow of equally loud colours.
        - Use sequential palettes (light to dark) for ordered values, diverging palettes for values above and below a midpoint, and qualitative palettes for unrelated categories.
        - Label directly. A label next to the end of each line is easier to read than a legend the reader must match by colour.
        - Write titles that state the finding, such as "Attendance fell 12% after exams", instead of "Attendance by month".
        - Keep axis labels and units explicit, and format large numbers (12k, ₹4.5 L).

        Accessibility matters: about one in twelve men has some form of colour-vision deficiency, so never rely on red versus green alone. Pair colour with position, shape or labels, and check contrast.

        Finally, be honest: truncated bar axes, cherry-picked date ranges and inconsistent scales between panels all mislead, even when every number is correct.`),
      M('Dashboards and Data Storytelling', 25, 'Organise several charts into a narrative that drives a decision.', `
        A dashboard monitors; a data story persuades. Both need structure.

        For dashboards:
        - Put the most important metrics (KPIs) at the top left, where readers look first.
        - Group related charts and keep consistent colours for the same category across every chart.
        - Show context with each number: the target, the previous period or a trend sparkline. "Revenue ₹42 L" means little without "up 8% on last month".
        - Add filters for date, region or course instead of building separate dashboards for each slice.
        - Tools such as Power BI, Tableau, Looker Studio and Python's Plotly Dash or Streamlit all follow these principles.

        For stories, use a simple arc: context (what is happening), conflict (what changed or what is wrong) and resolution (what we should do). Each chart should support one point in that arc, and annotations should point to the exact moment that matters, such as a launch date on a time series.

        Know your audience. Executives want the conclusion and its impact first; analysts want the method and the caveats. Test your dashboard by asking a colleague what decision they would take from it in thirty seconds.`),
    ],
    [
      Q('Choosing the Right Chart', 'Which chart is best for showing how monthly sales changed over two years?', ['Pie chart', 'Line chart', 'Scatter plot', 'Treemap'], 1, 'Line charts show change over a continuous time axis clearly.'),
      Q('Choosing the Right Chart', 'Why should a bar chart’s value axis start at zero?', ['It is required by Matplotlib', 'Bar length encodes the value, so a cut axis exaggerates differences', 'It makes the chart smaller', 'It hides outliers'], 1, 'Readers compare bar lengths; starting above zero distorts those lengths.'),
      Q('Matplotlib Fundamentals', 'In Matplotlib, what is an Axes?', ['The x-axis line', 'A single plot area with its own coordinate system', 'The whole saved image', 'A colour palette'], 1, 'A Figure can contain several Axes; each Axes is one plot with its own x and y axis.'),
      Q('Matplotlib Fundamentals', 'What does bbox_inches="tight" do in fig.savefig?', ['Increases resolution', 'Trims extra white space around the figure', 'Compresses the file', 'Adds a border'], 1, 'It crops the saved image to the content, removing surplus margins.'),
      Q('Statistical Plots with Seaborn', 'Which Seaborn function gives a quick scatter plot for every pair of numeric columns?', ['sns.heatmap', 'sns.pairplot', 'sns.countplot', 'sns.lineplot'], 1, 'pairplot draws a grid of pairwise scatter plots with distributions on the diagonal.'),
      Q('Statistical Plots with Seaborn', 'Which palette type suits a correlation heatmap ranging from −1 to +1?', ['Sequential', 'Qualitative', 'Diverging centred at 0', 'Random'], 2, 'Diverging palettes separate negative and positive values around a meaningful midpoint.'),
      Q('Design Principles for Clear Charts', 'What does maximising the data-ink ratio mean?', ['Using thicker lines', 'Removing ink that does not show data', 'Printing in colour', 'Adding more charts'], 1, 'Strip decoration such as heavy borders and backgrounds so the data itself stands out.'),
      Q('Design Principles for Clear Charts', 'Why should charts not rely only on red versus green?', ['Printers cannot print them', 'Many viewers have red-green colour-vision deficiency', 'They are too bright', 'They are reserved for errors'], 1, 'Roughly one in twelve men cannot easily tell red from green, so add labels, shapes or position.'),
      Q('Dashboards and Data Storytelling', 'Where should the most important KPIs go on a dashboard?', ['Bottom right', 'Top left', 'In a hidden tab', 'In the footer'], 1, 'Readers in left-to-right languages scan from the top left first.'),
      Q('Dashboards and Data Storytelling', 'Which addition makes a single KPI number more meaningful?', ['A 3-D effect', 'A comparison such as the target or the previous period', 'A larger font only', 'A background image'], 1, 'Context such as change versus last month tells the reader whether the number is good or bad.'),
    ]),

  course('machine-learning', 'Machine Learning', 'Machine Learning', 'Intermediate', 36,
    'Build, evaluate and tune supervised and unsupervised models with a solid grasp of the underlying ideas.',
    ['machine learning', 'regression', 'classification', 'scikit-learn', 'clustering'],
    [
      M('Supervised vs Unsupervised Learning', 25, 'The main families of machine learning and the standard workflow.', `
        Machine learning builds models that learn patterns from data instead of following hand-written rules.

        - Supervised learning trains on labelled examples (inputs with known outputs). Regression predicts a number, such as a house price; classification predicts a category, such as spam or not spam.
        - Unsupervised learning finds structure in unlabelled data, for example clustering customers into segments or reducing many features to a few with PCA.
        - Reinforcement learning trains an agent to take actions that maximise a reward over time, as in game playing or robotics.

        A standard supervised workflow:
        1. Define the problem and the metric that measures success.
        2. Collect and clean data, then split it into training and test sets (for example 80/20) before any fitting.
        3. Engineer and scale features using statistics from the training set only.
        4. Train several models and compare them with cross-validation.
        5. Evaluate the chosen model once on the untouched test set.

        Data leakage, when information from the test set or the future sneaks into training, produces models that look excellent in evaluation and fail in production. Splitting first and fitting preprocessing inside a pipeline prevents it.`),
      M('Linear and Logistic Regression', 30, 'Two foundational models, how they are fitted and how to read them.', `
        Linear regression models a numeric target as a weighted sum of features: ŷ = b0 + b1x1 + … + bnxn. Ordinary least squares chooses the coefficients that minimise the sum of squared residuals (actual minus predicted). Each coefficient is the expected change in the target for a one-unit change in that feature, holding the others fixed.

        - Evaluate regression with MAE (average absolute error), RMSE (penalises large errors more) and R², the share of variance explained.
        - Strongly correlated features (multicollinearity) make individual coefficients unstable even when predictions are fine.

        Logistic regression is a classification model despite its name. It passes the linear score through the sigmoid function σ(z) = 1 / (1 + e^−z), which maps any number to a probability between 0 and 1. A threshold, usually 0.5, turns the probability into a class. It is trained by minimising log loss (cross-entropy) with gradient-based optimisation.

        Regularisation adds a penalty on coefficient size to reduce overfitting. L2 (ridge) shrinks all coefficients smoothly; L1 (lasso) can push some to exactly zero, performing feature selection. Scale features before regularising, or the penalty treats them unfairly.`),
      M('Decision Trees and Ensembles', 30, 'Trees, random forests and gradient boosting.', `
        A decision tree splits the data with yes/no questions such as "income > 50k?", choosing at each node the split that most reduces impurity (Gini impurity or entropy for classification, variance for regression). Trees are easy to explain and need no feature scaling, but a deep tree memorises noise and overfits. Limit max_depth or min_samples_leaf to control it.

        Ensembles combine many trees to get better accuracy:
        - Bagging trains each model on a bootstrap sample (drawn with replacement) and averages the results, which reduces variance.
        - A random forest is bagging plus a twist: each split considers only a random subset of features, so the trees are less correlated and averaging helps more. Out-of-bag samples give a free validation estimate.
        - Boosting trains models in sequence, each one focusing on the errors of the previous ones, which reduces bias. Gradient boosting libraries such as XGBoost, LightGBM and CatBoost are often the strongest choice for tabular data.

        Boosting is more sensitive to hyperparameters: a lower learning rate with more trees usually generalises better, and early stopping on a validation set prevents overfitting.

        Tree ensembles also report feature importance, though permutation importance is a more reliable way to rank features.`),
      M('Model Evaluation and Validation', 30, 'Metrics, confusion matrices, cross-validation and the bias–variance trade-off.', `
        Choosing the right metric is as important as choosing the model.

        For classification, start from the confusion matrix of true positives (TP), false positives (FP), true negatives (TN) and false negatives (FN).
        - Accuracy = (TP + TN) / total. It is misleading on imbalanced data: predicting "not fraud" for every transaction can be 99% accurate and completely useless.
        - Precision = TP / (TP + FP): of the items flagged, how many were right.
        - Recall = TP / (TP + FN): of the real positives, how many were found.
        - F1 is the harmonic mean of precision and recall.
        - ROC-AUC measures how well the model ranks positives above negatives across all thresholds.

        k-fold cross-validation splits the training data into k parts, trains on k − 1 and validates on the remaining one, rotating k times. Averaging the scores gives a more reliable estimate than a single split. Use stratified folds for classification and time-ordered splits for time series.

        The bias–variance trade-off: underfitting (high bias) shows poor scores on both training and validation data; overfitting (high variance) shows a large gap between a high training score and a lower validation score.`),
      M('Clustering and Dimensionality Reduction', 30, 'k-means, hierarchical clustering and PCA.', `
        Unsupervised learning looks for structure without labels.

        k-means clustering assigns each point to the nearest of k centroids, recomputes each centroid as the mean of its points, and repeats until assignments stop changing. It is fast but needs k in advance, assumes roughly spherical clusters of similar size and is sensitive to feature scale, so standardise first. Choose k with the elbow method (where inertia stops dropping sharply) or the silhouette score.

        Hierarchical clustering builds a tree of merges (a dendrogram). Cutting the tree at different heights gives different numbers of clusters, so k does not need to be fixed up front. DBSCAN groups dense regions, finds clusters of any shape and labels sparse points as noise.

        Principal Component Analysis (PCA) reduces dimensionality by projecting data onto new axes, the principal components, which are ordered by how much variance they capture. The first component points in the direction of greatest variance, and each later one is orthogonal to the previous ones. The explained variance ratio tells you how many components to keep, for example enough to retain 95% of the variance.

        PCA speeds up training, removes correlated features and allows 2-D plots of high-dimensional data, at the cost of components that are harder to interpret.`),
    ],
    [
      Q('Supervised vs Unsupervised Learning', 'Predicting whether an email is spam is an example of…', ['Regression', 'Classification', 'Clustering', 'Dimensionality reduction'], 1, 'The output is a category (spam or not), so it is supervised classification.'),
      Q('Supervised vs Unsupervised Learning', 'Fitting a scaler on the full dataset before the train/test split causes…', ['Faster training', 'Data leakage', 'Underfitting', 'Better generalisation'], 1, 'Test-set statistics leak into training, making evaluation optimistic.'),
      Q('Linear and Logistic Regression', 'What does the sigmoid function do in logistic regression?', ['Removes outliers', 'Maps any score to a probability between 0 and 1', 'Selects features', 'Computes the residuals'], 1, 'σ(z) = 1 / (1 + e^−z) squashes the linear score into the 0–1 range.'),
      Q('Linear and Logistic Regression', 'Which regularisation can shrink some coefficients exactly to zero?', ['L2 (ridge)', 'L1 (lasso)', 'Dropout', 'Bagging'], 1, 'The L1 penalty has corners at zero, so it performs feature selection.'),
      Q('Decision Trees and Ensembles', 'What makes a random forest different from plain bagging of trees?', ['It uses one deep tree', 'Each split considers a random subset of features', 'It trains trees in sequence', 'It needs scaled features'], 1, 'Random feature subsets decorrelate the trees, so averaging reduces variance more.'),
      Q('Decision Trees and Ensembles', 'Boosting mainly reduces…', ['Variance by averaging', 'Bias by correcting earlier errors in sequence', 'The number of features', 'Training time'], 1, 'Each boosting stage fits the residual errors of the previous stages, lowering bias.'),
      Q('Model Evaluation and Validation', 'On a dataset with 1% fraud, why is accuracy a poor metric?', ['It cannot be computed', 'Predicting "no fraud" always gives 99% accuracy', 'It ignores true negatives', 'It is too slow'], 1, 'With heavy imbalance, a useless majority-class model still scores high accuracy.'),
      Q('Model Evaluation and Validation', 'Recall is defined as…', ['TP / (TP + FP)', 'TP / (TP + FN)', '(TP + TN) / total', 'TN / (TN + FP)'], 1, 'Recall is the share of actual positives the model found.'),
      Q('Clustering and Dimensionality Reduction', 'Why should features be standardised before k-means?', ['k-means needs integers', 'Distances are dominated by features with large scales', 'It removes outliers', 'It chooses k automatically'], 1, 'k-means uses Euclidean distance, so a feature measured in thousands swamps one measured in units.'),
      Q('Clustering and Dimensionality Reduction', 'The first principal component is the direction of…', ['Smallest variance', 'Greatest variance', 'Highest mean', 'Most outliers'], 1, 'PCA orders components by the variance they capture; the first captures the most.'),
    ]),

  course('deep-learning', 'Deep Learning', 'Artificial Intelligence', 'Advanced', 40,
    'Understand neural networks from neurons to CNNs, RNNs and transformers, and train them reliably.',
    ['deep learning', 'neural networks', 'cnn', 'pytorch', 'transformers'],
    [
      M('Neural Network Foundations', 30, 'Neurons, layers, activation functions and why depth matters.', `
        An artificial neuron computes a weighted sum of its inputs plus a bias, z = w·x + b, and passes it through a non-linear activation function. Stacking neurons into layers gives a neural network: an input layer, one or more hidden layers and an output layer.

        Activation functions provide the non-linearity. Without them, any number of layers would collapse into a single linear model.
        - ReLU, max(0, z), is the default for hidden layers because it is cheap and keeps gradients alive for positive inputs.
        - Sigmoid outputs 0 to 1 and suits binary outputs; tanh outputs −1 to 1.
        - Softmax turns a vector of scores into probabilities that sum to 1 for multi-class outputs.

        The universal approximation theorem says a network with one wide enough hidden layer can approximate any continuous function. In practice, deeper networks learn hierarchical features far more efficiently: in images, early layers detect edges, middle layers detect textures and parts, and later layers detect whole objects.

        The number of parameters grows quickly. A dense layer from 784 inputs to 128 units has 784 × 128 weights plus 128 biases, or 100,480 parameters, which is why images use convolutional layers instead.`),
      M('Training with Backpropagation', 30, 'Loss functions, gradient descent, optimisers and learning rates.', `
        Training adjusts the weights to minimise a loss function that measures how wrong the predictions are: mean squared error for regression and cross-entropy for classification.

        Backpropagation applies the chain rule to compute the gradient of the loss with respect to every weight, working backwards from the output layer. Gradient descent then moves each weight a small step against its gradient: w ← w − η × ∂L/∂w, where η is the learning rate.

        - Mini-batch stochastic gradient descent estimates the gradient on a batch of, say, 32 to 256 examples, which is faster and adds helpful noise.
        - One epoch is one full pass over the training data.
        - Momentum accumulates past gradients to speed up movement in consistent directions; Adam adapts a separate learning rate for each parameter and is a strong default.

        The learning rate is the most important hyperparameter. Too high and the loss oscillates or diverges; too low and training crawls or gets stuck. Learning-rate schedules, such as warm-up followed by cosine decay, often help.

        In deep networks, gradients can vanish (shrink towards zero) or explode as they pass through many layers. ReLU activations, careful weight initialisation (He or Xavier), batch normalisation and residual connections all keep gradients healthy.`),
      M('Convolutional Neural Networks', 30, 'Convolutions, pooling and the architectures that power computer vision.', `
        Convolutional neural networks (CNNs) are designed for grid data such as images.

        A convolutional layer slides small learnable filters (kernels), typically 3 × 3, across the input. Each filter produces a feature map that responds to one pattern, such as a vertical edge, wherever it appears. Two ideas make CNNs efficient:
        - Local connectivity: each output looks only at a small neighbourhood of pixels.
        - Weight sharing: the same filter weights are reused at every position, so a pattern learned in one corner is recognised everywhere, and the parameter count stays small.

        Stride controls how far the filter moves each step, and padding adds a border so the output keeps the input's size. Pooling layers (usually 2 × 2 max pooling) downsample feature maps, making the network more tolerant of small shifts and reducing computation.

        A typical CNN alternates convolution and pooling blocks, then flattens the result into dense layers that output class probabilities.

        Landmark architectures include LeNet, AlexNet, VGG (deep stacks of 3 × 3 convolutions) and ResNet, whose skip connections add a layer's input to its output and make networks with over a hundred layers trainable. Transfer learning, which fine-tunes a network pretrained on ImageNet, gives strong results even with a few thousand images.`),
      M('Sequence Models and Transformers', 30, 'RNNs, LSTMs and the attention mechanism behind modern language models.', `
        Sequence data such as text, speech and sensor readings has an order that matters.

        A recurrent neural network (RNN) processes one element at a time and carries a hidden state forward, so earlier inputs can influence later outputs. Plain RNNs struggle with long-range dependencies because gradients vanish over many time steps.

        LSTMs and GRUs solve much of this with gates. An LSTM's forget, input and output gates control what the cell state keeps, adds and reveals, letting information persist across long sequences.

        Transformers replaced recurrence with attention. Self-attention lets every token look at every other token in a single step: each token produces a query, a key and a value, and the attention weights are softmax(QKᵀ / √d) applied to the values. Multi-head attention runs several attention patterns in parallel.

        - Because attention has no built-in notion of order, transformers add positional encodings to the token embeddings.
        - Processing all positions at once makes training highly parallel on GPUs, which is why transformers scale to billions of parameters.
        - Encoder models such as BERT suit understanding tasks; decoder models such as GPT generate text one token at a time.`),
      M('Regularisation and Practical Training', 30, 'Avoid overfitting and debug deep learning runs.', `
        Deep networks have enough capacity to memorise their training data, so regularisation is essential.

        - Dropout randomly switches off a fraction of neurons (for example 20 to 50%) during training, forcing the network to learn redundant features. It is disabled at inference time.
        - Weight decay (L2 regularisation) penalises large weights.
        - Data augmentation creates new training examples, such as flipped, cropped or colour-shifted images, so the model learns invariances.
        - Early stopping monitors validation loss and stops training when it stops improving, keeping the best checkpoint.
        - Batch normalisation normalises layer inputs, which stabilises and speeds up training and adds a mild regularising effect.

        Read the learning curves. Training loss falling while validation loss rises signals overfitting; both staying high signals underfitting, so try a bigger model or train longer.

        Practical habits save hours: first overfit a tiny batch to prove the model and code can learn; set random seeds for reproducibility; normalise inputs; and track experiments with their hyperparameters. Frameworks such as PyTorch and TensorFlow handle automatic differentiation and GPU execution, so most effort goes into data, architecture choices and tuning.`),
    ],
    [
      Q('Neural Network Foundations', 'Why do neural networks need non-linear activation functions?', ['To speed up training', 'Without them, stacked layers reduce to a single linear model', 'To reduce memory', 'To normalise inputs'], 1, 'A composition of linear layers is still linear, so non-linearity is what gives depth its power.'),
      Q('Neural Network Foundations', 'Which activation turns a score vector into probabilities that sum to 1?', ['ReLU', 'tanh', 'Softmax', 'Sigmoid on each value'], 2, 'Softmax exponentiates and normalises the scores so they form a probability distribution.'),
      Q('Training with Backpropagation', 'What does backpropagation compute?', ['The best architecture', 'Gradients of the loss with respect to each weight', 'The training data split', 'The learning rate'], 1, 'Backpropagation applies the chain rule backwards through the network to get every gradient.'),
      Q('Training with Backpropagation', 'A training loss that oscillates wildly and diverges most likely means…', ['The learning rate is too high', 'The model is too small', 'There is too much data', 'Dropout is too low'], 0, 'Steps that are too large overshoot the minimum, making the loss bounce or explode.'),
      Q('Convolutional Neural Networks', 'What is the benefit of weight sharing in convolutional layers?', ['It increases parameters', 'One filter detects a pattern anywhere with few parameters', 'It removes the need for pooling', 'It makes images larger'], 1, 'The same kernel slides over the whole image, giving translation-equivariant features cheaply.'),
      Q('Convolutional Neural Networks', 'What problem do ResNet skip connections address?', ['Too few parameters', 'Training very deep networks where gradients vanish', 'Colour images', 'Small datasets only'], 1, 'Adding the input to the output gives gradients a direct path, so very deep networks train well.'),
      Q('Sequence Models and Transformers', 'Why do LSTMs handle long sequences better than plain RNNs?', ['They have no hidden state', 'Gates control a cell state that preserves information over many steps', 'They process sequences backwards', 'They use convolutions'], 1, 'The gated cell state lets gradients and information flow across long time spans.'),
      Q('Sequence Models and Transformers', 'Why do transformers add positional encodings?', ['To reduce memory', 'Self-attention itself has no notion of token order', 'To speed up softmax', 'To replace embeddings'], 1, 'Attention treats the input as a set, so position information must be added explicitly.'),
      Q('Regularisation and Practical Training', 'What does dropout do during training?', ['Removes training examples', 'Randomly deactivates neurons', 'Lowers the learning rate', 'Deletes layers permanently'], 1, 'Dropping random units prevents co-adaptation and reduces overfitting; it is off at inference.'),
      Q('Regularisation and Practical Training', 'Training loss keeps falling while validation loss rises. This indicates…', ['Underfitting', 'Overfitting', 'A perfect model', 'A data loading bug only'], 1, 'The model is fitting noise in the training set and generalising worse.'),
    ]),

  course('natural-language-processing', 'Natural Language Processing', 'Artificial Intelligence', 'Advanced', 32,
    'Teach computers to work with human language: text processing, embeddings, classification and large language models.',
    ['nlp', 'text', 'embeddings', 'bert', 'language models'],
    [
      M('Text Preprocessing', 25, 'Tokenisation, normalisation, stop words, stemming and lemmatisation.', `
        Before a model can use text, the text must be broken into units and cleaned.

        Tokenisation splits text into tokens. Word tokenisers split on spaces and punctuation; subword tokenisers such as Byte-Pair Encoding (BPE) and WordPiece split rare words into frequent pieces ("unhappiness" → "un", "happi", "ness"). Subwords keep the vocabulary small and mean that unseen words can still be represented.

        Normalisation makes equivalent text look the same:
        - lower-casing, unless case carries meaning (as in "US" versus "us");
        - removing or standardising punctuation, numbers, URLs and extra whitespace;
        - handling emojis and transliterated text, which matters for Indian social media data.

        Stop words such as "the", "is" and "of" are very frequent and carry little topic information, so classic pipelines often drop them. Modern transformer models usually keep them, because words like "not" change meaning completely.

        Stemming chops word endings with rules ("studies" → "studi"). It is fast but can produce non-words. Lemmatisation uses vocabulary and part of speech to return the dictionary form ("studies" → "study", "better" → "good"). Libraries such as NLTK and spaCy provide all these steps.`),
      M('Bag of Words and TF-IDF', 25, 'Turning documents into numeric vectors based on word counts.', `
        Classic NLP represents each document as a vector of word statistics.

        The bag-of-words model counts how often each vocabulary word appears in a document. Word order is ignored, so "dog bites man" and "man bites dog" get the same vector. Adding n-grams (pairs or triples of consecutive words) recovers some local order.

        Raw counts over-reward common words, so TF-IDF reweights them:
        - Term frequency (TF) is how often a term appears in the document.
        - Inverse document frequency (IDF) is log(N / df), where N is the number of documents and df is the number of documents containing the term.
        - TF-IDF = TF × IDF, so a word scores high when it is frequent in this document but rare across the collection.

        The resulting vectors are sparse (mostly zeros) and high-dimensional. Similar documents can be found with cosine similarity, which compares direction and ignores document length.

        TF-IDF with a linear model such as logistic regression or a linear SVM is a fast, strong baseline for spam filtering, ticket routing and sentiment analysis, and it is easy to explain because each feature is a word.`),
      M('Word Embeddings', 30, 'Dense vectors that capture meaning: Word2Vec, GloVe and contextual embeddings.', `
        Sparse vectors treat every word as unrelated to every other word. Embeddings instead map each word to a dense vector of, say, 100 to 300 numbers, placed so that words used in similar contexts end up close together. This follows the distributional hypothesis: a word is characterised by the company it keeps.

        - Word2Vec learns embeddings with a shallow network. Skip-gram predicts surrounding words from a centre word; CBOW predicts the centre word from its context.
        - GloVe builds embeddings from global word co-occurrence statistics.
        - FastText represents words as bags of character n-grams, so it can produce vectors for misspelt or unseen words.

        Embeddings capture relationships as directions: vector("king") − vector("man") + vector("woman") lands near vector("queen").

        Static embeddings have one limitation: each word gets a single vector regardless of meaning, so "bank" in "river bank" and "bank loan" look identical. Contextual embeddings from models such as ELMo and BERT compute a different vector for each occurrence, based on the whole sentence.

        Embeddings also absorb biases present in their training text, such as gender stereotypes about professions, which must be measured and reduced in real applications.`),
      M('Text Classification and Named Entities', 25, 'Sentiment analysis, document classification and extracting entities.', `
        Many NLP products reduce to two tasks: assigning labels to text and pulling structured facts out of it.

        Text classification assigns a label to a whole document: sentiment (positive, negative, neutral), topic, intent in a chatbot or priority for a support ticket. A typical approach:
        1. Collect labelled examples and check the class balance.
        2. Start with a TF-IDF plus logistic-regression baseline.
        3. Fine-tune a pretrained transformer if more accuracy is needed.
        4. Evaluate with precision, recall and F1 per class, plus a confusion matrix to see which classes are confused.

        Named entity recognition (NER) labels spans of text, such as people, organisations, locations, dates and amounts. It is a sequence labelling task, usually encoded with BIO tags: B- begins an entity, I- continues it and O is outside any entity. In "Asha joined Infosys in Chennai", the tags would mark Asha as a person, Infosys as an organisation and Chennai as a location.

        Sentiment is harder than it looks: negation ("not bad"), sarcasm, domain-specific words ("unpredictable" is good for a film plot but bad for a car's brakes) and mixed opinions all trip up simple word-count models.`),
      M('Transformers and Large Language Models', 30, 'Pretraining, fine-tuning, prompting and retrieval-augmented generation.', `
        Modern NLP is built on transformers pretrained on huge amounts of text.

        - BERT is an encoder trained with masked language modelling: random tokens are hidden and the model predicts them from both directions. It excels at understanding tasks such as classification and question answering.
        - GPT-style models are decoders trained to predict the next token from left to right. Scaled up, they become large language models (LLMs) that generate text, write code and follow instructions.

        Adapting a pretrained model takes much less data than training from scratch:
        - Fine-tuning updates the weights on a labelled dataset for the target task. Parameter-efficient methods such as LoRA train only small added matrices.
        - Prompting steers an LLM with instructions and examples in the input, with no training at all (zero-shot or few-shot).
        - Retrieval-augmented generation (RAG) first searches a document store for relevant passages and adds them to the prompt, so answers are grounded in up-to-date, citable sources.

        LLMs can hallucinate, confidently producing plausible but false statements, so important outputs need grounding and checking. Generation is controlled by settings such as temperature: low values make output focused and repeatable, high values make it more varied.`),
    ],
    [
      Q('Text Preprocessing', 'What is the main advantage of subword tokenisation such as BPE?', ['It removes stop words', 'Rare and unseen words can be built from known pieces', 'It translates text', 'It lower-cases text'], 1, 'Subwords keep a compact vocabulary while still representing new words as combinations of pieces.'),
      Q('Text Preprocessing', 'How does lemmatisation differ from stemming?', ['It is always faster', 'It returns the dictionary form using vocabulary and grammar', 'It only removes punctuation', 'It works only on numbers'], 1, 'Lemmatisation maps "better" to "good"; stemming just chops suffixes and may produce non-words.'),
      Q('Bag of Words and TF-IDF', 'A word gets a high TF-IDF score in a document when it is…', ['Common in every document', 'Frequent in this document but rare across the collection', 'Very short', 'A stop word'], 1, 'TF rewards frequency in the document, IDF rewards rarity across documents.'),
      Q('Bag of Words and TF-IDF', 'What information does a plain bag-of-words model lose?', ['Word frequency', 'Word order', 'Vocabulary', 'Document count'], 1, 'Counting words ignores their order, so "dog bites man" equals "man bites dog".'),
      Q('Word Embeddings', 'The idea that words in similar contexts have similar meanings is called…', ['The chain rule', 'The distributional hypothesis', 'Zipf’s law', 'Tokenisation'], 1, 'Embeddings are learned from context, following the distributional hypothesis.'),
      Q('Word Embeddings', 'What problem do contextual embeddings like BERT solve?', ['Large vocabularies', 'One word having different meanings in different sentences', 'Slow tokenisation', 'Missing labels'], 1, 'They compute a vector for each occurrence, so "bank" differs in "river bank" and "bank loan".'),
      Q('Text Classification and Named Entities', 'In BIO tagging for NER, what does the B- tag mean?', ['Background text', 'The beginning of an entity', 'A bad token', 'The end of a sentence'], 1, 'B- marks the first token of an entity, I- continues it and O is outside any entity.'),
      Q('Text Classification and Named Entities', 'Why can "not bad" fool a simple word-count sentiment model?', ['It is too short', 'Negation flips meaning that individual word counts miss', 'It has no vowels', 'It is a named entity'], 1, 'Counting "bad" as negative ignores that "not" reverses it.'),
      Q('Transformers and Large Language Models', 'How is BERT pretrained?', ['Predicting the next token left to right', 'Predicting masked tokens using context from both sides', 'Translating sentences', 'Clustering documents'], 1, 'Masked language modelling hides tokens and predicts them bidirectionally.'),
      Q('Transformers and Large Language Models', 'What does retrieval-augmented generation (RAG) add to an LLM?', ['More layers', 'Relevant retrieved documents in the prompt to ground answers', 'A higher temperature', 'Image input'], 1, 'RAG searches a knowledge store first and supplies the passages as context, reducing hallucination.'),
    ]),

  course('computer-vision', 'Computer Vision', 'Artificial Intelligence', 'Advanced', 32,
    'From pixels to understanding: image processing, feature detection, classification, detection and segmentation.',
    ['computer vision', 'opencv', 'image processing', 'object detection', 'segmentation'],
    [
      M('Digital Images and Colour Spaces', 25, 'How images are stored and which colour space to work in.', `
        A digital image is a grid of pixels. A greyscale image stores one intensity per pixel, usually 0 (black) to 255 (white) in 8 bits. A colour image stores three channels, so a 1920 × 1080 RGB image holds about 6.2 million values.

        Colour spaces describe colour in different ways:
        - RGB mixes red, green and blue light and matches how screens work. Note that OpenCV loads images in BGR order, a frequent source of strange colours.
        - HSV separates hue (the colour itself), saturation (its purity) and value (its brightness). Detecting "all yellow objects" is far easier in HSV because changes in lighting mostly affect V, not H.
        - Greyscale conversion uses a weighted sum such as 0.299R + 0.587G + 0.114B, reflecting the eye's greater sensitivity to green.
        - YCbCr separates brightness from colour and is used in JPEG compression.

        Resolution is the number of pixels; bit depth is the number of intensity levels per channel. Images are just NumPy arrays in Python, so img.shape returns (height, width, channels) and slicing such as img[100:200, 50:150] crops a region.

        Before deep learning, images are usually resized to a fixed size and their pixel values scaled to 0–1 or standardised per channel.`),
      M('Image Filtering and Edge Detection', 30, 'Convolution kernels for blurring, sharpening and finding edges.', `
        Many image operations are convolutions: a small kernel slides across the image and each output pixel becomes a weighted sum of its neighbourhood.

        - A box or Gaussian blur averages neighbours and removes noise. The Gaussian gives more weight to nearer pixels, so it blurs more naturally; a larger σ blurs more.
        - A median filter replaces each pixel with the median of its neighbourhood and is excellent against salt-and-pepper noise, because the median ignores extreme values.
        - Sharpening adds back a scaled difference between the image and its blurred version.

        Edges are places where intensity changes sharply. The Sobel operator estimates horizontal and vertical gradients; their magnitude highlights edges in any direction.

        The Canny edge detector is the classic pipeline:
        1. Smooth with a Gaussian to suppress noise.
        2. Compute gradient magnitude and direction.
        3. Apply non-maximum suppression to thin edges to one pixel wide.
        4. Use hysteresis thresholding with a high and a low threshold, keeping weak edges only if they connect to strong ones.

        Morphological operations on binary images (erosion, dilation, opening and closing) remove specks, fill small holes and separate touching objects.`),
      M('Feature Detection and Matching', 25, 'Corners, keypoints, descriptors and matching between images.', `
        To stitch panoramas, track objects or recognise places, we need distinctive points that can be found again in another image.

        Corners are good features because they change in every direction. The Harris detector finds them by measuring how much intensity changes when a small window shifts. Flat regions do not change, edges change in one direction only, and corners change in all directions.

        Keypoint detectors also record a scale and orientation, and a descriptor summarises the patch around each keypoint as a vector:
        - SIFT is invariant to scale and rotation and robust to lighting changes.
        - ORB combines the FAST detector with the binary BRIEF descriptor and is fast and free to use, which suits real-time and mobile applications.

        Matching compares descriptors between two images, using Euclidean distance for SIFT and Hamming distance for binary descriptors like ORB. Lowe's ratio test keeps a match only if the best candidate is clearly better than the second best, removing ambiguous matches.

        Some matches will still be wrong. RANSAC repeatedly fits a geometric model, such as a homography between two views of a plane, to random subsets of matches and keeps the model that most matches agree with, discarding outliers.`),
      M('Image Classification with CNNs', 30, 'Training and fine-tuning convolutional networks for recognition.', `
        Image classification assigns a label to a whole image, such as "defective" or "good" for a product on a production line. Convolutional neural networks learn their own features directly from pixels, replacing hand-designed features such as SIFT.

        A practical workflow:
        - Organise data into training, validation and test sets, keeping images of the same object or patient within one set to avoid leakage.
        - Resize images to the network's input size and normalise them with the statistics the pretrained model expects.
        - Use data augmentation (random crops, flips, small rotations, colour jitter) to improve robustness.
        - Start from a pretrained backbone such as ResNet or EfficientNet. Replace the final layer to match your classes, train it first, then optionally unfreeze deeper layers with a lower learning rate (fine-tuning).

        Transfer learning works because early layers learn general features (edges and textures) that apply to almost any image domain.

        Evaluate with per-class precision and recall, not only accuracy, and inspect misclassified images. Tools such as Grad-CAM highlight which regions drove a prediction, revealing shortcuts, for example a model that detects snow rather than wolves.`),
      M('Object Detection and Segmentation', 30, 'Locating objects with boxes and labelling every pixel.', `
        Classification says what is in an image; detection and segmentation say where.

        Object detection predicts a bounding box and a class for every object. Detectors come in two families:
        - Two-stage detectors such as Faster R-CNN first propose candidate regions, then classify and refine them. They are accurate but slower.
        - One-stage detectors such as YOLO and SSD predict boxes and classes in a single pass over a grid, which makes them fast enough for real-time video.

        Intersection over Union (IoU), the overlap area divided by the union area, measures how well a predicted box matches the ground truth. Non-maximum suppression removes duplicate boxes for the same object, keeping the highest-scoring one. Detectors are compared with mean Average Precision (mAP) over classes and IoU thresholds.

        Segmentation works at the pixel level:
        - Semantic segmentation labels every pixel with a class (road, car, person) but does not separate individual cars.
        - Instance segmentation, as in Mask R-CNN, separates each individual object.
        - U-Net's encoder–decoder with skip connections is the standard for medical image segmentation.

        Applications include autonomous driving, crop monitoring, medical imaging and quality inspection in manufacturing.`),
    ],
    [
      Q('Digital Images and Colour Spaces', 'Why is HSV often better than RGB for detecting objects of a particular colour?', ['HSV uses fewer bits', 'Hue is separated from brightness, so lighting changes matter less', 'HSV images are smaller', 'OpenCV only supports HSV'], 1, 'Brightness changes mostly affect V, so thresholding on hue is more robust.'),
      Q('Digital Images and Colour Spaces', 'In what channel order does OpenCV load colour images by default?', ['RGB', 'BGR', 'HSV', 'CMYK'], 1, 'cv2.imread returns BGR, which is why images look blue-tinted if shown as RGB without converting.'),
      Q('Image Filtering and Edge Detection', 'Which filter is best at removing salt-and-pepper noise?', ['Box blur', 'Median filter', 'Sharpening filter', 'Sobel filter'], 1, 'The median ignores extreme outlier pixels, so isolated white and black specks disappear.'),
      Q('Image Filtering and Edge Detection', 'What does hysteresis thresholding in Canny do?', ['Blurs the image', 'Keeps weak edges only if connected to strong edges', 'Converts to greyscale', 'Rotates the image'], 1, 'Two thresholds let real edges continue through weaker sections while isolated noise is dropped.'),
      Q('Feature Detection and Matching', 'Why are corners good features to track?', ['They are always bright', 'Intensity changes in every direction around them', 'They are rare', 'They have no orientation'], 1, 'A small shift in any direction changes a corner patch, so it can be located precisely.'),
      Q('Feature Detection and Matching', 'What is RANSAC used for in feature matching?', ['Detecting corners', 'Fitting a geometric model while rejecting outlier matches', 'Blurring images', 'Converting colour spaces'], 1, 'RANSAC finds the transformation most matches agree with and discards inconsistent ones.'),
      Q('Image Classification with CNNs', 'Why does transfer learning from ImageNet help on a small medical dataset?', ['ImageNet contains medical images', 'Early layers already learned general features like edges and textures', 'It removes the need for labels', 'It makes images larger'], 1, 'General low-level features transfer across domains, so less data is needed to learn the task.'),
      Q('Image Classification with CNNs', 'What does Grad-CAM help you check?', ['Training speed', 'Which image regions drove a prediction', 'The number of parameters', 'The learning rate'], 1, 'Grad-CAM produces a heatmap of influential regions, exposing shortcut learning.'),
      Q('Object Detection and Segmentation', 'What does Intersection over Union (IoU) measure?', ['Image resolution', 'Overlap between a predicted box and the ground-truth box', 'Number of classes', 'Model speed'], 1, 'IoU is overlap area divided by union area; 1 means a perfect match.'),
      Q('Object Detection and Segmentation', 'Which task labels every pixel and also separates individual objects of the same class?', ['Image classification', 'Semantic segmentation', 'Instance segmentation', 'Edge detection'], 2, 'Instance segmentation (e.g. Mask R-CNN) distinguishes each car, unlike semantic segmentation.'),
    ]),

  course('big-data-with-apache-spark', 'Big Data with Apache Spark', 'Big Data', 'Intermediate', 30,
    'Process data that does not fit on one machine using distributed storage, Spark DataFrames and streaming.',
    ['big data', 'spark', 'hadoop', 'distributed computing', 'pyspark'],
    [
      M('What Makes Data Big', 20, 'The Vs of big data and why distributed systems are needed.', `
        Big data describes datasets too large, fast or varied to handle comfortably on a single machine with traditional tools. It is often summarised by the Vs:

        - Volume: terabytes to petabytes, such as years of telecom call records.
        - Velocity: data arriving continuously and quickly, like sensor readings or payment events.
        - Variety: structured tables, semi-structured JSON logs and unstructured text, images and video.
        - Veracity: uncertain quality, with duplicates, missing values and noise.
        - Value: the business benefit that justifies the effort.

        When data outgrows one machine, you can scale up (buy a bigger server) or scale out (add more commodity machines). Scaling out is cheaper and has no hard ceiling, but it needs software that splits work across a cluster and survives machine failures, which become routine when you run hundreds of nodes.

        Two ideas underpin distributed data processing: partition the data so each node works on its own piece in parallel, and move computation to the data, because shipping code is far cheaper than shipping terabytes across a network.

        Batch processing handles large historical datasets periodically; stream processing handles events continuously with low latency. Many systems need both.`),
      M('Hadoop, HDFS and MapReduce', 25, 'Distributed storage and the original big-data programming model.', `
        Apache Hadoop popularised big-data processing on clusters of commodity hardware.

        HDFS, the Hadoop Distributed File System, splits files into large blocks (128 MB by default) and stores each block on several machines, three replicas by default. A NameNode keeps the metadata (which blocks make up which file and where they live), while DataNodes store the blocks themselves. If a DataNode fails, its blocks are re-replicated from the surviving copies, so data is not lost.

        MapReduce processes data in two phases:
        - Map: each mapper reads one block and emits key–value pairs, for example (word, 1) for every word.
        - Shuffle and sort: the framework groups all values by key and sends each key to one reducer.
        - Reduce: each reducer combines the values for its keys, for example summing counts to get (word, total).

        A combiner can pre-aggregate map output locally to cut network traffic during the shuffle.

        MapReduce is reliable but slow for multi-step jobs, because every stage writes its intermediate results to disk. YARN, Hadoop's resource manager, schedules jobs across the cluster and also runs newer engines, most notably Spark.`),
      M('Spark Architecture and RDDs', 30, 'Drivers, executors, lazy evaluation and in-memory processing.', `
        Apache Spark is a fast, general engine for distributed data processing. Its main advantage over MapReduce is keeping intermediate data in memory across steps, which makes iterative algorithms and interactive analysis much faster.

        A Spark application has a driver program, which plans the work, and executors on worker nodes, which run tasks in parallel. A cluster manager (YARN, Kubernetes or Spark's standalone manager) allocates resources.

        The original abstraction is the Resilient Distributed Dataset (RDD): an immutable collection partitioned across the cluster. Operations come in two kinds:
        - Transformations such as map, filter and join build a new dataset. They are lazy: Spark only records them in a lineage graph (DAG).
        - Actions such as count, collect and write trigger the actual computation.

        Laziness lets Spark optimise the whole pipeline before running it. Lineage provides fault tolerance: if a partition is lost, Spark recomputes it from its parent data instead of storing replicas.

        Narrow transformations (map, filter) need no data movement, while wide transformations (groupByKey, join) cause a shuffle across the network, which is the most expensive part of most jobs. Cache a dataset with .cache() when you reuse it several times.`),
      M('Spark SQL and DataFrames', 30, 'Structured processing with PySpark DataFrames and the Catalyst optimiser.', `
        Most modern Spark code uses DataFrames: distributed tables with named columns and a schema, similar to pandas but spread across a cluster.

        from pyspark.sql import SparkSession, functions as F
        spark = SparkSession.builder.appName("sales").getOrCreate()
        df = spark.read.parquet("s3://bucket/sales/")
        result = (df.filter(F.col("year") == 2026)
                    .groupBy("region")
                    .agg(F.sum("amount").alias("total")))
        result.write.mode("overwrite").parquet("out/")

        You can also register a view with df.createOrReplaceTempView("sales") and query it with spark.sql("SELECT …").

        DataFrame and SQL code is optimised by Catalyst, which rewrites the logical plan by pushing filters down to the data source, pruning unused columns and choosing join strategies. Tungsten then generates efficient code that works on compact binary data. df.explain() prints the plan.

        - Columnar formats such as Parquet and ORC store data by column with compression, so queries read only the columns they need.
        - Partitioning stored data by a column such as date lets Spark skip whole folders.
        - Broadcast joins send a small table to every executor and avoid shuffling the large one.

        Avoid collect() on large DataFrames: it pulls all the data onto the driver and can crash it.`),
      M('Streaming and the Data Lakehouse', 25, 'Real-time processing with Kafka and Structured Streaming, and modern storage designs.', `
        Many systems must react to data as it arrives: fraud detection, live dashboards and IoT monitoring.

        Apache Kafka is a distributed event log. Producers write messages to topics, which are split into partitions for parallelism, and consumers read them in order at their own pace. Messages are retained for a configured period, so new consumers can replay history.

        Spark Structured Streaming treats a stream as an unbounded table that keeps growing. You write the same DataFrame code as for batch, and Spark runs it incrementally in micro-batches.
        - Windows group events by time, for example a count per 5-minute window.
        - Watermarks tell Spark how long to wait for late events before finalising a window, which bounds memory use.
        - Checkpointing records progress so a restarted job resumes exactly where it stopped.

        Storage has evolved from data warehouses (structured, fast SQL, expensive) and data lakes (cheap object storage for any format, but easy to turn into a swamp) to the lakehouse. Table formats such as Delta Lake, Apache Iceberg and Apache Hudi add ACID transactions, schema enforcement and time travel on top of files in cheap object storage, combining the strengths of both approaches.`),
    ],
    [
      Q('What Makes Data Big', 'Which "V" refers to data arriving continuously at high speed?', ['Volume', 'Velocity', 'Variety', 'Veracity'], 1, 'Velocity is the speed at which data is generated and must be processed.'),
      Q('What Makes Data Big', 'Why do distributed systems "move computation to the data"?', ['Code is larger than data', 'Shipping code is much cheaper than moving huge datasets over the network', 'Data cannot be read remotely', 'It avoids using memory'], 1, 'Network transfer of terabytes is slow; running code where the data sits avoids it.'),
      Q('Hadoop, HDFS and MapReduce', 'How does HDFS protect data against a machine failure?', ['RAID disks only', 'Each block is replicated on several nodes', 'Nightly tape backups', 'Compression'], 1, 'Blocks are stored three times by default and re-replicated when a node fails.'),
      Q('Hadoop, HDFS and MapReduce', 'In a MapReduce word count, what does the reducer do?', ['Splits text into words', 'Sums the counts for each word', 'Stores blocks', 'Sorts the input files'], 1, 'Reducers receive all values for one key and combine them, here by summing.'),
      Q('Spark Architecture and RDDs', 'In Spark, when does a transformation such as filter actually run?', ['Immediately', 'When an action such as count is called', 'Only on the driver', 'Never'], 1, 'Transformations are lazy; actions trigger execution of the whole planned DAG.'),
      Q('Spark Architecture and RDDs', 'Which operation usually causes an expensive shuffle?', ['map', 'filter', 'groupByKey', 'select'], 2, 'Wide transformations like groupByKey need data with the same key moved to the same partition.'),
      Q('Spark SQL and DataFrames', 'What does the Catalyst optimiser do?', ['Stores data', 'Rewrites query plans, e.g. pushing filters down and pruning columns', 'Manages the cluster', 'Encrypts data'], 1, 'Catalyst optimises the logical plan before execution.'),
      Q('Spark SQL and DataFrames', 'Why can calling collect() on a large DataFrame crash a job?', ['It deletes the data', 'It pulls all rows into the driver’s memory', 'It disables caching', 'It triggers a shuffle on every node'], 1, 'collect() returns every row to the single driver process, which may run out of memory.'),
      Q('Streaming and the Data Lakehouse', 'What is a watermark in Structured Streaming?', ['A logo on charts', 'A limit on how late events may arrive before a window is finalised', 'A Kafka partition', 'A checkpoint file'], 1, 'Watermarks bound state by telling Spark when to stop waiting for late data.'),
      Q('Streaming and the Data Lakehouse', 'What do table formats like Delta Lake add to a data lake?', ['GPU support', 'ACID transactions, schema enforcement and time travel', 'Image compression', 'Email alerts'], 1, 'They bring warehouse-like reliability to files in cheap object storage.'),
    ]),

  course('mlops-and-model-deployment', 'MLOps & Model Deployment', 'MLOps', 'Advanced', 28,
    'Take models from notebooks to reliable production systems with tracking, packaging, serving and monitoring.',
    ['mlops', 'deployment', 'docker', 'monitoring', 'ci/cd'],
    [
      M('The ML Lifecycle and MLOps', 20, 'Why models fail after the notebook and what MLOps adds.', `
        A model that scores well in a notebook delivers no value until it runs reliably in production. MLOps applies DevOps practices to machine learning so that this happens repeatedly and safely.

        The lifecycle is a loop, not a line:
        1. Frame the business problem and success metric.
        2. Collect, validate and version data.
        3. Train and evaluate models, tracking every experiment.
        4. Package and deploy the chosen model.
        5. Monitor its predictions and the incoming data.
        6. Retrain when performance drops, then repeat.

        ML systems are harder to run than ordinary software because their behaviour depends on data as well as code. A pipeline can fail silently: the code still runs, but the input data has changed and the predictions have quietly become wrong.

        MLOps maturity is often described in levels: manual notebooks and hand-copied model files (level 0), automated training pipelines (level 1), and full CI/CD that tests and deploys pipelines as well as models (level 2).

        Collaboration matters as much as tooling. Data scientists, ML engineers, data engineers and operations teams need shared conventions for code, data, environments and handovers.`),
      M('Experiment Tracking and Versioning', 25, 'Reproducible experiments with versioned code, data and models.', `
        Weeks into a project it becomes impossible to remember which settings produced the best model unless you record them.

        Experiment tracking tools such as MLflow, Weights & Biases and Neptune log, for every run:
        - parameters (learning rate, tree depth, features used);
        - metrics (accuracy, RMSE, F1) and learning curves;
        - artefacts such as plots and the trained model file;
        - the code version (git commit) and environment.

        Reproducibility requires versioning everything that influences the result:
        - Code with Git.
        - Data with tools like DVC or lakeFS, which store large files outside Git but record exact versions alongside the code.
        - Environments with a requirements or lock file, or a container image, so library versions match.
        - Randomness with fixed seeds.

        A model registry holds approved models with a version number and a stage such as staging or production, plus metadata about who trained the model, on what data and with what evaluation results. Deployments reference a registry version, never "the latest file in someone's folder".

        Good tracking also speeds up teams: comparing runs side by side shows which changes really helped, and failed ideas are documented instead of being tried again.`),
      M('Packaging and Serving Models', 30, 'Serialisation, APIs, containers and batch versus online serving.', `
        Serving makes predictions available to other systems.

        First, serialise the trained model and its preprocessing together, ideally as one pipeline object, so production applies exactly the same transformations as training. Common formats include joblib or pickle for scikit-learn, the native formats of PyTorch and TensorFlow, and ONNX for portable, framework-neutral inference.

        Choose a serving pattern:
        - Batch inference scores large datasets on a schedule, for example nightly churn scores written to a table. It is simple and cheap.
        - Online inference answers individual requests in real time through a REST or gRPC API, for example a fraud score during checkout. Latency and availability now matter.
        - Streaming inference scores events from a queue such as Kafka as they arrive.

        A typical online service wraps the model in a web framework such as FastAPI, validates the input schema, loads the model once at start-up rather than per request, and returns predictions as JSON.

        Containers (Docker) package the code, model and exact dependencies into an image that runs identically on a laptop and in the cloud. Orchestrators such as Kubernetes run several replicas behind a load balancer and scale them with traffic.`),
      M('CI/CD for Machine Learning', 25, 'Automated testing and safe rollout of models and pipelines.', `
        Continuous integration and delivery automate the path from a code change to a deployed model.

        Continuous integration runs on every change:
        - unit tests for feature engineering and data processing functions;
        - data validation tests that check schemas, ranges and missing-value rates (with tools such as Great Expectations or pandera);
        - a short training run on a sample to catch broken pipelines;
        - model quality gates, for example "the new model must beat the current one on the holdout set and must not be worse for any key customer segment".

        Continuous delivery packages the model and deploys it through environments (development, staging, production). Continuous training goes further and retrains automatically on new data or when monitoring detects degradation.

        Release safely:
        - Shadow deployment runs the new model on live traffic without using its predictions, so outputs can be compared risk-free.
        - Canary release sends a small share of traffic, say 5%, to the new model and increases it gradually if metrics stay healthy.
        - A/B testing measures the business impact of two models on randomly split users.
        - Keep instant rollback to the previous registry version.

        Infrastructure as code (Terraform, Kubernetes manifests) makes environments reproducible as well.`),
      M('Monitoring and Model Drift', 25, 'Detecting data drift and concept drift, and deciding when to retrain.', `
        After deployment, the world keeps changing, and model quality usually decays. Monitoring catches this before users or the business do.

        Monitor three layers:
        - Service health: latency, error rate, throughput and resource use, as with any software service.
        - Data quality and drift: are input features still within expected ranges, with similar distributions and missing-value rates?
        - Model performance: accuracy, precision or business KPIs, once the true outcomes (labels) arrive, which can take days or months.

        Two kinds of drift matter:
        - Data drift (covariate shift): the distribution of the inputs changes, for example a loan model suddenly sees many applicants from a new region. Detect it with statistics such as the Population Stability Index (PSI) or the Kolmogorov–Smirnov test.
        - Concept drift: the relationship between inputs and the target changes, for example fraudsters change tactics, so the same features now mean something different. It shows up as falling performance even when the inputs look the same.

        Respond with alerts and thresholds, scheduled or triggered retraining on recent data, and a human review for high-stakes decisions. Log inputs and predictions, with privacy safeguards, so that you can debug incidents and build the next training set.`),
    ],
    [
      Q('The ML Lifecycle and MLOps', 'Why can an ML system fail silently in production?', ['Python has no error messages', 'The code still runs but changed input data makes predictions wrong', 'Models delete themselves', 'GPUs stop working'], 1, 'Behaviour depends on data, so shifts in data degrade results without any crash.'),
      Q('The ML Lifecycle and MLOps', 'Which describes MLOps maturity level 0?', ['Fully automated CI/CD', 'Manual notebooks and hand-copied model files', 'Automated retraining', 'Model registry with staging'], 1, 'Level 0 is a manual, script-driven process with no automation.'),
      Q('Experiment Tracking and Versioning', 'What is the role of a model registry?', ['Training models faster', 'Storing approved model versions with stage and metadata', 'Labelling data', 'Visualising data'], 1, 'Deployments refer to a registry version with known lineage and evaluation results.'),
      Q('Experiment Tracking and Versioning', 'Which tool is designed to version large datasets alongside Git?', ['Docker', 'DVC', 'FastAPI', 'Grafana'], 1, 'DVC tracks data versions in Git metadata while storing the files elsewhere.'),
      Q('Packaging and Serving Models', 'Why save preprocessing and the model together as one pipeline?', ['It makes files smaller', 'Production then applies exactly the training transformations', 'It speeds up training', 'It is required by Docker'], 1, 'A mismatch between training and serving transformations (training–serving skew) silently breaks predictions.'),
      Q('Packaging and Serving Models', 'Nightly scoring of all customers for churn risk is an example of…', ['Online inference', 'Batch inference', 'Streaming inference', 'Edge inference'], 1, 'Scheduled scoring of a whole dataset is batch inference.'),
      Q('CI/CD for Machine Learning', 'What is a canary release?', ['Deploying to all users at once', 'Sending a small share of traffic to the new model first', 'Running only on weekends', 'Deleting the old model'], 1, 'A canary exposes few users to the new model and expands only if metrics stay healthy.'),
      Q('CI/CD for Machine Learning', 'In a shadow deployment, the new model’s predictions are…', ['Shown to all users', 'Computed on live traffic but not used for decisions', 'Never computed', 'Used only for errors'], 1, 'Shadow mode compares outputs safely without affecting users.'),
      Q('Monitoring and Model Drift', 'Fraudsters change tactics so the same features now mean something different. This is…', ['Data drift', 'Concept drift', 'Latency', 'Overfitting'], 1, 'Concept drift is a change in the relationship between inputs and the target.'),
      Q('Monitoring and Model Drift', 'Which statistic is commonly used to detect drift in a feature’s distribution?', ['R²', 'Population Stability Index (PSI)', 'F1 score', 'Learning rate'], 1, 'PSI compares the current distribution of a feature with its training distribution.'),
    ]),
]);
