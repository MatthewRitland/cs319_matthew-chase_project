-- CREATION OF TABLES

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  email VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user'
);

CREATE TABLE languages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  logo_url VARCHAR(255),
  release_year INT,
  creator VARCHAR(50),
  level VARCHAR(50),
  typing VARCHAR(50),
  paradigms VARCHAR(50),
  description VARCHAR(255),
  advantages JSON,
  use_cases JSON
);

CREATE TABLE tools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  logo_url VARCHAR(255),
  release_year INT,
  creator VARCHAR(50),
  type VARCHAR(50),
  popularity VARCHAR(50),
  description VARCHAR(255),
  languages JSON,
  use_cases JSON
);

CREATE TABLE suggestions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  suggested_by INT,
  type ENUM('language', 'tool'),
  target_id INT NULL,
  suggestion JSON,
  status ENUM('pending', 'approved') DEFAULT 'pending'
);

CREATE TABLE favorites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  entity_type ENUM('language', 'tool', 'history'),
  entity_id INT,
  entity_name VARCHAR(255),
  note TEXT
);

CREATE TABLE faqs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  question VARCHAR(255) NOT NULL,
  answer VARCHAR(255) NOT NULL
);

CREATE TABLE team_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  contact VARCHAR(255),
  bio VARCHAR(255),
  pfp_url VARCHAR(255)
);

CREATE TABLE contributors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  bio VARCHAR(255)
);

CREATE TABLE history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  year INT,
  title VARCHAR(255),
  description VARCHAR(255),
  image_url VARCHAR(255)
);

CREATE TABLE threads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255)
);

CREATE TABLE messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  thread_id INT,
  user_id INT,
  content VARCHAR(255)
);

-- INSERTING DEFAULT ENTRIES

INSERT INTO users (name, email, password, role) VALUES ("Test Admin", "testAdmin@gmail.com", "$2b$10$f2mXjffz0HWHDlB/uqnCvulRa/UntuZ69O6Lrc/pPr9uNBokbxbXa", "admin");

INSERT INTO languages VALUES (
NULL, 'Python', '/python.png', 1991, 'Guido van Rossum', 'High', 'Dynamic (Strong)', 'Multi-paradigm',
'Python is a high-level, versatile programming language known for its readability and massive ecosystem.',
JSON_ARRAY(
  'Beginner-friendly syntax',
  'Huge standard library and ecosystem',
  'Excellent for rapid development',
  'Strong community support'
),
JSON_ARRAY(
  'Data science and machine learning',
  'Web development',
  'Automation and scripting',
  'General-purpose programming'
));

INSERT INTO languages VALUES (
NULL, 'C++', '/c++.png', 1985, 'Bjarne Stroustrup', 'Mid', 'Static (Strong)', 'Multi-paradigm',
'C++ is a powerful systems programming language offering fine-grained control over memory and performance.',
JSON_ARRAY(
  'High performance and low-level control',
  'Widely used in game engines',
  'Supports both OOP and generic programming',
  'Large ecosystem of libraries'
),
JSON_ARRAY(
  'Game development',
  'Systems programming',
  'High-performance applications',
  'Embedded systems'
));

INSERT INTO languages VALUES (
NULL, 'Java', '/java.png', 1996, 'Sun Microsystems', 'High', 'Static (Strong)', 'Multi-paradigm',
'Java is a widely used, platform-independent language built around the principle of write once, run anywhere.',
JSON_ARRAY(
  'Strong type safety',
  'Massive enterprise adoption',
  'Robust standard library',
  'Excellent tooling and IDE support'
),
JSON_ARRAY(
  'Enterprise applications',
  'Android development',
  'Backend services',
  'Large-scale distributed systems'
));

INSERT INTO languages VALUES (
NULL, 'C', '/c.png', 1972, 'Dennis Ritchie', 'Low', 'Static (Weak)', 'Imperative / Procedural',
'C is a foundational systems language known for its speed, simplicity, and close-to-hardware control.',
JSON_ARRAY(
  'Extremely fast and efficient',
  'Minimal runtime overhead',
  'Portable across platforms',
  'Foundation for many modern languages'
),
JSON_ARRAY(
  'Operating systems',
  'Embedded systems',
  'Compilers and interpreters',
  'Low-level systems programming'
));

INSERT INTO languages VALUES (
NULL, 'C#', '/c-sharp.png', 2002, 'Microsoft', 'High', 'Static (Strong)', 'Multi-paradigm',
'C# is a modern, expressive language designed for productivity, widely used in enterprise and game development.',
JSON_ARRAY(
  'Excellent tooling with Visual Studio',
  'Strong type system',
  'Great for cross-platform development with .NET',
  'Popular for game development with Unity'
),
JSON_ARRAY(
  'Enterprise applications',
  'Game development',
  'Web APIs',
  'Desktop applications'
));

