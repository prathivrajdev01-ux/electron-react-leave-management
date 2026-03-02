CREATE TABLE IF NOT  EXISTS employees (
    employee_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,

    employee_type TEXT CHECK (employee_type IN('FREE_INTERN','PAID_INTERN','FULL_TIME')) NOT NULL,
    status TEXT DEFAULT 'ACTIVE'
);


CREATE TABLE IF NOT EXISTS records(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id INTEGER NOT NULL,
    record_type TEXT CHECK(record_type IN('LEAVE','PERMISSION')) NOT NULL,
    record_date TEXT NOT NULL,

    from_time TEXT,
    to_time TEXT,

    reason TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (employee_id) REFERENCES employees(employee_id)
);