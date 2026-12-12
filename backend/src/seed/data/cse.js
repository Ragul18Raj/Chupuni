import { course, department, M, Q } from '../helpers.js';

export default department('CSE', [
  course('data-structures-and-algorithms', 'Data Structures & Algorithms', 'Algorithms', 'Intermediate', 40,
    'Master complexity analysis, core data structures and the algorithm patterns asked in every placement interview.',
    ['dsa', 'algorithms', 'big o', 'trees', 'graphs', 'dynamic programming'],
    [
      M('Complexity Analysis', 25, 'Big-O notation and how to compare algorithms independent of hardware.', `
        Complexity analysis describes how the running time or memory of an algorithm grows with the input size n, ignoring constant factors and hardware.

        Big-O gives an upper bound on growth. Common classes, from fastest to slowest:
        - O(1): constant, such as array indexing.
        - O(log n): halving the problem each step, such as binary search.
        - O(n): one pass over the data.
        - O(n log n): efficient sorting such as merge sort.
        - O(n²): nested loops over the same data, such as bubble sort.
        - O(2ⁿ): trying every subset.

        Rules of thumb: drop constants (O(3n) is O(n)), keep the dominant term (O(n² + n) is O(n²)), add the costs of sequential steps and multiply the costs of nested ones.

        Space complexity counts extra memory. Recursion uses stack space proportional to its depth, so a recursive function of depth n uses O(n) space even if it allocates nothing else.

        Amortised analysis averages the cost over a sequence of operations. Appending to a dynamic array is O(1) amortised: occasional resizing costs O(n), but doubling the capacity means it happens rarely enough that the average stays constant.

        Big-Θ is a tight bound and Big-Ω a lower bound; interviews usually mean worst-case Big-O.`),
      M('Arrays, Linked Lists, Stacks and Queues', 30, 'Linear data structures and their operation costs.', `
        Linear structures store elements in sequence, with different trade-offs.

        - Arrays store elements contiguously, so access by index is O(1) and they are cache-friendly. Inserting or deleting in the middle is O(n) because elements must shift.
        - Linked lists store nodes that point to the next node (and to the previous one in a doubly linked list). Insertion or deletion at a known node is O(1), but reaching the k-th element is O(n). Each node also costs extra memory for pointers.

        A stack is last-in, first-out (LIFO): push and pop happen at the top in O(1). Stacks power function calls, undo features, expression evaluation and depth-first search. Matching brackets in "{[()]}" is the classic stack problem.

        A queue is first-in, first-out (FIFO): enqueue at the rear and dequeue at the front in O(1). Queues model waiting lines, buffers and breadth-first search. A circular buffer implements a fixed-size queue in an array without shifting elements.

        A deque allows insertion and removal at both ends, and a monotonic deque solves "maximum in every sliding window" in O(n).

        Useful patterns: two pointers on sorted arrays, the fast and slow pointer technique to detect a cycle in a linked list, and prefix sums for O(1) range-sum queries.`),
      M('Trees and Heaps', 30, 'Binary trees, binary search trees, balancing and priority queues.', `
        A tree is a hierarchy of nodes with one root and no cycles. In a binary tree, each node has at most two children.

        Traversals visit every node:
        - Pre-order (root, left, right) copies a tree.
        - In-order (left, root, right) visits a binary search tree in sorted order.
        - Post-order (left, right, root) deletes a tree or evaluates expressions.
        - Level-order uses a queue to visit the tree level by level.

        A binary search tree (BST) keeps smaller keys in the left subtree and larger keys in the right, so search, insert and delete take O(h), where h is the height. A balanced tree has h = O(log n), but inserting sorted data into a plain BST builds a chain with h = n. Self-balancing trees such as AVL and red–black trees rotate nodes to keep the height logarithmic.

        A binary heap is a complete binary tree where each parent is smaller than its children (min-heap) or larger (max-heap). Stored in an array, the children of index i sit at 2i + 1 and 2i + 2. Insertion and removal of the minimum take O(log n), finding the minimum O(1), and building a heap from n items O(n).

        Heaps implement priority queues, used for scheduling, Dijkstra's algorithm and "top k" problems.`),
      M('Graphs and Traversal', 30, 'Representing graphs, BFS, DFS and shortest paths.', `
        A graph is a set of vertices connected by edges, which may be directed or undirected, weighted or unweighted. Road networks, social networks and course prerequisites are all graphs.

        Representations:
        - An adjacency matrix uses V × V space and answers "is there an edge?" in O(1). It suits dense graphs.
        - An adjacency list stores each vertex's neighbours and uses O(V + E) space. It suits sparse graphs, which most real graphs are.

        Breadth-first search (BFS) explores level by level with a queue and finds the shortest path in an unweighted graph. Depth-first search (DFS) goes as deep as possible with a stack or recursion and is used for cycle detection, connected components and topological sorting. Both run in O(V + E) and need a visited set to avoid looping forever.

        Topological sort orders the vertices of a directed acyclic graph so every edge points forward, for example a valid order in which to take courses with prerequisites.

        Shortest paths in weighted graphs:
        - Dijkstra's algorithm uses a priority queue, works for non-negative weights and runs in O((V + E) log V).
        - Bellman–Ford handles negative weights and detects negative cycles in O(VE).

        Minimum spanning trees (Kruskal's and Prim's algorithms) connect all vertices at minimum total cost.`),
      M('Sorting, Searching and Dynamic Programming', 30, 'Classic sorts, binary search, greedy choices and DP.', `
        Sorting and searching are building blocks for many other algorithms.

        - Merge sort divides the array, sorts each half and merges them. It is O(n log n) in every case and stable, but needs O(n) extra space.
        - Quick sort partitions around a pivot. It averages O(n log n) and sorts in place, but degrades to O(n²) with consistently bad pivots, which random pivots make unlikely.
        - Heap sort is O(n log n) and in place but not stable.
        - Any comparison-based sort needs Ω(n log n) comparisons in the worst case; counting sort and radix sort beat this for small integer keys.

        Binary search finds a value in a sorted array in O(log n) by halving the search range. The same idea "binary searches the answer" for problems such as the minimum capacity needed to ship packages within d days.

        Greedy algorithms take the locally best choice at each step. They are correct only for problems with the greedy-choice property, such as activity selection.

        Dynamic programming (DP) solves problems with overlapping subproblems and optimal substructure by storing sub-results. Fibonacci by plain recursion is O(2ⁿ); with memoisation (top-down) or tabulation (bottom-up) it is O(n). Classic DP problems include 0/1 knapsack, longest common subsequence and coin change.`),
    ],
    [
      Q('Complexity Analysis', 'What is the time complexity of binary search on a sorted array?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Each step halves the search range, giving logarithmic time.'),
      Q('Complexity Analysis', 'Appending to a dynamic array that doubles its capacity when full is…', ['O(n) every time', 'O(1) amortised', 'O(log n)', 'O(n²)'], 1, 'Occasional O(n) copies are spread across many cheap appends, averaging O(1).'),
      Q('Arrays, Linked Lists, Stacks and Queues', 'Which structure is used to check balanced brackets like "{[()]}"?', ['Queue', 'Stack', 'Heap', 'Hash map'], 1, 'The most recent unmatched opening bracket must close first, which is LIFO behaviour.'),
      Q('Arrays, Linked Lists, Stacks and Queues', 'What is the cost of accessing the k-th element of a singly linked list?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 2, 'You must follow k pointers from the head; there is no direct indexing.'),
      Q('Trees and Heaps', 'Which traversal of a binary search tree outputs keys in sorted order?', ['Pre-order', 'In-order', 'Post-order', 'Level-order'], 1, 'In-order visits left subtree, root, then right subtree, which is ascending order in a BST.'),
      Q('Trees and Heaps', 'In an array-based heap, where are the children of index i?', ['i − 1 and i + 1', '2i + 1 and 2i + 2', 'i / 2 and i / 3', '3i and 3i + 1'], 1, 'A complete binary tree stored level by level puts children at 2i + 1 and 2i + 2 (zero-based).'),
      Q('Graphs and Traversal', 'Which algorithm finds the shortest path in an unweighted graph?', ['DFS', 'BFS', 'Kruskal', 'Topological sort'], 1, 'BFS explores in order of distance, so the first time it reaches a node is via a shortest path.'),
      Q('Graphs and Traversal', 'Why can’t Dijkstra’s algorithm be used with negative edge weights?', ['It is too slow', 'It assumes a finalised node can never get a shorter path later', 'It only works on trees', 'It needs an adjacency matrix'], 1, 'Negative edges can reduce a distance after a node is finalised; Bellman–Ford handles them.'),
      Q('Sorting, Searching and Dynamic Programming', 'What is quick sort’s worst-case time complexity?', ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'], 2, 'Consistently bad pivots create unbalanced partitions and O(n²) time.'),
      Q('Sorting, Searching and Dynamic Programming', 'Which two properties make a problem suitable for dynamic programming?', ['Sorted input and small n', 'Overlapping subproblems and optimal substructure', 'Greedy choice and recursion', 'Graphs and cycles'], 1, 'DP reuses solutions of repeated subproblems that combine into an optimal answer.'),
    ]),

  course('object-oriented-programming-in-java', 'Object-Oriented Programming in Java', 'Programming', 'Beginner', 32,
    'Model real problems with classes and objects in Java, from the four OOP pillars to collections and exceptions.',
    ['java', 'oop', 'classes', 'inheritance', 'polymorphism'],
    [
      M('Classes and Objects', 25, 'Defining classes, creating objects, constructors and the this keyword.', `
        A class is a blueprint that defines the state (fields) and behaviour (methods) of a kind of object. An object is one instance created from it.

        public class Student {
            private String name;
            private int marks;
            public Student(String name, int marks) {
                this.name = name;
                this.marks = marks;
            }
            public boolean hasPassed() { return marks >= 40; }
        }
        Student s = new Student("Asha", 82);

        - A constructor has the class name and no return type and runs when new creates the object. If you write no constructor, Java supplies a default no-argument one.
        - this refers to the current object and separates a field from a parameter with the same name.
        - Constructor overloading provides several constructors with different parameter lists.
        - static members belong to the class rather than to any object, for example a counter of how many students exist. Static methods cannot use this.

        Objects live on the heap and variables hold references to them. Assigning one reference to another (Student t = s;) copies the reference, so both names point to the same object. The garbage collector frees objects that are no longer reachable.`),
      M('Encapsulation and Abstraction', 25, 'Access modifiers, getters and setters, abstract classes and interfaces.', `
        Encapsulation keeps an object's data private and exposes only controlled operations. It protects invariants (rules that must always hold) and lets the internals change without breaking callers.

        Java access modifiers:
        - private: visible only inside the class.
        - no modifier (package-private): visible within the same package.
        - protected: the package plus subclasses.
        - public: visible everywhere.

        A setter can validate input, for example rejecting negative marks, which a public field cannot do.

        Abstraction exposes what an object does and hides how. Java offers two tools:
        - An abstract class may contain fields, constructors, concrete methods and abstract methods without bodies. It cannot be instantiated, and a class can extend only one.
        - An interface defines a contract of methods. Since Java 8, interfaces may also contain default and static methods. A class can implement many interfaces, which is how Java achieves multiple inheritance of type.

        Use an interface for a capability shared by unrelated classes (Comparable, Runnable) and an abstract class for closely related classes that share code. Programming to interfaces, as in List<String> names = new ArrayList<>();, makes it easy to swap implementations later.`),
      M('Inheritance and Polymorphism', 30, 'Extending classes, overriding, dynamic dispatch and overloading.', `
        Inheritance lets a subclass reuse and extend a superclass: class Car extends Vehicle. The subclass inherits non-private members and can add new ones. Java supports single inheritance of classes; every class ultimately extends Object.

        - super(...) calls the superclass constructor and must be the first statement in a constructor.
        - super.method() calls the superclass's version of an overridden method.

        Polymorphism means one interface, many forms.
        - Method overriding (run-time polymorphism): a subclass provides its own version of an inherited method with the same signature. With Vehicle v = new Car();, v.start() runs Car's start(), because Java selects the method by the actual object type at run time (dynamic dispatch). Use @Override so the compiler checks the signature.
        - Method overloading (compile-time polymorphism): several methods share a name but differ in parameter lists; the compiler picks one from the argument types.

        final prevents change: a final class cannot be extended, a final method cannot be overridden and a final variable cannot be reassigned.

        Prefer composition ("has-a") over inheritance ("is-a") when the relationship is not a genuine is-a. Deep inheritance hierarchies become fragile, because a change in a base class ripples into every subclass.`),
      M('Exception Handling', 25, 'Checked and unchecked exceptions, try-catch-finally and custom exceptions.', `
        Exceptions signal that something went wrong and separate error handling from normal logic.

        The hierarchy starts at Throwable, which has two branches:
        - Error: serious problems the application should not try to handle, such as OutOfMemoryError.
        - Exception: conditions a program might handle.
          - Checked exceptions (such as IOException) must be caught or declared with throws, and the compiler enforces it.
          - Unchecked exceptions extend RuntimeException (such as NullPointerException, ArrayIndexOutOfBoundsException and IllegalArgumentException). They usually indicate programming bugs and need not be declared.

        try {
            int[] a = new int[3];
            a[5] = 1;
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Bad index: " + e.getMessage());
        } finally {
            System.out.println("Always runs");
        }

        Catch blocks are checked in order, so put specific exceptions before general ones. finally runs whether or not an exception occurred and suits clean-up. Better still, try-with-resources (try (var reader = new BufferedReader(...))) closes resources automatically.

        Create custom exceptions by extending Exception or RuntimeException, with a clear message. Never swallow exceptions with an empty catch block; at minimum, log them.`),
      M('Collections and Generics', 30, 'Lists, sets, maps, generics and choosing the right collection.', `
        The Java Collections Framework provides ready-made data structures behind common interfaces.

        - List keeps order and allows duplicates. ArrayList gives O(1) random access; LinkedList gives cheap insertion at the ends.
        - Set forbids duplicates. HashSet is the fastest, LinkedHashSet keeps insertion order and TreeSet keeps elements sorted.
        - Map stores key–value pairs. HashMap gives average O(1) get and put, LinkedHashMap keeps insertion order and TreeMap sorts by key.
        - Queue and Deque model FIFO and double-ended queues; PriorityQueue is a heap.

        HashMap and HashSet rely on hashCode() and equals(). If you override equals in your own class, you must override hashCode consistently, or equal objects may land in different buckets and become impossible to find.

        Generics add compile-time type safety: List<String> names = new ArrayList<>(); rejects a non-String at compile time and removes casts. Generics work only with reference types, so primitives are autoboxed (int becomes Integer).

        Iterate with the enhanced for loop or streams: names.stream().filter(n -> n.startsWith("A")).toList(). Modifying a collection while looping over it with a for-each loop throws ConcurrentModificationException; use an Iterator's remove() or removeIf instead.`),
    ],
    [
      Q('Classes and Objects', 'What does the keyword this refer to inside a constructor?', ['The class itself', 'The current object being created', 'The superclass', 'A static variable'], 1, 'this is a reference to the current instance, often used to separate fields from parameters.'),
      Q('Classes and Objects', 'After Student t = s;, how many Student objects exist?', ['Two', 'One, referenced by both s and t', 'Zero', 'It does not compile'], 1, 'Assignment copies the reference, not the object, so both variables point to one object.'),
      Q('Encapsulation and Abstraction', 'Which access modifier limits a field to its own class?', ['public', 'protected', 'private', 'package-private'], 2, 'private members are visible only within the declaring class.'),
      Q('Encapsulation and Abstraction', 'How many interfaces can a Java class implement?', ['Only one', 'At most two', 'Any number', 'None if it extends a class'], 2, 'A class can implement many interfaces but extend only one class.'),
      Q('Inheritance and Polymorphism', 'With Vehicle v = new Car(); which start() runs for v.start() if Car overrides it?', ['Vehicle’s start()', 'Car’s start()', 'Both', 'It does not compile'], 1, 'Dynamic dispatch selects the overriding method of the actual object type at run time.'),
      Q('Inheritance and Polymorphism', 'Method overloading is an example of…', ['Run-time polymorphism', 'Compile-time polymorphism', 'Encapsulation', 'Inheritance'], 1, 'The compiler chooses among overloaded methods based on argument types.'),
      Q('Exception Handling', 'Which of these is a checked exception?', ['NullPointerException', 'IOException', 'ArithmeticException', 'IllegalArgumentException'], 1, 'IOException must be caught or declared; the others extend RuntimeException.'),
      Q('Exception Handling', 'When does a finally block run?', ['Only when an exception occurs', 'Only when no exception occurs', 'Whether or not an exception occurs', 'Never inside methods'], 2, 'finally always runs after try/catch, making it suitable for clean-up.'),
      Q('Collections and Generics', 'Which collection keeps keys sorted?', ['HashMap', 'LinkedHashMap', 'TreeMap', 'ArrayList'], 2, 'TreeMap is a red–black tree ordered by key.'),
      Q('Collections and Generics', 'If you override equals() in a class used as a HashMap key, you must also override…', ['toString()', 'hashCode()', 'compareTo()', 'clone()'], 1, 'Equal objects must have equal hash codes, or lookups will fail.'),
    ]),

  course('database-management-systems', 'Database Management Systems', 'Databases', 'Intermediate', 34,
    'Design relational databases, write SQL, normalise schemas and understand transactions, indexing and NoSQL.',
    ['dbms', 'sql', 'normalization', 'transactions', 'indexing'],
    [
      M('The Relational Model and ER Design', 25, 'Tables, keys and entity–relationship modelling.', `
        A database management system (DBMS) stores, retrieves and protects data for many users at once. The relational model organises data into tables (relations) of rows (tuples) and columns (attributes).

        Keys identify rows and link tables:
        - A super key is any set of columns that uniquely identifies a row.
        - A candidate key is a minimal super key; the one chosen as the main identifier is the primary key, which cannot be NULL.
        - A foreign key in one table refers to the primary key of another, enforcing referential integrity: you cannot record an enrolment for a student who does not exist.

        Entity–relationship (ER) diagrams model a domain before building tables. Entities (Student, Course) become tables; attributes become columns; relationships connect entities with a cardinality:
        - one-to-one, such as a person and a passport;
        - one-to-many, such as a department and its students, implemented with a foreign key on the "many" side;
        - many-to-many, such as students and courses, implemented with a junction table (Enrolment) holding both foreign keys plus attributes like the grade.

        A weak entity, such as an installment of a loan, cannot be identified without its owner entity and uses the owner's key as part of its own.`),
      M('SQL Queries', 30, 'SELECT, filtering, joins, grouping and subqueries.', `
        SQL is the standard language for relational databases. A query's clauses are written in one order but evaluated in another: FROM and JOIN, then WHERE, GROUP BY, HAVING, SELECT and finally ORDER BY.

        SELECT d.name, COUNT(*) AS students, AVG(s.cgpa) AS avg_cgpa
        FROM students s
        JOIN departments d ON d.id = s.dept_id
        WHERE s.year = 3
        GROUP BY d.name
        HAVING COUNT(*) > 20
        ORDER BY avg_cgpa DESC;

        - WHERE filters rows before grouping; HAVING filters groups after aggregation, which is why aggregate conditions go in HAVING.
        - INNER JOIN keeps matching rows only; LEFT JOIN keeps every left row and fills NULLs for missing matches. A LEFT JOIN with WHERE right.id IS NULL finds rows with no match, such as students not enrolled in any course.
        - Aggregates (COUNT, SUM, AVG, MIN, MAX) ignore NULLs, except COUNT(*), which counts rows.
        - Subqueries nest queries: WHERE cgpa > (SELECT AVG(cgpa) FROM students).
        - Window functions such as RANK() OVER (PARTITION BY dept_id ORDER BY cgpa DESC) rank rows within groups without collapsing them.

        DDL (CREATE, ALTER, DROP) defines structure; DML (INSERT, UPDATE, DELETE) changes data; DCL (GRANT, REVOKE) controls access.`),
      M('Normalisation', 30, 'Functional dependencies and normal forms from 1NF to BCNF.', `
        Normalisation organises tables to remove redundancy and the anomalies it causes:
        - Update anomaly: the same fact is stored in many rows, and changing one copy leaves the data inconsistent.
        - Insertion anomaly: you cannot record a new department until it has a student.
        - Deletion anomaly: deleting the last student of a course also deletes the only record of the course.

        A functional dependency X → Y means the value of X determines the value of Y, for example roll_no → name.

        The normal forms build on each other:
        - 1NF: every column holds atomic values, with no repeating groups or lists in a cell.
        - 2NF: 1NF and no partial dependency, so no non-key column depends on only part of a composite key. In Enrolment(roll_no, course_id, student_name), student_name depends only on roll_no and must move to a Student table.
        - 3NF: 2NF and no transitive dependency, so non-key columns depend only on the key. If roll_no → dept_id and dept_id → dept_name, dept_name moves to a Department table.
        - BCNF: for every non-trivial dependency X → Y, X is a super key. It is a stricter form of 3NF.

        Higher normal forms reduce redundancy but need more joins. Read-heavy reporting systems sometimes denormalise deliberately for speed.`),
      M('Transactions and Concurrency', 30, 'ACID properties, isolation levels and locking.', `
        A transaction is a group of operations that must succeed or fail as one unit, such as transferring money: debit one account and credit another.

        Transactions guarantee the ACID properties:
        - Atomicity: all operations happen or none do; a failure triggers a rollback.
        - Consistency: the database moves from one valid state to another, respecting constraints.
        - Isolation: concurrent transactions do not see each other's partial work.
        - Durability: once committed, changes survive crashes, thanks to write-ahead logging.

        Without proper isolation, concurrent transactions cause anomalies:
        - Dirty read: reading data another transaction has not yet committed.
        - Non-repeatable read: reading the same row twice and getting different values.
        - Phantom read: re-running a query and finding new rows.
        - Lost update: two transactions overwrite each other's changes.

        SQL isolation levels trade safety for concurrency: READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ and SERIALIZABLE, the strictest.

        Two-phase locking (2PL) guarantees serialisability: a transaction acquires all its locks before releasing any. Shared locks allow concurrent reads; exclusive locks are needed to write. Deadlocks, where two transactions each wait for the other's lock, are detected with a wait-for graph and resolved by aborting one transaction.`),
      M('Indexing and NoSQL Databases', 25, 'B+ tree and hash indexes, query performance and non-relational models.', `
        Without an index, finding rows means scanning the whole table. An index is an extra structure that maps column values to row locations.

        - B+ tree indexes keep keys sorted in a balanced tree whose leaves are linked, so they support equality searches, range queries (BETWEEN, <, >) and ORDER BY in O(log n). They are the default in most relational databases.
        - Hash indexes give very fast equality lookups but cannot answer range queries.
        - A clustered index determines the physical order of rows, so a table has at most one; non-clustered indexes are separate structures that point to rows.
        - A composite index on (dept_id, year) helps queries that filter on dept_id, or on dept_id and year, but not on year alone (the leftmost-prefix rule).

        Indexes speed up reads but slow down writes and use storage, because every insert or update must also update each index. Use EXPLAIN to see whether a query uses an index.

        NoSQL databases relax the relational model for scale or flexibility:
        - Document stores (MongoDB) keep JSON-like documents with flexible schemas.
        - Key–value stores (Redis) offer very fast lookups.
        - Column-family stores (Cassandra) handle huge write volumes.
        - Graph databases (Neo4j) model relationships directly.

        The CAP theorem says a distributed system facing a network partition must choose between consistency and availability.`),
    ],
    [
      Q('The Relational Model and ER Design', 'How is a many-to-many relationship between students and courses implemented?', ['A foreign key in Student', 'A junction table with both foreign keys', 'A single combined table', 'An index'], 1, 'A junction table such as Enrolment links the two entities and can hold relationship attributes.'),
      Q('The Relational Model and ER Design', 'What does a foreign key enforce?', ['Unique values', 'Referential integrity between tables', 'Faster queries', 'Encryption'], 1, 'A foreign key must match an existing primary key in the referenced table (or be NULL).'),
      Q('SQL Queries', 'Where must a condition on an aggregate such as COUNT(*) > 20 be written?', ['WHERE', 'HAVING', 'ORDER BY', 'FROM'], 1, 'WHERE runs before grouping; HAVING filters the grouped results.'),
      Q('SQL Queries', 'Which query finds students with no enrolment?', ['INNER JOIN enrolments', 'LEFT JOIN enrolments with WHERE enrolments.id IS NULL', 'CROSS JOIN enrolments', 'GROUP BY student'], 1, 'A left join keeps all students; those with no match have NULL in the enrolment columns.'),
      Q('Normalisation', 'A table has a non-key column that depends on only part of a composite key. It violates…', ['1NF', '2NF', '3NF but not 2NF', 'BCNF only'], 1, 'Partial dependency on part of a composite key violates second normal form.'),
      Q('Normalisation', 'If roll_no → dept_id and dept_id → dept_name, storing dept_name with roll_no violates…', ['1NF', '2NF', '3NF', 'No normal form'], 2, 'dept_name depends transitively on the key through dept_id, violating 3NF.'),
      Q('Transactions and Concurrency', 'Which ACID property ensures committed data survives a power failure?', ['Atomicity', 'Consistency', 'Isolation', 'Durability'], 3, 'Durability, usually through write-ahead logs, keeps committed changes after a crash.'),
      Q('Transactions and Concurrency', 'Reading data that another transaction has not yet committed is called a…', ['Phantom read', 'Dirty read', 'Lost update', 'Deadlock'], 1, 'A dirty read sees uncommitted changes that might later be rolled back.'),
      Q('Indexing and NoSQL Databases', 'Which index type supports range queries such as BETWEEN?', ['Hash index', 'B+ tree index', 'Bitmap only', 'No index can'], 1, 'B+ trees keep keys sorted with linked leaves, so ranges can be scanned efficiently.'),
      Q('Indexing and NoSQL Databases', 'A composite index on (dept_id, year) does NOT help a query that filters on…', ['dept_id only', 'dept_id and year', 'year only', 'dept_id = 5 AND year = 3'], 2, 'By the leftmost-prefix rule, the index cannot be used for year alone.'),
    ]),

  course('operating-systems', 'Operating Systems', 'Systems', 'Intermediate', 34,
    'Understand how an OS manages processes, CPU scheduling, synchronisation, memory and storage.',
    ['operating systems', 'processes', 'scheduling', 'deadlock', 'memory management'],
    [
      M('Processes and Threads', 25, 'Process states, the PCB, context switching and threads.', `
        An operating system manages hardware and provides services to programs. Its central abstraction is the process: a program in execution, with its own address space, open files and CPU state.

        A process moves between states: new, ready (waiting for the CPU), running, waiting (blocked on I/O or an event) and terminated. The OS stores each process's information (ID, state, registers, program counter, memory maps and open files) in a Process Control Block (PCB).

        A context switch saves the running process's state into its PCB and loads another's. It is pure overhead, so switching too often wastes CPU time.

        A thread is a unit of execution within a process. Threads of the same process share code, data and open files, but each has its own registers, program counter and stack. Threads are cheaper to create and switch between than processes, and they make it easy to share data, which is also why they need careful synchronisation.

        Processes are created with system calls such as fork() on Unix, which creates a copy of the parent, often followed by exec() to load a new program. A zombie process has finished but its parent has not yet collected its exit status; an orphan's parent has already exited.`),
      M('CPU Scheduling', 30, 'FCFS, SJF, priority and round-robin scheduling with their trade-offs.', `
        The CPU scheduler picks which ready process runs next. Scheduling can be non-preemptive (a process runs until it blocks or finishes) or preemptive (the OS can interrupt it).

        Metrics:
        - Turnaround time = completion time − arrival time.
        - Waiting time = turnaround time − burst time.
        - Response time = first run − arrival.
        - Throughput is processes completed per unit time.

        Algorithms:
        - First-Come, First-Served (FCFS) is simple but suffers the convoy effect: short jobs wait behind one long job.
        - Shortest Job First (SJF) gives the minimum average waiting time, but needs burst lengths in advance and can starve long jobs. Its preemptive version is Shortest Remaining Time First.
        - Priority scheduling runs the highest-priority job first; starvation of low-priority jobs is fixed with aging, which raises the priority of jobs that wait a long time.
        - Round Robin gives each process a fixed time quantum in turn. A very large quantum behaves like FCFS; a very small one wastes time on context switches. It gives good response times for interactive systems.
        - Multilevel feedback queues move jobs between queues based on their behaviour, favouring short and interactive jobs.

        Example: bursts of 24, 3 and 3 ms in FCFS order give waits of 0, 24 and 27 (average 17 ms); SJF order gives 0, 3 and 6 (average 3 ms).`),
      M('Synchronisation and Deadlocks', 30, 'Race conditions, critical sections, semaphores and the deadlock conditions.', `
        When threads share data, the result can depend on timing: a race condition. Incrementing a shared counter is really a read, an add and a write, and two threads interleaving those steps can lose an update.

        The code that touches shared data is a critical section. A correct solution provides mutual exclusion (one thread inside at a time), progress (no needless blocking) and bounded waiting (no starvation).

        Tools:
        - A mutex lock is acquired before the critical section and released after it.
        - A semaphore is an integer with atomic wait (P) and signal (V) operations. A binary semaphore works like a mutex; a counting semaphore controls access to n identical resources, as in the producer–consumer (bounded buffer) problem.
        - Monitors and condition variables bundle the lock with the conditions that threads wait on.

        A deadlock occurs when processes each wait for resources held by others. It requires all four Coffman conditions: mutual exclusion, hold and wait, no preemption, and circular wait.

        Handle deadlocks by:
        - Prevention: break one condition, for example always acquiring locks in a fixed global order to prevent circular wait.
        - Avoidance: the Banker's algorithm grants a request only if the system stays in a safe state.
        - Detection and recovery: find cycles in the wait-for graph, then abort or roll back a process.`),
      M('Memory Management and Virtual Memory', 30, 'Paging, page tables, the TLB, page replacement and thrashing.', `
        Memory management gives each process its own protected address space and uses physical RAM efficiently.

        Contiguous allocation suffers from external fragmentation: enough total free memory exists, but not in one piece. Paging solves this by splitting logical memory into fixed-size pages and physical memory into frames of the same size, typically 4 KB. A page table maps page numbers to frame numbers, so a process's pages can sit anywhere in RAM. Paging has no external fragmentation, only a little internal fragmentation in each process's last page.

        Every memory access would need an extra page-table lookup, so the CPU caches recent translations in the Translation Lookaside Buffer (TLB). A high TLB hit ratio keeps translation nearly free.

        Virtual memory lets a process use more memory than is physically present. With demand paging, a page is loaded only when first used; touching a page that is not in RAM triggers a page fault, and the OS loads it from disk.

        When RAM is full, a page replacement algorithm chooses a victim:
        - FIFO is simple but can suffer Belady's anomaly, where more frames cause more faults.
        - Optimal replaces the page used furthest in the future; it is the ideal but cannot be implemented.
        - LRU replaces the least recently used page and approximates optimal well.

        Thrashing happens when processes spend more time paging than computing, because their working sets do not fit in memory.`),
      M('File Systems and Disk Scheduling', 25, 'Files, directories, allocation methods and disk access scheduling.', `
        A file system organises persistent data into files and directories and records metadata such as size, owner, permissions and timestamps. In Unix-like systems this metadata lives in an inode, and a directory is simply a table mapping names to inode numbers.

        File allocation methods:
        - Contiguous allocation stores a file in consecutive blocks. Reads are fast, but external fragmentation appears and files are hard to grow.
        - Linked allocation chains blocks with pointers. There is no fragmentation, but random access is slow. The FAT file system keeps the chain in a separate table.
        - Indexed allocation keeps all of a file's block addresses in an index block, which supports fast random access; Unix inodes use direct, single indirect, double indirect and triple indirect pointers.

        Free space is tracked with bitmaps or free lists. Journaling file systems such as ext4 and NTFS record intended changes in a log first, so the disk can be repaired quickly after a crash.

        On hard disks, seek time dominates, so the OS orders requests:
        - FCFS serves requests in arrival order.
        - SSTF picks the nearest request but can starve distant ones.
        - SCAN (the elevator algorithm) sweeps across the disk and back; C-SCAN returns to the start after each sweep for more uniform waits.

        SSDs have no moving head, so seek ordering matters far less there.`),
    ],
    [
      Q('Processes and Threads', 'What do threads of the same process share?', ['Stack and registers', 'Code, data and open files', 'Program counter', 'Nothing'], 1, 'Threads share the process’s address space and resources but keep their own stack and registers.'),
      Q('Processes and Threads', 'A process that has finished but whose parent has not read its exit status is a…', ['Orphan process', 'Zombie process', 'Daemon', 'Thread'], 1, 'A zombie keeps its PCB entry until the parent calls wait().'),
      Q('CPU Scheduling', 'Which algorithm gives the minimum average waiting time when burst times are known?', ['FCFS', 'Round Robin', 'Shortest Job First', 'Priority'], 2, 'Running shorter jobs first minimises the total waiting time.'),
      Q('CPU Scheduling', 'What happens if the Round Robin time quantum is made very large?', ['It becomes SJF', 'It behaves like FCFS', 'Context switches increase', 'Starvation occurs'], 1, 'With a huge quantum every process finishes in one turn, which is FCFS order.'),
      Q('Synchronisation and Deadlocks', 'Which is NOT one of the four necessary conditions for deadlock?', ['Mutual exclusion', 'Hold and wait', 'Preemption', 'Circular wait'], 2, 'The condition is NO preemption; allowing preemption breaks deadlock.'),
      Q('Synchronisation and Deadlocks', 'Always acquiring locks in a fixed global order prevents which condition?', ['Mutual exclusion', 'Hold and wait', 'No preemption', 'Circular wait'], 3, 'A global ordering makes a cycle of waits impossible.'),
      Q('Memory Management and Virtual Memory', 'What does the TLB cache?', ['Disk blocks', 'Recent page-to-frame translations', 'Process control blocks', 'File names'], 1, 'The TLB stores recent page-table entries to avoid extra memory accesses.'),
      Q('Memory Management and Virtual Memory', 'Belady’s anomaly, where more frames cause more page faults, can occur with…', ['LRU', 'Optimal', 'FIFO', 'All algorithms'], 2, 'FIFO is not a stack algorithm and can show Belady’s anomaly.'),
      Q('File Systems and Disk Scheduling', 'In Unix file systems, where is a file’s metadata stored?', ['In the directory entry', 'In an inode', 'At the end of the file', 'In the page table'], 1, 'The inode holds permissions, size, timestamps and block pointers; directories map names to inodes.'),
      Q('File Systems and Disk Scheduling', 'Which disk scheduling algorithm is called the elevator algorithm?', ['FCFS', 'SSTF', 'SCAN', 'LOOK-ahead'], 2, 'SCAN sweeps across the disk in one direction and then back, like a lift.'),
    ]),

  course('computer-networks', 'Computer Networks', 'Networking', 'Intermediate', 32,
    'Learn how data moves across networks: layered models, IP addressing, routing, TCP/UDP and application protocols.',
    ['networking', 'tcp/ip', 'osi', 'routing', 'http'],
    [
      M('Network Models: OSI and TCP/IP', 25, 'Layered architectures and what each layer is responsible for.', `
        Networks are built in layers so each layer solves one problem and relies on the layer below.

        The OSI model has seven layers:
        1. Physical: bits as signals on cables, fibre or radio.
        2. Data link: frames between directly connected devices, MAC addresses and error detection (Ethernet, Wi-Fi). Switches work here.
        3. Network: logical addressing and routing between networks (IP). Routers work here.
        4. Transport: end-to-end delivery between processes, using port numbers (TCP, UDP).
        5. Session: setting up and managing conversations.
        6. Presentation: data formats, encryption and compression.
        7. Application: services used by programs (HTTP, DNS, SMTP).

        The TCP/IP model used on the internet merges these into four layers: link, internet, transport and application.

        Encapsulation: as data moves down the stack, each layer adds its own header. The data units are named segments at the transport layer, packets at the network layer and frames at the data link layer. The receiver strips the headers in reverse order.

        A useful memory aid for the OSI order from layer 1 to 7 is "Please Do Not Throw Sausage Pizza Away". Understanding the layers also structures troubleshooting: check the cable before blaming DNS.`),
      M('IP Addressing and Subnetting', 30, 'IPv4 addresses, CIDR, subnet masks, private ranges and IPv6.', `
        An IPv4 address is 32 bits, written as four decimal octets such as 192.168.10.25. It has a network part and a host part, and the subnet mask or CIDR prefix says where the split is.

        - /24 (mask 255.255.255.0) leaves 8 host bits: 2⁸ = 256 addresses, of which 254 are usable, because the all-zeros host part is the network address and the all-ones host part is the broadcast address.
        - In general, a /n network has 2^(32 − n) − 2 usable hosts. A /26 has 64 addresses and 62 usable hosts.

        Subnetting borrows host bits to split one network into smaller ones. Splitting 192.168.1.0/24 into four /26 subnets gives the networks .0, .64, .128 and .192.

        Private address ranges, which are not routed on the public internet, are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Network Address Translation (NAT) lets many private devices share one public IPv4 address, which has stretched the limited IPv4 space.

        IPv6 uses 128-bit addresses written in hexadecimal groups, such as 2001:db8::1, where :: compresses consecutive zero groups. Its vast address space removes the need for NAT, and it supports stateless address autoconfiguration.

        DHCP assigns addresses automatically, and ARP maps an IP address to a MAC address on the local network.`),
      M('Routing and Switching', 25, 'How switches forward frames and routers choose paths.', `
        Switches and routers both forward traffic, at different layers.

        A switch works at layer 2. It learns which MAC address lives on which port by reading the source address of incoming frames and stores this in its MAC address table. Frames to a known address go only to that port; frames to an unknown address are flooded to all ports. VLANs split one physical switch into separate logical networks, and the Spanning Tree Protocol disables redundant links to prevent loops.

        A router works at layer 3 and connects different networks. For each packet it looks up the destination in its routing table and chooses the entry with the longest prefix match, the most specific route. A default route (0.0.0.0/0) catches everything else.

        Routes are static (configured by hand) or dynamic (learned from routing protocols):
        - Distance-vector protocols such as RIP share routing tables with neighbours and use hop count. They are simple but converge slowly and can suffer count-to-infinity problems.
        - Link-state protocols such as OSPF flood the full topology so every router runs Dijkstra's shortest-path algorithm. They converge quickly.
        - BGP is the path-vector protocol that routes traffic between autonomous systems, such as ISPs, across the internet.

        Each router decrements the packet's TTL field, which stops packets from looping forever.`),
      M('Transport Layer: TCP and UDP', 30, 'Ports, reliability, the three-way handshake, flow and congestion control.', `
        The transport layer delivers data between processes, identified by port numbers. Well-known ports include 80 (HTTP), 443 (HTTPS), 22 (SSH), 53 (DNS) and 25 (SMTP).

        TCP is connection-oriented and reliable:
        - A three-way handshake opens the connection: SYN, SYN-ACK, ACK.
        - Sequence numbers and acknowledgements make data arrive in order and complete; lost segments are retransmitted after a timeout or after duplicate ACKs.
        - Flow control uses the receiver's advertised window so a fast sender cannot overwhelm a slow receiver.
        - Congestion control protects the network. Slow start grows the congestion window exponentially, then congestion avoidance grows it linearly; on packet loss the window is cut (additive increase, multiplicative decrease).
        - Connections close with a FIN exchange.

        UDP is connectionless: no handshake, no retransmission and no ordering, just a small 8-byte header and a checksum. That low overhead suits real-time applications that prefer a late packet to be skipped rather than waited for, such as video calls, online games and live streaming, as well as short request–response exchanges such as DNS lookups.

        QUIC, which underlies HTTP/3, builds reliable, encrypted streams on top of UDP to cut connection set-up time and avoid head-of-line blocking.`),
      M('Application Layer Protocols', 25, 'DNS, HTTP and HTTPS, email and how a web page loads.', `
        Application protocols are what users actually experience.

        DNS translates names such as www.example.com into IP addresses. A resolver queries the root servers, then the top-level domain (.com) servers, then the authoritative server for the domain, and caches answers for their TTL. Record types include A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail server) and NS (name server).

        HTTP is a request–response protocol. A request has a method (GET to read, POST to create, PUT or PATCH to update, DELETE to remove), a path, headers and an optional body. Responses carry status codes: 2xx success (200 OK, 201 Created), 3xx redirection, 4xx client errors (400, 401 Unauthorized, 403 Forbidden, 404 Not Found) and 5xx server errors. HTTP is stateless, so cookies or tokens carry session state.

        HTTPS runs HTTP over TLS, which authenticates the server with a certificate and encrypts traffic. HTTP/2 multiplexes many requests over one connection, and HTTP/3 runs over QUIC.

        Email uses SMTP to send messages between servers, and IMAP or POP3 to read them.

        Loading a page in a browser combines all of this: a DNS lookup, a TCP (or QUIC) connection, a TLS handshake, an HTTP request and the rendering of the response.`),
    ],
    [
      Q('Network Models: OSI and TCP/IP', 'At which OSI layer do routers operate?', ['Data link', 'Network', 'Transport', 'Session'], 1, 'Routers forward packets between networks using IP addresses, at layer 3.'),
      Q('Network Models: OSI and TCP/IP', 'What is the data unit called at the transport layer?', ['Frame', 'Packet', 'Segment', 'Bit'], 2, 'Transport adds TCP/UDP headers to form segments (datagrams for UDP).'),
      Q('IP Addressing and Subnetting', 'How many usable host addresses does a /26 subnet have?', ['64', '62', '30', '126'], 1, '2^(32−26) = 64 addresses, minus the network and broadcast addresses gives 62.'),
      Q('IP Addressing and Subnetting', 'Which of these is a private IPv4 address?', ['8.8.8.8', '172.20.5.1', '142.250.1.1', '200.10.0.1'], 1, '172.16.0.0/12 (172.16–172.31) is a private range.'),
      Q('Routing and Switching', 'When a router has several matching routes, which does it choose?', ['The first one entered', 'The longest prefix match', 'The default route', 'A random one'], 1, 'The most specific route (longest prefix) wins.'),
      Q('Routing and Switching', 'Which routing protocol builds a full topology map and runs Dijkstra’s algorithm?', ['RIP', 'OSPF', 'BGP', 'ARP'], 1, 'OSPF is a link-state protocol; every router computes shortest paths from the full map.'),
      Q('Transport Layer: TCP and UDP', 'What is the correct order of the TCP three-way handshake?', ['SYN, ACK, SYN-ACK', 'SYN, SYN-ACK, ACK', 'ACK, SYN, FIN', 'SYN-ACK, SYN, ACK'], 1, 'The client sends SYN, the server replies SYN-ACK, and the client confirms with ACK.'),
      Q('Transport Layer: TCP and UDP', 'Why do video calls typically use UDP?', ['It is encrypted', 'A late packet is less useful than skipping it, and UDP avoids retransmission delays', 'It guarantees delivery', 'It has larger headers'], 1, 'Real-time media prefers low latency over perfect reliability.'),
      Q('Application Layer Protocols', 'Which DNS record type identifies the mail server for a domain?', ['A', 'CNAME', 'MX', 'NS'], 2, 'MX (mail exchange) records point to the servers that receive email.'),
      Q('Application Layer Protocols', 'What does HTTP status 403 mean?', ['Not Found', 'Forbidden', 'Created', 'Server Error'], 1, '403 Forbidden: the server understood the request but refuses to allow it.'),
    ]),

  course('computer-architecture-and-organization', 'Computer Architecture & Organization', 'Hardware', 'Intermediate', 30,
    'See how a computer really works: number systems, the CPU and its instructions, pipelines, caches and I/O.',
    ['computer architecture', 'cpu', 'pipelining', 'cache', 'assembly'],
    [
      M('Data Representation', 25, 'Binary, hexadecimal, two’s complement and floating-point numbers.', `
        Computers store everything as bits. Understanding how numbers are encoded explains many bugs.

        - Binary is base 2: 1011₂ = 8 + 0 + 2 + 1 = 11. Hexadecimal is base 16 and groups four bits per digit, so 0xFF = 1111 1111 = 255. Hex is the usual way to write memory addresses and colours.
        - An n-bit unsigned integer ranges from 0 to 2ⁿ − 1, so 8 bits hold 0 to 255.

        Signed integers use two's complement. To negate a number, invert all the bits and add 1: +5 is 0000 0101, so −5 is 1111 1011. An n-bit two's complement integer ranges from −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1, so 8 bits hold −128 to 127. There is a single zero, and ordinary binary addition works for both positive and negative numbers. Adding 1 to the largest value wraps around to the most negative, which is integer overflow.

        Real numbers use IEEE 754 floating point: a sign bit, an exponent and a fraction (mantissa). Single precision uses 32 bits (8 exponent, 23 fraction); double precision uses 64 bits (11 exponent, 52 fraction). Many decimals, such as 0.1, have no exact binary form, so they are rounded, which is why money is often stored in integer paise.

        Characters are encoded as numbers too: ASCII uses 7 bits, and UTF-8 encodes all of Unicode in 1 to 4 bytes.`),
      M('CPU Organisation and Instruction Sets', 30, 'The datapath, registers, the instruction cycle and RISC versus CISC.', `
        The central processing unit (CPU) executes instructions. Its main parts are:
        - the arithmetic logic unit (ALU), which performs arithmetic and logical operations;
        - registers, the fastest storage, including the program counter (PC, the address of the next instruction), the instruction register (IR), and general-purpose registers;
        - the control unit, which decodes instructions and generates the control signals that steer data through the datapath.

        Every instruction goes through the fetch–decode–execute cycle: fetch the instruction at the PC, increment the PC, decode it, read the operands, execute, access memory if needed, and write the result back.

        An instruction set architecture (ISA) is the contract between hardware and software: the instructions, registers, data types and addressing modes. Common addressing modes are immediate (the operand is in the instruction), register, direct (the instruction holds the memory address) and indirect (the instruction points to a location holding the address).

        RISC designs such as ARM and RISC-V use simple, fixed-length instructions, many registers and a load–store model in which only loads and stores touch memory. This makes pipelining easier. CISC designs such as x86 offer complex, variable-length instructions; modern x86 chips translate them internally into RISC-like micro-operations.

        CPU time = instruction count × cycles per instruction (CPI) × clock cycle time.`),
      M('Pipelining and Hazards', 30, 'Overlapping instruction execution and the hazards that stall pipelines.', `
        Pipelining overlaps the execution of instructions, like an assembly line. A classic five-stage pipeline has instruction fetch (IF), decode (ID), execute (EX), memory access (MEM) and write-back (WB). Once the pipeline is full, ideally one instruction completes every cycle, so the speedup approaches the number of stages, although each individual instruction still takes five cycles.

        Hazards prevent the next instruction from running in the next cycle:
        - Structural hazards: two instructions need the same hardware at once, such as a single memory port. They are solved with separate instruction and data caches.
        - Data hazards: an instruction needs a result that is not ready yet. In ADD R1, R2, R3 followed by SUB R4, R1, R5, SUB needs R1 early. Forwarding (bypassing) passes the ALU result directly to the next instruction. A load followed immediately by a use of its result still needs a one-cycle stall, the load-use hazard.
        - Control hazards: after a branch, the CPU does not yet know which instruction comes next. Branch prediction guesses and flushes the pipeline on a misprediction; dynamic predictors with 2-bit saturating counters learn from each branch's history.

        Compilers help by reordering independent instructions into the slots that would otherwise stall. Superscalar processors issue several instructions per cycle, and out-of-order execution runs instructions as soon as their operands are ready.`),
      M('Memory Hierarchy and Caches', 30, 'Locality, cache organisation, mapping and average access time.', `
        Fast memory is expensive and small; large memory is slow. The memory hierarchy combines registers, L1, L2 and L3 caches, main memory (DRAM) and storage, so most accesses are served by the fast levels.

        It works because programs show locality:
        - Temporal locality: recently used data is likely to be used again soon (loop counters).
        - Spatial locality: data near recently used data is likely to be used soon (array elements), which is why caches fetch whole blocks (cache lines), typically 64 bytes.

        Cache mapping:
        - Direct-mapped: each memory block can go in exactly one cache line. It is simple and fast but suffers conflict misses.
        - Fully associative: a block can go anywhere. There are no conflict misses, but every line must be searched.
        - k-way set-associative: a block maps to one set and can use any of its k lines. This is the common compromise.

        An address is split into tag, index and offset bits. Misses are classified as compulsory (first access), capacity (the cache is too small) or conflict (blocks compete for the same set).

        Average memory access time (AMAT) = hit time + miss rate × miss penalty. With a 1 ns hit time, 5% miss rate and 100 ns penalty, AMAT = 1 + 0.05 × 100 = 6 ns.

        Write-through updates memory on every write; write-back updates it only when a modified (dirty) line is evicted.`),
      M('Input/Output and Buses', 25, 'Programmed I/O, interrupts, DMA and how components communicate.', `
        I/O devices such as keyboards, disks and network cards run far slower than the CPU, so how the CPU talks to them matters.

        - Programmed I/O (polling): the CPU repeatedly checks a device's status register until it is ready. It is simple but wastes CPU cycles.
        - Interrupt-driven I/O: the device raises an interrupt when it is ready. The CPU saves its state, runs an interrupt service routine (ISR) and then resumes. An interrupt vector table maps each interrupt to its handler, and priorities decide which interrupt is served first.
        - Direct Memory Access (DMA): a DMA controller transfers a whole block between the device and memory without the CPU, interrupting only when the transfer completes. It is essential for disks, network cards and graphics.

        Devices are addressed through memory-mapped I/O (device registers appear at memory addresses, so ordinary load and store instructions reach them) or port-mapped I/O (special IN and OUT instructions in a separate address space).

        A bus is a shared communication pathway with address lines, data lines and control lines. Bus arbitration decides which device may use it. Modern systems replace shared parallel buses with point-to-point serial links such as PCI Express, which offer much higher bandwidth.

        Performance can also be raised by parallelism: multicore CPUs, SIMD instructions that apply one operation to many data elements, and GPUs with thousands of simple cores.`),
    ],
    [
      Q('Data Representation', 'What is the range of an 8-bit two’s complement integer?', ['0 to 255', '−127 to 127', '−128 to 127', '−256 to 255'], 2, 'n-bit two’s complement covers −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1, so −128 to 127.'),
      Q('Data Representation', 'What is 0x2F in decimal?', ['32', '47', '45', '215'], 1, '2 × 16 + 15 = 47.'),
      Q('CPU Organisation and Instruction Sets', 'What does the program counter hold?', ['The current instruction', 'The address of the next instruction', 'The ALU result', 'The stack top'], 1, 'The PC holds the address of the next instruction to fetch.'),
      Q('CPU Organisation and Instruction Sets', 'In a load–store (RISC) architecture, which instructions access memory?', ['All arithmetic instructions', 'Only load and store instructions', 'Only branches', 'None'], 1, 'Arithmetic works on registers; only loads and stores touch memory.'),
      Q('Pipelining and Hazards', 'Which technique passes an ALU result straight to the next instruction to avoid a stall?', ['Branch prediction', 'Forwarding', 'Caching', 'Interrupts'], 1, 'Forwarding (bypassing) routes results back to the execute stage before write-back.'),
      Q('Pipelining and Hazards', 'A mispredicted branch is an example of a…', ['Structural hazard', 'Data hazard', 'Control hazard', 'Cache miss'], 2, 'Control hazards come from not knowing the next instruction after a branch.'),
      Q('Memory Hierarchy and Caches', 'Fetching a whole 64-byte cache line on a miss exploits…', ['Temporal locality', 'Spatial locality', 'Write-back', 'Associativity'], 1, 'Nearby data is likely to be used soon, so loading the whole block pays off.'),
      Q('Memory Hierarchy and Caches', 'Hit time 1 ns, miss rate 10%, miss penalty 50 ns. What is the AMAT?', ['5 ns', '6 ns', '51 ns', '10 ns'], 1, 'AMAT = 1 + 0.10 × 50 = 6 ns.'),
      Q('Input/Output and Buses', 'What is the main benefit of DMA?', ['Faster CPU clock', 'Block transfers happen without the CPU moving each byte', 'Larger caches', 'Fewer interrupts are ever needed'], 1, 'The DMA controller moves data itself and interrupts only when finished.'),
      Q('Input/Output and Buses', 'Repeatedly checking a device’s status register is called…', ['DMA', 'Polling (programmed I/O)', 'Interrupt chaining', 'Pipelining'], 1, 'Polling is simple but wastes CPU cycles while waiting.'),
    ]),

  course('software-engineering', 'Software Engineering', 'Software Development', 'Beginner', 26,
    'Build software the professional way: life-cycle models, requirements, design, testing and agile teamwork.',
    ['software engineering', 'sdlc', 'agile', 'uml', 'testing'],
    [
      M('Software Development Life Cycle Models', 25, 'Waterfall, V-model, iterative, spiral and agile processes.', `
        The software development life cycle (SDLC) describes the phases of building software: requirements, design, implementation, testing, deployment and maintenance. Process models arrange these phases differently.

        - Waterfall runs the phases once, in strict sequence. It is easy to manage and suits projects with stable, well-understood requirements, such as some government or embedded systems. Its weakness is late feedback: users see working software only at the end, when changes are expensive.
        - The V-model pairs each development phase with a testing phase (requirements with acceptance testing, design with integration testing), emphasising verification and validation.
        - Iterative and incremental models deliver the system in pieces, each adding features and gathering feedback.
        - The spiral model, proposed by Boehm, repeats planning, risk analysis, engineering and evaluation in loops. It suits large, high-risk projects.
        - Agile methods deliver small working increments every one to four weeks and welcome changing requirements.

        Maintenance is often the largest share of a system's lifetime cost. It includes corrective (fixing bugs), adaptive (adapting to new environments), perfective (improving features or performance) and preventive (refactoring to avoid future problems) work.

        Choose a model based on requirement stability, risk, team size and how quickly users need value.`),
      M('Requirements Engineering', 25, 'Gathering, specifying and validating what the system must do.', `
        Most failed projects fail on requirements: the team builds the wrong thing well.

        Requirements engineering has four activities:
        1. Elicitation: discovering needs through interviews, workshops, observation, surveys and studying existing systems.
        2. Analysis: resolving conflicts, prioritising and checking feasibility.
        3. Specification: writing requirements down clearly, for example in a Software Requirements Specification (SRS) document or as user stories.
        4. Validation: confirming with stakeholders that the requirements are right, through reviews and prototypes.

        There are two kinds of requirement:
        - Functional requirements state what the system does: "A registered learner can download study materials for their courses."
        - Non-functional requirements state how well it does it: performance ("pages load in under 2 seconds"), security, usability, reliability and scalability.

        Good requirements are specific, measurable, testable, unambiguous and traceable. "The system should be fast" is untestable; "95% of searches return within 1 second" is testable.

        User stories follow the template "As a <role>, I want <goal> so that <benefit>", with acceptance criteria that define done. MoSCoW prioritisation sorts features into Must, Should, Could and Won't have this time.

        A traceability matrix links each requirement to its design elements and tests, so nothing is forgotten and the impact of a change is visible.`),
      M('Software Design and UML', 30, 'Modularity, coupling and cohesion, SOLID principles and UML diagrams.', `
        Design turns requirements into a structure of components and their interactions.

        Two measures guide modular design:
        - Cohesion: how closely related the responsibilities inside a module are. Aim for high cohesion, where a module does one job well.
        - Coupling: how much modules depend on each other. Aim for low coupling, so a change in one module rarely breaks another.

        The SOLID principles of object-oriented design:
        - Single responsibility: a class should have one reason to change.
        - Open/closed: open for extension, closed for modification.
        - Liskov substitution: a subclass must be usable wherever its parent is expected.
        - Interface segregation: many small, specific interfaces beat one large one.
        - Dependency inversion: depend on abstractions, not concrete classes.

        Design patterns are reusable solutions: Singleton (one instance), Factory (creating objects without naming concrete classes), Observer (notifying subscribers of changes) and Strategy (swappable algorithms). Architectural patterns include layered architecture, MVC and microservices.

        UML (Unified Modeling Language) diagrams communicate designs:
        - Structural: class diagrams (classes, attributes, methods and relationships such as association, aggregation, composition and inheritance), component and deployment diagrams.
        - Behavioural: use case diagrams (actors and goals), sequence diagrams (messages over time), activity diagrams (workflows) and state diagrams.`),
      M('Software Testing', 30, 'Testing levels, black-box and white-box techniques, and test automation.', `
        Testing finds defects and builds confidence that the software meets its requirements. Testing shows the presence of bugs, never their absence, so it must be planned well.

        Testing levels:
        - Unit testing checks individual functions or classes in isolation, usually automated by developers.
        - Integration testing checks that modules work together, for example a service and its database.
        - System testing checks the complete system against the requirements.
        - Acceptance testing is done by users or clients to decide whether to accept the system.

        Techniques:
        - Black-box testing designs tests from the specification without looking at code. Equivalence partitioning groups inputs that should behave the same; boundary value analysis tests the edges, because bugs cluster there. For marks valid from 0 to 100, test −1, 0, 1, 99, 100 and 101.
        - White-box testing uses the code structure: statement, branch and path coverage. Cyclomatic complexity (edges − nodes + 2) gives the number of independent paths to test.

        Regression testing re-runs existing tests after a change to catch new breakage, which is why automation matters. The test pyramid recommends many fast unit tests, fewer integration tests and only a few slow end-to-end UI tests.

        Verification asks "are we building the product right?"; validation asks "are we building the right product?".`),
      M('Agile, Scrum and DevOps', 25, 'Iterative teamwork with Scrum roles, events and artefacts.', `
        The Agile Manifesto values individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan.

        Scrum is the most popular agile framework.

        Roles:
        - The Product Owner owns the product backlog and maximises the value delivered.
        - The Scrum Master coaches the team in Scrum and removes impediments.
        - The Developers, a cross-functional team, build the increment.

        Events:
        - A sprint is a fixed time box of one to four weeks that produces a usable increment.
        - Sprint planning selects backlog items and creates the sprint goal.
        - The daily scrum is a 15-minute check on progress towards the sprint goal.
        - The sprint review demonstrates the increment to stakeholders.
        - The sprint retrospective improves how the team works.

        Artefacts are the product backlog, the sprint backlog and the increment, which must meet the Definition of Done. Teams estimate with story points and track progress with burndown charts; velocity is the number of points completed per sprint.

        Kanban visualises work on a board and limits work in progress (WIP) to improve flow.

        DevOps extends agile into operations: version control, continuous integration, automated testing, continuous delivery and monitoring shorten the path from a code change to a reliable release.`),
    ],
    [
      Q('Software Development Life Cycle Models', 'Which model is best suited to a large, high-risk project needing repeated risk analysis?', ['Waterfall', 'Spiral', 'Big Bang', 'Code-and-fix'], 1, 'The spiral model is built around risk analysis in each loop.'),
      Q('Software Development Life Cycle Models', 'Updating software to run on a new operating system version is which kind of maintenance?', ['Corrective', 'Adaptive', 'Perfective', 'Preventive'], 1, 'Adaptive maintenance adapts software to a changed environment.'),
      Q('Requirements Engineering', '"95% of searches return within 1 second" is a…', ['Functional requirement', 'Non-functional requirement', 'User story', 'Design pattern'], 1, 'It describes how well the system performs, a non-functional (performance) requirement.'),
      Q('Requirements Engineering', 'In MoSCoW prioritisation, what does the "W" stand for?', ['Want', 'Won’t have this time', 'Will have', 'Workaround'], 1, 'MoSCoW = Must, Should, Could, Won’t have (this time).'),
      Q('Software Design and UML', 'Good modular design aims for…', ['High coupling, low cohesion', 'Low coupling, high cohesion', 'High coupling, high cohesion', 'Low coupling, low cohesion'], 1, 'Independent modules (low coupling) that each do one thing (high cohesion) are easiest to change.'),
      Q('Software Design and UML', 'Which UML diagram shows the order of messages between objects over time?', ['Class diagram', 'Use case diagram', 'Sequence diagram', 'Deployment diagram'], 2, 'Sequence diagrams show interactions along lifelines in time order.'),
      Q('Software Testing', 'Marks are valid from 0 to 100. Boundary value analysis would test…', ['50 only', '−1, 0, 1, 99, 100, 101', 'Random values', 'Only 0 and 100'], 1, 'Values just below, on and just above each boundary are most likely to reveal bugs.'),
      Q('Software Testing', 'Re-running existing tests after a code change is called…', ['Smoke testing', 'Regression testing', 'Acceptance testing', 'Alpha testing'], 1, 'Regression testing checks that previously working features still work.'),
      Q('Agile, Scrum and DevOps', 'Who owns and prioritises the product backlog in Scrum?', ['Scrum Master', 'Product Owner', 'Project Manager', 'The client'], 1, 'The Product Owner is accountable for the backlog and value delivered.'),
      Q('Agile, Scrum and DevOps', 'How long is the daily scrum?', ['5 minutes', '15 minutes', '1 hour', 'As long as needed'], 1, 'The daily scrum is time-boxed to 15 minutes.'),
    ]),

  course('compiler-design', 'Compiler Design', 'Theory of Computation', 'Advanced', 30,
    'Follow source code through lexing, parsing, semantic analysis, intermediate code, optimisation and code generation.',
    ['compiler', 'lexer', 'parser', 'automata', 'optimization'],
    [
      M('Phases of a Compiler', 25, 'The structure of a compiler and the difference from an interpreter.', `
        A compiler translates a program in a high-level source language into a target language, usually machine code, reporting errors along the way. An interpreter instead executes the program directly, statement by statement. Many modern systems mix both: Java compiles to bytecode, which a JVM interprets and just-in-time (JIT) compiles.

        A compiler works in phases:
        1. Lexical analysis groups characters into tokens.
        2. Syntax analysis (parsing) checks the token sequence against the grammar and builds a parse tree or abstract syntax tree (AST).
        3. Semantic analysis checks meaning: types, declarations and scope.
        4. Intermediate code generation produces a machine-independent representation such as three-address code.
        5. Code optimisation improves the intermediate code.
        6. Code generation produces target machine code, allocating registers and choosing instructions.

        The first phases form the front end (dependent on the source language) and the last phases the back end (dependent on the target machine). This split lets one front end serve many processors and one back end serve many languages, as in GCC and LLVM.

        The symbol table, shared by all phases, records each identifier's name, type, scope and memory location. Each phase also has error handling: a good compiler reports an error and recovers to find more errors in the same run.`),
      M('Lexical Analysis', 25, 'Tokens, regular expressions and finite automata.', `
        The lexical analyser, or scanner, reads the source characters and groups them into lexemes, each classified as a token such as an identifier, keyword, number, operator or punctuation. For count = count + 1; it produces id, =, id, +, num and ;. It also strips whitespace and comments and records line numbers for error messages.

        Token patterns are described with regular expressions. For example, an identifier is letter (letter | digit)*.

        Regular expressions are implemented with finite automata:
        - A nondeterministic finite automaton (NFA) can have several possible moves, including ε-moves that consume no input. Thompson's construction converts a regular expression into an NFA.
        - A deterministic finite automaton (DFA) has exactly one move per state and input symbol, so it runs fast. The subset construction converts an NFA into a DFA, which can then be minimised.

        Two rules resolve ambiguity:
        - Longest match: "count1" is one identifier, not "count" followed by "1".
        - Priority: when a lexeme matches several patterns, such as "if" matching both the keyword and the identifier pattern, the earlier rule (the keyword) wins.

        Tools such as Lex and Flex generate a scanner from a list of regular expressions and actions.`),
      M('Syntax Analysis and Parsing', 30, 'Context-free grammars, top-down and bottom-up parsing.', `
        The parser checks whether the token stream follows the language's grammar. Programming languages are described with context-free grammars (CFGs): productions such as E → E + T | T, written over terminals (tokens) and non-terminals.

        A derivation applies productions to generate a string; a parse tree shows its structure. A grammar is ambiguous if some string has two different parse trees, as with E → E + E | E * E for 2 + 3 * 4. Ambiguity is removed by rewriting the grammar to encode precedence and associativity.

        Top-down parsers build the tree from the root:
        - Recursive descent uses one function per non-terminal.
        - LL(1) parsers choose productions by looking one token ahead in a table built from FIRST and FOLLOW sets.
        - Top-down parsing cannot handle left recursion (E → E + T), which must be eliminated, and common prefixes need left factoring.

        Bottom-up parsers build the tree from the leaves using shift–reduce parsing: shift tokens onto a stack and reduce when the top of the stack matches the right side of a production.
        - The LR family (SLR, LALR and canonical LR) handles a larger class of grammars than LL.
        - Yacc and Bison generate LALR parsers.

        Conflicts in LR tables (shift–reduce or reduce–reduce) signal grammar problems that must be resolved.`),
      M('Semantic Analysis and Intermediate Code', 30, 'Type checking, syntax-directed translation and three-address code.', `
        A program can be grammatically correct and still meaningless, for example using an undeclared variable or adding a string to an array. Semantic analysis catches these errors.

        - Scope checking ensures each identifier is declared and visible where it is used, using a symbol table organised by nested scopes.
        - Type checking verifies that operators get compatible operands and that function calls match their signatures, inserting implicit conversions (coercions) such as int to float where the language allows them.

        Syntax-directed translation attaches attributes and semantic rules to grammar productions. Synthesized attributes are computed from a node's children, such as the type of an expression; inherited attributes flow from the parent and siblings, such as the declared type passed down a list of variables.

        The compiler then emits intermediate code. Three-address code uses at most one operator per instruction and temporary variables. For a = b + c * d it produces:
        t1 = c * d
        t2 = b + t1
        a = t2

        Three-address code is stored as quadruples (operator, arg1, arg2, result) or triples. Control flow becomes labels and conditional jumps.

        Static single assignment (SSA) form, in which every variable is assigned exactly once, makes many optimisations simpler and is used by LLVM and GCC.`),
      M('Code Optimisation and Generation', 30, 'Optimising intermediate code and producing machine instructions.', `
        Optimisation improves code speed or size without changing its behaviour. It works on basic blocks, which are straight-line sequences with one entry and one exit, linked into a control flow graph.

        Common optimisations:
        - Constant folding evaluates constant expressions at compile time: 2 * 3.14 becomes 6.28.
        - Constant propagation replaces variables known to hold constants.
        - Common subexpression elimination computes a repeated expression once.
        - Dead code elimination removes code whose results are never used or that can never run.
        - Loop optimisations move loop-invariant code out of loops (code motion) and replace expensive operations with cheaper ones (strength reduction, such as replacing i * 4 with repeated addition).
        - Peephole optimisation looks at a small window of instructions to remove redundant loads and stores or use cheaper instructions.

        Data-flow analysis, such as liveness analysis and reaching definitions, provides the facts these transformations rely on.

        Code generation maps intermediate code onto the target machine:
        - Instruction selection chooses machine instructions for each operation.
        - Register allocation keeps the most used values in the limited registers. It is commonly modelled as graph colouring, where variables that are live at the same time cannot share a register.
        - Instruction scheduling reorders instructions to avoid pipeline stalls.`),
    ],
    [
      Q('Phases of a Compiler', 'Which phase builds the abstract syntax tree?', ['Lexical analysis', 'Syntax analysis', 'Code generation', 'Optimisation'], 1, 'The parser checks the grammar and builds the parse tree or AST.'),
      Q('Phases of a Compiler', 'Which data structure is shared by all phases to store identifier information?', ['Parse tree', 'Symbol table', 'Stack', 'Control flow graph'], 1, 'The symbol table records names, types, scopes and locations.'),
      Q('Lexical Analysis', 'Which conversion is done with the subset construction?', ['Regex to NFA', 'NFA to DFA', 'DFA to grammar', 'Grammar to parser'], 1, 'The subset construction turns an NFA into an equivalent DFA.'),
      Q('Lexical Analysis', 'Why is "count1" read as one identifier rather than "count" and "1"?', ['Priority rule', 'Longest match rule', 'Left recursion', 'Type checking'], 1, 'The scanner takes the longest prefix that matches a token pattern.'),
      Q('Syntax Analysis and Parsing', 'Which grammar property makes recursive-descent parsing loop forever?', ['Right recursion', 'Left recursion', 'Ambiguity in tokens', 'ε-productions only'], 1, 'E → E + T calls E again before consuming input, so left recursion must be removed.'),
      Q('Syntax Analysis and Parsing', 'What kind of parser do Yacc and Bison generate?', ['LL(1)', 'Recursive descent', 'LALR', 'Earley'], 2, 'They generate LALR(1) bottom-up parsers.'),
      Q('Semantic Analysis and Intermediate Code', 'Detecting the use of an undeclared variable happens in…', ['Lexical analysis', 'Semantic analysis', 'Code generation', 'Peephole optimisation'], 1, 'Declarations and scope are checked during semantic analysis.'),
      Q('Semantic Analysis and Intermediate Code', 'How many three-address instructions are needed for a = b + c * d?', ['1', '2', '3', '4'], 2, 't1 = c * d; t2 = b + t1; a = t2 — three instructions with at most one operator each.'),
      Q('Code Optimisation and Generation', 'Replacing 2 * 3.14 with 6.28 at compile time is…', ['Dead code elimination', 'Constant folding', 'Strength reduction', 'Register allocation'], 1, 'Constant folding evaluates constant expressions during compilation.'),
      Q('Code Optimisation and Generation', 'Register allocation is commonly modelled as…', ['Sorting', 'Graph colouring', 'Binary search', 'Hashing'], 1, 'Variables live at the same time interfere and must get different registers (colours).'),
    ]),

  course('artificial-intelligence', 'Artificial Intelligence', 'Artificial Intelligence', 'Intermediate', 32,
    'Classic and modern AI: intelligent agents, search, knowledge and reasoning, uncertainty and learning.',
    ['ai', 'search', 'agents', 'reasoning', 'heuristics'],
    [
      M('Intelligent Agents', 25, 'Agents, environments, PEAS and agent types.', `
        Artificial intelligence studies how to build agents that act rationally. An agent perceives its environment through sensors and acts on it through actuators. A rational agent chooses the action expected to maximise its performance measure, given what it has perceived and what it knows.

        PEAS describes a task: Performance measure, Environment, Actuators and Sensors. For a self-driving taxi, these are safety, speed and comfort; roads, traffic and pedestrians; steering, accelerator and brake; and cameras, lidar, GPS and speedometer.

        Environments differ along several dimensions:
        - fully or partially observable;
        - deterministic or stochastic;
        - episodic (each decision is independent) or sequential;
        - static or dynamic;
        - discrete or continuous;
        - single-agent or multi-agent.

        Agent designs grow in capability:
        - Simple reflex agents act on the current percept with condition–action rules.
        - Model-based reflex agents keep an internal state of the parts of the world they cannot see.
        - Goal-based agents plan sequences of actions that reach a goal.
        - Utility-based agents compare outcomes with a utility function, which allows trade-offs such as speed versus safety.
        - Learning agents improve their behaviour from experience.

        Chess with a clock is fully observable, deterministic and sequential; taxi driving is partially observable, stochastic, dynamic and multi-agent, which is why it is so much harder.`),
      M('Uninformed and Informed Search', 30, 'BFS, DFS, uniform-cost search, heuristics and A*.', `
        Many AI problems are solved by searching a state space: an initial state, actions, a transition model, a goal test and path costs. The 8-puzzle and route finding are classic examples.

        Uninformed (blind) search uses no knowledge about where the goal is:
        - Breadth-first search expands the shallowest node first. It is complete and optimal when all steps cost the same, but uses memory exponential in depth.
        - Depth-first search expands the deepest node first. It uses little memory but is not optimal and can get lost in infinite paths.
        - Uniform-cost search expands the node with the lowest path cost g(n) and is optimal for any non-negative step costs.
        - Iterative deepening runs depth-limited DFS with increasing limits, combining BFS's completeness with DFS's small memory.

        Informed search uses a heuristic h(n), an estimate of the cost from n to the goal.
        - Greedy best-first search expands the node with the smallest h(n). It is fast but not optimal.
        - A* expands the node with the smallest f(n) = g(n) + h(n). It is optimal if h is admissible, meaning it never overestimates the true cost. For route finding, straight-line distance is admissible because no road is shorter than a straight line.

        Better heuristics (closer to the true cost while still admissible) expand fewer nodes. For the 8-puzzle, the Manhattan distance heuristic dominates the count of misplaced tiles.`),
      M('Adversarial Search and Constraint Satisfaction', 30, 'Minimax, alpha–beta pruning and constraint satisfaction problems.', `
        In games, the agent faces an opponent who works against it.

        Minimax models a two-player, zero-sum game as a tree. MAX chooses the move with the highest value and MIN the move with the lowest; leaf positions are scored by a utility function, and values are backed up the tree. Minimax plays optimally against an optimal opponent, but exploring the full tree is impossible for chess or Go, so search is cut off at a depth and positions are scored by an evaluation function, such as weighted material and mobility.

        Alpha–beta pruning skips branches that cannot affect the final decision. α is the best value MAX can guarantee so far and β the best MIN can guarantee; when α ≥ β, the remaining children of that node are pruned. With good move ordering, alpha–beta can search about twice as deep as minimax in the same time, and it always returns the same move.

        Constraint satisfaction problems (CSPs) consist of variables, domains and constraints, such as Sudoku, timetabling and map colouring. Backtracking search assigns variables one at a time and backs up on a conflict. Heuristics make it practical:
        - Minimum remaining values: choose the variable with the fewest legal values.
        - Least constraining value: try values that leave the most options for others.
        - Forward checking and arc consistency remove impossible values early.`),
      M('Knowledge Representation and Logic', 30, 'Propositional and first-order logic, inference and expert systems.', `
        Knowledge-based agents store facts and rules in a knowledge base and use inference to derive new facts.

        Propositional logic uses symbols that are true or false, connected by ¬ (not), ∧ (and), ∨ (or), → (implies) and ↔ (if and only if). An implication P → Q is false only when P is true and Q is false. A sentence is valid if it is true in every model and satisfiable if it is true in at least one.

        Inference rules derive new sentences:
        - Modus ponens: from P → Q and P, conclude Q.
        - Resolution: from (A ∨ B) and (¬B ∨ C), conclude (A ∨ C). Resolution on sentences in conjunctive normal form (CNF) is complete for refutation: to prove a query, add its negation and derive a contradiction.

        First-order logic adds objects, predicates, functions and quantifiers: ∀x Student(x) → Person(x) ("all students are persons") and ∃x Enrolled(x, AI) ("someone is enrolled in AI"). Unification finds substitutions that make expressions identical, which lets rules apply to specific facts.

        Forward chaining starts from known facts and applies rules until the goal appears (data-driven). Backward chaining starts from the goal and works back to facts (goal-driven), as Prolog does.

        Expert systems such as MYCIN encode specialist knowledge as if–then rules, with an inference engine and an explanation facility.`),
      M('Reasoning Under Uncertainty and Learning', 30, 'Probability, Bayesian networks and learning from data.', `
        Real environments are uncertain: sensors are noisy and outcomes are not guaranteed. Probability theory gives agents a principled way to reason about this.

        Bayes' rule, P(cause | effect) = P(effect | cause) × P(cause) / P(effect), lets an agent update beliefs with evidence, for example inferring a disease from a symptom.

        Bayesian networks represent many variables compactly as a directed acyclic graph. Each node is a variable with a conditional probability table given its parents. Because each variable depends directly only on its parents, the full joint distribution factorises into small pieces, needing far fewer numbers. The classic burglary network links Burglary and Earthquake to Alarm, and Alarm to calls from two neighbours.

        Naive Bayes assumes features are independent given the class. It is surprisingly effective for spam filtering and text classification.

        For decisions over time, Markov decision processes (MDPs) model states, actions, transition probabilities and rewards. Value iteration and policy iteration find the optimal policy, and reinforcement learning learns one from trial and error, as Q-learning does.

        Machine learning lets agents improve from data rather than hand-written rules: supervised learning from labelled examples, unsupervised learning from structure, and reinforcement learning from rewards. Modern AI combines these ideas with deep neural networks and very large datasets.`),
    ],
    [
      Q('Intelligent Agents', 'In PEAS, what does the "A" stand for?', ['Algorithms', 'Actuators', 'Agents', 'Accuracy'], 1, 'PEAS = Performance measure, Environment, Actuators, Sensors.'),
      Q('Intelligent Agents', 'Which agent type uses a function to compare how desirable different outcomes are?', ['Simple reflex', 'Model-based reflex', 'Goal-based', 'Utility-based'], 3, 'Utility-based agents weigh outcomes, allowing trade-offs between goals.'),
      Q('Uninformed and Informed Search', 'A* is guaranteed to find an optimal path when its heuristic is…', ['Zero always', 'Admissible (never overestimates)', 'Larger than the true cost', 'Random'], 1, 'An admissible heuristic ensures A* never discards the optimal path.'),
      Q('Uninformed and Informed Search', 'Which search combines low memory use with completeness by repeating depth-limited DFS?', ['Greedy best-first', 'Iterative deepening', 'Uniform-cost', 'Hill climbing'], 1, 'Iterative deepening increases the depth limit step by step.'),
      Q('Adversarial Search and Constraint Satisfaction', 'What does alpha–beta pruning change compared with minimax?', ['The chosen move', 'The number of nodes explored, not the result', 'The evaluation function', 'The game rules'], 1, 'Pruning skips irrelevant branches but returns the same decision as minimax.'),
      Q('Adversarial Search and Constraint Satisfaction', 'The "minimum remaining values" heuristic in CSPs chooses…', ['The value with most options', 'The variable with the fewest legal values', 'A random variable', 'The last variable'], 1, 'Picking the most constrained variable first detects failures early.'),
      Q('Knowledge Representation and Logic', 'From P → Q and P, we conclude Q. This rule is…', ['Resolution', 'Modus ponens', 'Unification', 'Contraposition'], 1, 'Modus ponens applies an implication to a known premise.'),
      Q('Knowledge Representation and Logic', 'Prolog answers queries using…', ['Forward chaining', 'Backward chaining', 'Minimax', 'Gradient descent'], 1, 'Prolog works backwards from the goal to known facts.'),
      Q('Reasoning Under Uncertainty and Learning', 'What does each node of a Bayesian network store?', ['A neural network', 'A conditional probability table given its parents', 'A heuristic value', 'A utility'], 1, 'Each variable has a CPT conditioned on its parent variables.'),
      Q('Reasoning Under Uncertainty and Learning', 'Naive Bayes assumes that features are…', ['Normally distributed', 'Independent given the class', 'Always binary', 'Correlated'], 1, 'The "naive" assumption is conditional independence of features given the class.'),
    ]),

  course('distributed-systems', 'Distributed Systems', 'Systems', 'Advanced', 30,
    'Design systems that run across many machines: communication, time, consistency, consensus and fault tolerance.',
    ['distributed systems', 'consensus', 'replication', 'cap theorem', 'microservices'],
    [
      M('Distributed System Fundamentals', 25, 'Goals, challenges and the fallacies of distributed computing.', `
        A distributed system is a set of independent computers that appears to its users as a single coherent system. Examples include web search, online banking, multiplayer games and cloud storage.

        Goals:
        - Scalability: handle more users or data by adding machines.
        - Availability and fault tolerance: keep working when some components fail.
        - Transparency: hide where resources are, how they are replicated and when they move.
        - Performance: lower latency by placing data near users.

        The difficulties are fundamental. Machines fail independently (partial failure), networks lose, delay, duplicate and reorder messages, and there is no global clock. A node that does not reply might be crashed, slow or cut off by the network, and the others cannot tell which.

        The eight fallacies of distributed computing are assumptions that newcomers make and that are false: the network is reliable; latency is zero; bandwidth is infinite; the network is secure; topology does not change; there is one administrator; transport cost is zero; and the network is homogeneous.

        Common architectures are client–server, peer-to-peer (BitTorrent) and service-oriented designs such as microservices, where an application is split into small, independently deployable services that communicate over the network.`),
      M('Communication and Remote Calls', 25, 'Message passing, RPC, REST and message queues.', `
        Distributed components cooperate only by exchanging messages.

        - Remote Procedure Call (RPC) makes a remote call look like a local function call. A client stub marshals (serialises) the arguments, sends them, and unmarshals the result. Modern frameworks such as gRPC use Protocol Buffers for compact, typed messages over HTTP/2. The illusion is imperfect: remote calls can time out, fail halfway or be slow.
        - REST APIs expose resources over HTTP with standard methods and are the most common choice for public web APIs.
        - Message queues and brokers (RabbitMQ, Kafka) decouple senders from receivers. The producer and consumer do not need to be online at the same time, bursts are absorbed and work can be spread across many consumers.

        Communication can be synchronous (the caller waits for the reply) or asynchronous (the caller continues and handles the reply later). Asynchronous designs are more resilient but harder to reason about.

        Delivery guarantees matter. At-most-once may lose messages; at-least-once may deliver duplicates; exactly-once is very hard and usually approximated. Making operations idempotent, so applying them twice has the same effect as once (for example "set balance to 500" rather than "add 100"), turns at-least-once delivery into a safe choice. Timeouts, retries with exponential backoff and circuit breakers prevent cascading failures.`),
      M('Time, Clocks and Ordering', 25, 'Clock synchronisation, Lamport clocks and vector clocks.', `
        Each machine has its own physical clock, and clocks drift apart. Ordering events across machines is therefore surprisingly hard.

        Physical clock synchronisation:
        - Cristian's algorithm asks a time server and corrects for half the round-trip time.
        - The Berkeley algorithm averages the clocks of a group.
        - NTP synchronises internet hosts to within milliseconds, but never perfectly.

        Because physical clocks cannot be trusted for ordering, logical clocks capture causality instead. Lamport's happened-before relation (→) says that a → b if a and b are in the same process and a comes first, or a is the sending of a message and b its receipt, or by transitivity.

        Lamport clocks give each process a counter. It is incremented before each event, sent with each message, and on receipt set to max(local, received) + 1. If a → b, then L(a) < L(b). The converse does not hold: L(a) < L(b) does not prove that a happened before b.

        Vector clocks keep one counter per process. Comparing two vectors shows whether one event happened before the other or whether they were concurrent, which lets systems such as Amazon's Dynamo detect conflicting updates to the same item.

        Leader election algorithms, such as the bully and ring algorithms, choose a coordinator when the current one fails.`),
      M('Replication and Consistency', 30, 'Replication strategies, consistency models and the CAP theorem.', `
        Replication keeps copies of data on several nodes to improve availability, fault tolerance and read performance. The cost is keeping the copies consistent.

        Strategies:
        - Leader–follower (primary–backup): all writes go to the leader, which forwards them to followers. It is simple; reads from followers may be stale if replication is asynchronous.
        - Multi-leader: several nodes accept writes, which is useful across data centres but needs conflict resolution.
        - Leaderless (Dynamo-style): clients write to and read from several replicas. With N replicas, a write quorum W and a read quorum R, choosing W + R > N guarantees that reads overlap the latest write.

        Consistency models describe what readers may see:
        - Strong consistency (linearisability): every read returns the most recent write, as if there were one copy.
        - Sequential and causal consistency relax this but still respect program or causal order.
        - Eventual consistency: if writes stop, all replicas eventually converge. This is typical of DNS and many NoSQL stores.

        The CAP theorem states that when a network partition occurs, a distributed system must choose between consistency (refuse some requests) and availability (answer with possibly stale data). PACELC extends it: even without a partition, there is a trade-off between latency and consistency.

        Sharding (partitioning) splits data across nodes, often by consistent hashing, so the system can grow beyond one machine.`),
      M('Consensus and Fault Tolerance', 30, 'Failure models, Paxos and Raft, and two-phase commit.', `
        Consensus means getting several nodes to agree on a single value, such as which node is the leader or the order of log entries, even when some nodes fail.

        Failure models range from crash failures (a node stops) to Byzantine failures (a node behaves arbitrarily or maliciously). The FLP result proves that in a fully asynchronous system no deterministic algorithm can guarantee consensus if even one node may crash, so practical algorithms rely on timeouts.

        Paxos was the first widely used crash-tolerant consensus algorithm, and it is notoriously hard to understand. Raft was designed to be understandable:
        - Nodes are followers, candidates or a leader.
        - If a follower hears nothing from the leader before its election timeout, it becomes a candidate and requests votes; the node with a majority becomes the leader for that term.
        - The leader appends client commands to its log and replicates them. An entry is committed once a majority has stored it.

        Majority quorums mean a cluster of 2f + 1 nodes tolerates f failures, so five nodes survive two crashes. Raft powers etcd and Consul. Tolerating f Byzantine nodes needs 3f + 1 nodes (PBFT).

        Two-phase commit (2PC) makes a distributed transaction atomic: the coordinator asks all participants to prepare, then tells them all to commit or all to abort. Its weakness is blocking: if the coordinator crashes after the prepare phase, participants must wait.`),
    ],
    [
      Q('Distributed System Fundamentals', 'Which is one of the fallacies of distributed computing?', ['Machines can fail', 'The network is reliable', 'Messages can be delayed', 'Clocks drift'], 1, 'Assuming a reliable network is a classic false assumption.'),
      Q('Distributed System Fundamentals', 'Why is partial failure hard to handle?', ['It never happens', 'A silent node may be crashed, slow or partitioned, and others cannot tell which', 'It only affects databases', 'It is solved by faster CPUs'], 1, 'Without replies, nodes cannot distinguish crashes from slowness or network partitions.'),
      Q('Communication and Remote Calls', 'Why should operations be idempotent when using at-least-once delivery?', ['To speed up delivery', 'So duplicate messages do not cause duplicate effects', 'To encrypt messages', 'To avoid serialisation'], 1, 'Idempotent operations can be safely applied more than once.'),
      Q('Communication and Remote Calls', 'What does a client stub do in RPC?', ['Stores data', 'Marshals arguments and sends the request', 'Elects a leader', 'Synchronises clocks'], 1, 'The stub serialises the call and hides the network details from the caller.'),
      Q('Time, Clocks and Ordering', 'If L(a) < L(b) for Lamport timestamps, what can we conclude?', ['a happened before b', 'b happened before a', 'Nothing certain about causality', 'a and b are concurrent'], 2, 'Lamport clocks only guarantee a → b implies L(a) < L(b), not the converse.'),
      Q('Time, Clocks and Ordering', 'Which mechanism can detect that two updates were concurrent?', ['Physical timestamps', 'Lamport clocks', 'Vector clocks', 'NTP'], 2, 'Comparing vector clocks reveals when neither event happened before the other.'),
      Q('Replication and Consistency', 'With N = 3 replicas, which quorum choice guarantees reads see the latest write?', ['W = 1, R = 1', 'W = 2, R = 2', 'W = 1, R = 2', 'W = 0, R = 3'], 1, 'W + R must exceed N; 2 + 2 = 4 > 3.'),
      Q('Replication and Consistency', 'During a network partition, the CAP theorem forces a choice between…', ['Speed and cost', 'Consistency and availability', 'Latency and throughput', 'Security and privacy'], 1, 'A partitioned system must either refuse requests or risk serving stale data.'),
      Q('Consensus and Fault Tolerance', 'How many crash failures can a 5-node Raft cluster tolerate?', ['1', '2', '3', '4'], 1, 'A majority of 3 must remain, so 2 nodes may fail (2f + 1 = 5, f = 2).'),
      Q('Consensus and Fault Tolerance', 'What is the main weakness of two-phase commit?', ['It is not atomic', 'Participants can block if the coordinator crashes after prepare', 'It needs Byzantine nodes', 'It cannot abort'], 1, 'Prepared participants must wait for the coordinator’s decision.'),
    ]),
]);