INSERT INTO languages VALUES (
NULL, 'JavaScript', '/javascript.png', 1995, 'Netscape', 'High', 'Dynamic (Weak)', 'Multi-paradigm',
'JavaScript is the primary language of the web, enabling interactive and dynamic user experiences.',
JSON_ARRAY(
  'Runs in every browser',
  'Massive ecosystem and frameworks',
  'Flexible and expressive',
  'Full-stack development with Node.js'
),
JSON_ARRAY(
  'Frontend development',
  'Backend APIs',
  'Interactive web apps',
  'Cross-platform development'
));

INSERT INTO languages VALUES (
NULL, 'SQL', '/sql.png', 1979, 'IBM', 'High', 'N.A.', 'Declarative',
'SQL is the standard language for managing and querying relational databases.',
JSON_ARRAY(
  'Declarative and easy to learn',
  'Essential for data work',
  'Highly optimized by database engines',
  'Portable across systems'
),
JSON_ARRAY(
  'Database querying',
  'Data analysis',
  'Reporting',
  'Backend data operations'
));

INSERT INTO languages VALUES (
NULL, 'Go', '/go.png', 2012, 'Google', 'High', 'Static (Strong)', 'Multi-paradigm',
'Go is a fast, simple, and concurrent language designed for scalable backend systems.',
JSON_ARRAY(
  'Built-in concurrency with goroutines',
  'Fast compilation',
  'Simple and readable syntax',
  'Great for cloud-native development'
),
JSON_ARRAY(
  'Backend services',
  'Cloud infrastructure',
  'Distributed systems',
  'DevOps tooling'
));

INSERT INTO languages VALUES (
NULL, 'Delphi', '/delphi.png', 1995, 'Borland', 'High', 'Static (Strong)', 'OOP',
'Delphi is a high-level language known for rapid application development and strong GUI tooling.',
JSON_ARRAY(
  'Fast GUI development',
  'Strong native performance',
  'Easy to learn OOP model',
  'Long-standing ecosystem'
),
JSON_ARRAY(
  'Desktop applications',
  'Enterprise tools',
  'Legacy system maintenance',
  'Rapid prototyping'
));

INSERT INTO languages VALUES (
NULL, 'Rust', '/rust.png', 2015, 'Mozilla', 'Mid', 'Static (Strong)', 'Multi-paradigm',
'Rust is a memory-safe systems language focused on performance, safety, and concurrency.',
JSON_ARRAY(
  'Memory safety without garbage collection',
  'High performance',
  'Modern tooling and package manager',
  'Strong compile-time guarantees'
),
JSON_ARRAY(
  'Systems programming',
  'WebAssembly',
  'Backend services',
  'Performance-critical applications'
));

INSERT INTO languages VALUES (
NULL, 'PHP', '/php.png', 1995, 'Rasmus Lerdorf', 'High', 'Dynamic (Weak)', 'Multi-paradigm',
'PHP is a widely used server-side scripting language powering much of the modern web.',
JSON_ARRAY(
  'Easy to deploy',
  'Large ecosystem and CMS support',
  'Great for rapid web development',
  'Runs on nearly any server'
),
JSON_ARRAY(
  'Web development',
  'Content management systems',
  'APIs',
  'Server-side scripting'
));

INSERT INTO languages VALUES (
NULL, 'R', '/r.png', 1993, 'Ihaka & Gentleman', 'High', 'Dynamic (Strong)', 'Multi-paradigm',
'R is a statistical programming language designed for data analysis, visualization, and research.',
JSON_ARRAY(
  'Excellent statistical libraries',
  'Powerful visualization tools',
  'Strong academic and research adoption',
  'Great for exploratory analysis'
),
JSON_ARRAY(
  'Data analysis',
  'Statistical modeling',
  'Visualization',
  'Research computing'
));

# TOOL INSERTIONS

INSERT INTO tools VALUES (
NULL, 'VS Code', '/vscode.png', 2015, 'Microsoft', 'IDE', 'Extreme',
'VS Code is a lightweight yet powerful code editor known for its extensions and cross‑platform support.',
'["JavaScript", "HTML/CSS", "Others (plugins)"]',
'["Web development", "General programming", "Debugging", "Extension-based workflows"]'
);

INSERT INTO tools VALUES (
NULL, 'IntelliJ IDEA', '/intellij.png', 2001, 'JetBrains', 'IDE', 'High',
'IntelliJ IDEA is a professional IDE optimized for JVM development with advanced refactoring tools.',
'["Java", "Kotlin", "Groovy"]',
'["Java development", "Kotlin development", "Enterprise applications", "Backend services"]'
);

INSERT INTO tools VALUES (
NULL, 'PyCharm', '/pycharm.png', 2010, 'JetBrains', 'IDE', 'High',
'PyCharm is a feature-rich IDE designed specifically for Python development and data workflows.',
'["Python"]',
'["Python development", "Data science", "Machine learning", "Web development with Django"]'
);

INSERT INTO tools VALUES (
NULL, 'Eclipse', '/eclipse.png', 2001, 'Eclipse Foundation', 'IDE', 'Medium',
'Eclipse is an open-source IDE known for its plugin ecosystem and strong Java tooling.',
'["Java", "C/C++", "Others (plugins)"]',
'["Java development", "C/C++ development", "Plugin-based tooling", "Enterprise applications"]'
);

INSERT INTO tools VALUES (
NULL, 'Git', '/git.png', 2005, 'Linus Torvalds', 'Version Control', 'Extreme',
'Git is a distributed version control system used to track code changes and collaborate efficiently.',
'["N/A"]',
'["Version control", "Team collaboration", "Open-source development", "Branching workflows"]'
);

INSERT INTO tools VALUES (
NULL, 'Notepad++', '/notepad++.png', 2003, 'Don Ho', 'Text Editor', 'High',
'Notepad++ is a lightweight text editor known for speed, simplicity, and plugin support.',
'["Any"]',
'["Quick editing", "Scripting", "Lightweight development", "Config file editing"]'
);

INSERT INTO tools VALUES (
NULL, 'Postman', '/postman.png', 2012, 'Postman Inc.', 'API Client', 'High',
'Postman is a powerful API testing and collaboration tool used for building and debugging APIs.',
'["N/A"]',
'["API testing", "API automation", "Backend debugging", "Team collaboration"]'
);

INSERT INTO tools VALUES (
NULL, 'Xcode', '/xcode.png', 2003, 'Apple', 'IDE', 'Medium',
'Xcode is Apple’s official IDE for building apps across iOS, macOS, watchOS, and tvOS.',
'["Swift", "Objective-C", "C/C++"]',
'["iOS development", "macOS development", "Swift programming", "UI design with Interface Builder"]'
);

INSERT INTO tools VALUES (
NULL, 'Maven', '/maven.png', 2004, 'Apache Software Foundation', 'Build Tool', 'High',
'Maven is a build automation and dependency management tool widely used in Java ecosystems.',
'["Java"]',
'["Java builds", "Dependency management", "Project lifecycle automation", "Enterprise applications"]'
);

INSERT INTO tools VALUES (
NULL, 'Gradle', '/gradle.png', 2012, 'Gradle Inc.', 'Build Tool', 'High',
'Gradle is a flexible build automation tool known for speed and modern configuration options.',
'["Java", "Kotlin", "Groovy"]',
'["Java builds", "Android development", "Kotlin projects", "CI/CD pipelines"]'
);

INSERT INTO tools VALUES (
NULL, 'Node.js', '/node.png', 2009, 'Ryan Dahl', 'Runtime Environment', 'Extreme',
'Node.js is a JavaScript runtime enabling fast, scalable backend development using event-driven architecture.',
'["JavaScript"]',
'["Backend APIs", "Real-time apps", "Full-stack JavaScript", "Microservices"]'
);

INSERT INTO tools VALUES (
NULL, 'RStudio', '/rstudio.png', 2011, 'Posit (RStudio Inc.)', 'IDE', 'High',
'RStudio is a data-focused IDE designed for statistical computing, visualization, and reproducible research.',
'["R", "Python", "SQL"]',
'["Data analysis", "Statistical modeling", "Visualization", "Research workflows"]'
);

-- About Us content insertions

INSERT INTO faqs (question, answer) VALUES
("What is this project?", "A platform for exploring and discussing programming languages and development tools, both in technical and historical contexts."),
("Why are some tools or languages missing from the gallery?", "Our gallery is continuously expanding. You can submit a suggestion to request new additions."),
("How do I submit a suggestion?", "Go to the Suggestions Page and fill out the form that corresponds to your idea."),
("Can I edit or delete a suggestion after submitting it?", "Suggestions cannot be edited after submission, but you may submit a new one if you need to make changes."),
("Who reviews the suggestions submitted by users?", "All suggestions are reviewed by project administrators to ensure accuracy and relevance."),
("How do I report an issue or bug?", "Use the Contact section or reach out directly to a team member listed on the About page.");

INSERT INTO team_members (name, role, contact, bio, pfp_url) VALUES
("Chase Nowlin", "Team Member #1", "cnowlin@iastate.edu", "Responsible for gallery pages, suggestion management, and admin dashboard.", "/chase_img.jpg"),
("Matthew Ritland", "Team Member #2", "mattrit@iastate.edu", "Responsible for history pages, forums, and player dashboard.", "/serious_matt.png");

INSERT INTO contributors (name, role, bio) VALUES
("Sarah Thompson", "UI/UX Contributor", "Provided feedback on layout consistency and improved user experience across multiple pages."),
("Evan Martinez", "Testing & QA Contributor", "Helped identify bugs and performed regression testing during major updates."),
("Priya Desai", "Content Contributor", "Assisted with writing and refining descriptions for tools and languages."),
("Liam Carter", "Design Contributor", "Created early wireframes and contributed to the visual identity of the project."),
("Olivia Bennett", "Community Contributor", "Helped gather user feedback and provided insights for improving the suggestion workflow."),
("John Doe", "Documentation Contributor", "Helped refine documentation and testing.");

# HISTORY INSERTIONS

INSERT INTO history (year, title, description, image_url) VALUES
  (1937, 'Bell Laboratories Model K',
   'George Stibitz builds the ''Model K'' relay calculator on his kitchen table, proving that relays could perform logic and calculate binary addition.',
   '/1937BellLaboratories.jpg'),

  (1940, 'Complex Number Calculator (CNC)',
   'Bell Labs completes the CNC. George Stibitz demonstrates the first remote computing by sending commands to it over a teletype from Dartmouth College.',
   '/1940cnc.jpg'),

  (1942, 'Atanasoff-Berry Computer (ABC)',
   'Invented right at Iowa State University by John Vincent Atanasoff and Clifford Berry, the ABC is the first automatic electronic digital computer.',
    '/1942abc.jpg'),

  (1944, 'Colossus Computer',
   'Designed by Tommy Flowers, Colossus becomes the world''s first programmable, electronic, digital computer, used successfully by British codebreakers in WWII.',
    '/1944colossus.jpg'),

  (1948, 'First Stored Program',
   'The Manchester ''Baby'' successfully executes the very first stored program, proving the viability of the von Neumann architecture.',
    '/1948firstprogram.jpg'),

  (1949, 'CSIRAC',
   'Australia''s first digital computer, the CSIRAC, runs its first test program. It is the oldest surviving electronic computer in the world today.',
    '/1949Csirac.jpg'),

  (1951, 'Ferranti Mark 1 Sold',
   'The Ferranti Mark 1 becomes the world''s first commercially available general-purpose electronic computer to be sold.',
    '/1951ferrantimk1sold.jpg'),

  (1953, 'IBM 701 Electronic Computer',
   'IBM releases the 701, its first commercial scientific computer and the first mass-produced mainframe computer.',
    '/1953IBCelectronic.jpg'),

  (1956, 'Direct Keyboard Input',
   'MIT''s TX-0 experimental computer is completed. It is widely considered the first computer to feature a keyboard for direct input.',
    '/1956keyboardinput.jpg'),

  (1981, 'IBM Personal Computer',
   'IBM introduces its Personal Computer (PC), making computing accessible to businesses and homes, and setting the standard for the modern industry.',
    '/1981IBMpc.jpg'),

  (1989, 'Intel 486 Microprocessor',
   'Intel releases the 80486 microprocessor, the first to offer a built-in math coprocessor, significantly boosting computing speeds.',
    '/1989intelmicroprocessor.jpg'),

  (1995, 'IBM ThinkPad 701C',
   'IBM introduces the ThinkPad 701C, featuring its famous expanding ''butterfly'' keyboard, showcasing early portable computing innovation.',
    '/1995IBMthinkpad.jpg'),

  (1998, 'Linux Supercomputing',
   'The Avalon supercomputer is built using 140 Alpha processors running Linux, proving that open-source software could power high-performance computing.',
    '/1998linuxsupercomputing.jpg'),

  (2008, 'MacBook Air',
   'Apple introduces the incredibly thin MacBook Air, completely redefining the design standard for modern, ultra-portable laptops.',
    '/2008MacbookAir.jpg'),

  (2014, 'Michigan Micro Mote',
   'Researchers at the University of Michigan create the Micro Mote (M3), the world''s smallest computer, measuring just fractions of a millimeter.',
    '/2014micromote.jpg');
