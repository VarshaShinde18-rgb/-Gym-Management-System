import { useEffect, useMemo, useState } from "react";
import "./App.css";

const database = {
  members: {
    label: "Members",
    icon: "♙",
    pk: "member_id",
    fields: [
      ["member_id", "number", "Member ID", true],
      ["full_name", "text", "Full Name", true],
      ["phone_no", "tel", "Phone Number", true],
      ["email_id", "email", "Email ID"],
      ["join_date", "date", "Join Date", true],
      ["member_status", "select", "Member Status", true, ["active", "inactive"]],
      ["gender", "select", "Gender", true, ["male", "female", "other"]],
    ],
  },

  trainers: {
    label: "Trainers",
    icon: "♙",
    pk: "trainer_id",
    fields: [
      ["trainer_id", "number", "Trainer ID", true],
      ["trainer_name", "text", "Trainer Name", true],
      ["phone_no", "tel", "Phone Number", true],
      ["email_id", "email", "Email ID"],
      ["specialization", "textarea", "Specialization", true],
      ["trainer_status", "select", "Trainer Status", true, ["active", "inactive"]],
      ["hire_date", "date", "Hire Date", true],
    ],
  },

  membership_plan: {
    label: "Membership Plans",
    icon: "◇",
    pk: "plan_id",
    fields: [
      ["plan_id", "number", "Plan ID", true],
      ["plan_name", "text", "Plan Name", true],
      ["months", "number", "Months", true],
      ["price", "number", "Price", true],
      ["details", "textarea", "Details"],
      ["discount", "number", "Discount", true],
      ["plan_status", "select", "Plan Status", true, ["Active", "Inactive"]],
    ],
  },

  equipment: {
    label: "Equipment",
    icon: "▦",
    pk: "equip_id",
    auto: true,
    fields: [
      ["equip_id", "number", "Equipment ID", false],
      ["equip_name", "text", "Equipment Name", true],
      ["type", "text", "Type", true],
      ["buy_date", "date", "Buy Date", true],
      ["service_date", "date", "Service Date"],
      ["condition_note", "text", "Condition Note"],
      ["status", "select", "Status", true, ["working", "under maintenance", "not working"]],
    ],
  },

  member_membership: {
    label: "Member Membership",
    icon: "▤",
    pk: "mem_sub_id",
    fields: [
      ["mem_sub_id", "number", "Subscription ID", true],
      ["member_id", "ref", "Member", true, "members"],
      ["plan_id", "ref", "Membership Plan", true, "membership_plan"],
      ["start_date", "date", "Start Date", true],
      ["end_date", "date", "End Date", true],
      ["paid_flag", "select", "Paid", true, ["1", "0"]],
      ["mem_sub_status", "select", "Subscription Status", true, ["pending", "active", "expired"]],
    ],
  },

  workout_plans: {
    label: "Workout Plans",
    icon: "▧",
    pk: "wplan_id",
    fields: [
      ["wplan_id", "number", "Workout Plan ID", true],
      ["trainer_id", "ref", "Trainer", true, "trainers"],
      ["title", "text", "Title", true],
      ["goal", "text", "Goal", true],
      ["Level", "text", "Level", true],
      ["exercises", "textarea", "Exercises", true],
      ["status", "select", "Status", true, ["active", "inactive"]],
    ],
  },

  members_diets: {
    label: "Members Diets",
    icon: "▧",
    pk: "mem_diet_id",
    fields: [
      ["mem_diet_id", "number", "Member Diet ID", true],
      ["member_id", "ref", "Member", true, "members"],
      ["dplan_id", "ref", "Diet Plan", true, "dietplans"],
      ["trainer_id", "ref", "Trainer", true, "trainers"],
      ["start_date", "date", "Start Date", true],
      ["end_date", "date", "End Date", true],
      ["status", "select", "Status", true, ["active", "inactive"]],
    ],
  },

  dietplans: {
    label: "Diet Plans",
    icon: "♧",
    pk: "dplan_id",
    fields: [
      ["dplan_id", "number", "Diet Plan ID", true],
      ["trainer_id", "ref", "Trainer", true, "trainers"],
      ["plan_name", "text", "Plan Name", true],
      ["calories", "number", "Calories", true],
      ["protein", "number", "Protein", true],
      ["meal_guide", "textarea", "Meal Guide", true],
      ["status", "select", "Status", true, ["active", "inactive"]],
    ],
  },

  trainer_schedule: {
    label: "Trainer Schedule",
    icon: "◷",
    pk: "schedule_id",
    fields: [
      ["schedule_id", "number", "Schedule ID", true],
      ["trainer_id", "ref", "Trainer", true, "trainers"],
      ["work_day", "select", "Work Day", true, ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]],
      ["shift_start", "time", "Shift Start", true],
      ["shift_end", "time", "Shift End", true],
      ["floor_area", "text", "Floor Area", true],
      ["status", "select", "Status", true, ["active", "inactive"]],
    ],
  },

  events: {
    label: "Events",
    icon: "◈",
    pk: "event_id",
    fields: [
      ["event_id", "number", "Event ID", true],
      ["trainer_id", "ref", "Trainer", true, "trainers"],
      ["title", "text", "Title", true],
      ["event_date", "date", "Event Date", true],
      ["max_people", "number", "Maximum People", true],
      ["fee", "number", "Fee", true],
      ["status", "select", "Status", true, ["upcoming", "completed", "cancelled"]],
    ],
  },

  Payment: {
    label: "Payment",
    icon: "₹",
    pk: "payment_id",
    fields: [
      ["payment_id", "number", "Payment ID", true],
      ["member_id", "ref", "Member", true, "members"],
      ["mem_sub_id", "ref", "Subscription", false, "member_membership"],
      ["amount", "number", "Amount", true],
      ["pay_mode", "select", "Payment Mode", true, ["cash", "card", "UPI", "online"]],
      ["pay_date", "datetime-local", "Payment Date", true],
      ["status", "select", "Status", true, ["paid", "pending", "failed"]],
    ],
  },

  Attendance: {
    label: "Attendance",
    icon: "◷",
    pk: "att_id",
    fields: [
      ["att_id", "number", "Attendance ID", true],
      ["member_id", "ref", "Member", true, "members"],
      ["mem_sub_id", "ref", "Subscription", true, "member_membership"],
      ["visit_date", "date", "Visit Date", true],
      ["in_time", "time", "In Time", true],
      ["out_time", "time", "Out Time"],
      ["status", "select", "Status", true, ["checked_in", "checked_out"]],
    ],
  },

  member_workouts: {
    label: "Member Workouts",
    icon: "▤",
    pk: "mem_work_id",
    fields: [
      ["mem_work_id", "number", "Member Workout ID", true],
      ["member_id", "ref", "Member", true, "members"],
      ["wplan_id", "ref", "Workout Plan", true, "workout_plans"],
      ["trainer_id", "ref", "Trainer", true, "trainers"],
      ["start_date", "date", "Start Date", true],
      ["end_date", "date", "End Date", true],
      ["status", "select", "Status", true, ["active", "inactive", "completed"]],
    ],
  },

  activities: {
    label: "Activities",
    icon: "◉",
    pk: "activity_id",
    fields: [
      ["activity_id", "number", "Activity ID", true],
      ["member_id", "ref", "Member", true, "members"],
      ["trainer_id", "ref", "Trainer", true, "trainers"],
      ["activity_type", "text", "Activity Type", true],
      ["activity_date", "date", "Activity Date", true],
      ["remarks", "textarea", "Remarks"],
      ["status", "select", "Status", true, ["completed", "pending"]],
    ],
  },
};

const STORAGE_KEY = "gym_management_frontend_data";

const initialData = Object.fromEntries(
  Object.keys(database).map((table) => [table, []])
);

function readSavedData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialData;

    const parsed = JSON.parse(saved);

    return Object.fromEntries(
      Object.keys(database).map((table) => [
        table,
        Array.isArray(parsed[table]) ? parsed[table] : [],
      ])
    );
  } catch {
    return initialData;
  }
}

function App() {
  const [records, setRecords] = useState(readSavedData);
  const [activePage, setActivePage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [form, setForm] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  const currentTable = database[activePage];

  const filteredRecords = useMemo(() => {
    if (!currentTable) return [];

    const rows = records[activePage] || [];
    const query = search.toLowerCase();

    return rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value ?? "").toLowerCase().includes(query)
      )
    );
  }, [records, activePage, search, currentTable]);

  function openAddForm() {
    setEditingRecord(null);
    setForm({});
    setShowModal(true);
  }

  function openEditForm(record) {
    setEditingRecord(record);
    setForm({ ...record });
    setShowModal(true);
  }

  function updateField(name, value) {
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function saveRecord(event) {
    event.preventDefault();

    const table = database[activePage];
    const primaryKey = table.pk;

    const newRecord = { ...form };

    // Basic checks before saving a record.
    for (const field of table.fields) {
      const [name, type, label, required] = field;
      const value = newRecord[name];

      if (required && (value === undefined || value === null || String(value).trim() === "")) {
        alert(`Please enter ${label}.`);
        return;
      }

      if (type === "number" && value !== undefined && value !== "") {
        const numberValue = Number(value);
        if (!Number.isFinite(numberValue)) {
          alert(`${label} must be a valid number.`);
          return;
        }
        if (["months", "max_people", "calories", "protein"].includes(name) && numberValue <= 0) {
          alert(`${label} must be greater than 0.`);
          return;
        }
        if (["price", "fee", "discount"].includes(name) && numberValue < 0) {
          alert(`${label} cannot be negative.`);
          return;
        }
        if (name === "discount" && numberValue > 100) {
          alert("Discount must be between 0 and 100.");
          return;
        }
        if (name === "amount" && numberValue <= 0) {
          alert("Amount must be greater than 0.");
          return;
        }
      }

      if (type === "ref" && value !== undefined && value !== "") {
        const referencedTable = field[4];
        const referencedPk = database[referencedTable].pk;
        const exists = (records[referencedTable] || []).some(
          (item) => String(item[referencedPk]) === String(value)
        );
        if (!exists) {
          alert(`Please select an existing ${label}.`);
          return;
        }
      }
    }

    // Check that the primary key is unique, including while editing.
    if (!table.auto) {
      const duplicateId = records[activePage].some((item) =>
        String(item[primaryKey]) === String(newRecord[primaryKey]) &&
        (!editingRecord || String(item[primaryKey]) !== String(editingRecord[primaryKey]))
      );
      if (duplicateId) {
        alert("This ID already exists. Please enter a different ID.");
        return;
      }
    }

    // Check date ranges where both dates are available.
    if (newRecord.start_date && newRecord.end_date &&
        new Date(newRecord.end_date) < new Date(newRecord.start_date)) {
      alert("End Date cannot be earlier than Start Date.");
      return;
    }

    if (newRecord.shift_start && newRecord.shift_end &&
        newRecord.shift_end <= newRecord.shift_start) {
      alert("Shift End must be later than Shift Start.");
      return;
    }

    if (newRecord.in_time && newRecord.out_time &&
        newRecord.out_time <= newRecord.in_time) {
      alert("Out Time must be later than In Time.");
      return;
    }

    if (table.auto) {
      const existingIds = records[activePage].map(
        (item) => Number(item[primaryKey]) || 0
      );

      newRecord[primaryKey] = Math.max(0, ...existingIds) + 1;
    }

    setRecords((previous) => {
      const oldRecords = previous[activePage] || [];

      const updatedRecords = editingRecord
        ? oldRecords.map((item) =>
            String(item[primaryKey]) === String(editingRecord[primaryKey])
              ? newRecord
              : item
          )
        : [...oldRecords, newRecord];

      return {
        ...previous,
        [activePage]: updatedRecords,
      };
    });

    setShowModal(false);
    setForm({});
    setEditingRecord(null);
  }

  function deleteRecord(record) {
    const confirmed = window.confirm("Are you sure you want to delete this record?");

    if (!confirmed) return;

    const primaryKey = database[activePage].pk;

    setRecords((previous) => ({
      ...previous,
      [activePage]: previous[activePage].filter(
        (item) => String(item[primaryKey]) !== String(record[primaryKey])
      ),
    }));
  }

  function getReferenceLabel(tableName, id) {
    const table = database[tableName];
    const rows = records[tableName] || [];

    const found = rows.find(
      (row) => String(row[table.pk]) === String(id)
    );

    if (!found) return id ?? "—";

    return (
      found.full_name ||
      found.trainer_name ||
      found.plan_name ||
      found.title ||
      id
    );
  }

  function displayValue(field, value) {
    if (value === undefined || value === null || value === "") return "—";

    if (field[1] === "ref") {
      return getReferenceLabel(field[4], value);
    }

    if (field[0] === "paid_flag") {
      return String(value) === "1" ? "Paid" : "Not Paid";
    }

    return String(value);
  }

  const totalMembers = records.members.length;
  const activeMembers = records.members.filter(
    (item) => item.member_status === "active"
  ).length;

  const totalRevenue = records.Payment
    .filter((item) => item.status === "paid")
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  const stats = [
    {
      title: "Total Members",
      value: totalMembers,
      note: "Registered members",
      icon: "♙",
    },
    {
      title: "Active Members",
      value: activeMembers,
      note: "Currently active",
      icon: "◉",
    },
    {
      title: "Total Trainers",
      value: records.trainers.length,
      note: "Registered trainers",
      icon: "♧",
    },
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      note: "Paid payments",
      icon: "₹",
    },
  ];

  return (
    <div className="app">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">G</div>
          <div>
            <h2>GYM<span>.</span></h2>
            <p>MANAGEMENT SYSTEM</p>
          </div>
        </div>

        <div className="menu-title">OVERVIEW</div>

        <button
          className={`menu-item ${activePage === "dashboard" ? "active" : ""}`}
          onClick={() => {
            setActivePage("dashboard");
            setSearch("");
            setSidebarOpen(false);
          }}
        >
          <span>⌂</span> Dashboard
        </button>

        <div className="menu-title">MANAGEMENT</div>

        <nav className="menu">
          {Object.entries(database).map(([key, table]) => (
            <button
              key={key}
              className={`menu-item ${activePage === key ? "active" : ""}`}
              onClick={() => {
                setActivePage(key);
                setSearch("");
                setSidebarOpen(false);
              }}
            >
              <span>{table.icon}</span>
              {table.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="status-dot"></span>
            Frontend Demo
          </div>
          <p>Gym Management System</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <div className="breadcrumb">
            Management <span>/</span>{" "}
            {activePage === "dashboard"
              ? "Dashboard"
              : currentTable.label}
          </div>

          <div className="topbar-right">
            <div className="admin-avatar">A</div>
            <div className="admin-info">
              <strong>Administrator</strong>
              <span>Gym Management</span>
            </div>
          </div>
        </header>

        {activePage === "dashboard" ? (
          <section className="page-content">
            <div className="welcome">
              <div>
                <span className="eyebrow">GYM MANAGEMENT SYSTEM</span>
                <h1>Welcome to your dashboard.</h1>
                <p>
                  Manage your members, trainers, memberships and activities
                  from one place.
                </p>
              </div>
              <div className="welcome-symbol">G</div>
            </div>

            <div className="section-heading">
              <div>
                <span className="eyebrow">OVERVIEW</span>
                <h2>Dashboard Overview</h2>
              </div>
            </div>

            <div className="stats-grid">
              {stats.map((stat) => (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-top">
                    <span>{stat.title}</span>
                    <div className="stat-icon">{stat.icon}</div>
                  </div>
                  <h2>{stat.value}</h2>
                  <p>{stat.note}</p>
                </div>
              ))}
            </div>

            <div className="dashboard-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <span className="eyebrow">DATABASE</span>
                    <h3>Management Sections</h3>
                  </div>
                  <span className="section-count">14 TABLES</span>
                </div>

                <div className="quick-links">
                  {Object.entries(database).map(([key, table]) => (
                    <button
                      className="quick-link"
                      key={key}
                      onClick={() => setActivePage(key)}
                    >
                      <span className="quick-icon">{table.icon}</span>
                      <span>{table.label}</span>
                      <span className="quick-arrow">↗</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel about-panel">
                <span className="eyebrow">SYSTEM SUMMARY</span>
                <h3>Your Gym at a Glance</h3>

                <div className="summary-row">
                  <span>Membership Plans</span>
                  <strong>{records.membership_plan.length}</strong>
                </div>
                <div className="summary-row">
                  <span>Workout Plans</span>
                  <strong>{records.workout_plans.length}</strong>
                </div>
                <div className="summary-row">
                  <span>Diet Plans</span>
                  <strong>{records.dietplans.length}</strong>
                </div>
                <div className="summary-row">
                  <span>Equipment</span>
                  <strong>{records.equipment.length}</strong>
                </div>
                <div className="summary-row">
                  <span>Events</span>
                  <strong>{records.events.length}</strong>
                </div>

                <div className="system-note">
                  <span className="status-dot"></span>
                  Your frontend is ready.
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="page-content">
            <div className="section-heading management-heading">
              <div>
                <span className="eyebrow">DATABASE MANAGEMENT</span>
                <h1>{currentTable.label}</h1>
                <p>View and manage your {currentTable.label.toLowerCase()} records.</p>
              </div>

              <button className="primary-btn" onClick={openAddForm}>
                <span>＋</span> Add Record
              </button>
            </div>

            <div className="panel table-panel">
              <div className="table-top">
                <div>
                  <h3>{currentTable.label} Records</h3>
                  <p>{filteredRecords.length} records found</p>
                </div>

                <input
                  className="search-input"
                  type="search"
                  placeholder="Search records..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              {filteredRecords.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">▤</div>
                  <h3>No records found</h3>
                  <p>
                    Add your first {currentTable.label.toLowerCase()} record
                    to get started.
                  </p>
                  <button className="primary-btn" onClick={openAddForm}>
                    ＋ Add Record
                  </button>
                </div>
              ) : (
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        {currentTable.fields.map((field) => (
                          <th key={field[0]}>{field[2]}</th>
                        ))}
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredRecords.map((record, index) => (
                        <tr key={`${record[currentTable.pk]}-${index}`}>
                          {currentTable.fields.map((field) => (
                            <td key={field[0]}>
                              {displayValue(field, record[field[0]])}
                            </td>
                          ))}

                          <td>
                            <div className="actions">
                              <button
                                className="edit-btn"
                                onClick={() => openEditForm(record)}
                              >
                                Edit
                              </button>
                              <button
                                className="delete-btn"
                                onClick={() => deleteRecord(record)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {showModal && (
        <div className="modal-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowModal(false);
        }}>
          <div className="form-modal">
            <div className="modal-heading">
              <div>
                <span className="eyebrow">
                  {editingRecord ? "UPDATE DETAILS" : "NEW ENTRY"}
                </span>
                <h2>
                  {editingRecord ? "Edit Record" : "Add New Record"}
                </h2>
                <p>{currentTable.label}</p>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={saveRecord}>
              <div className="form-grid">
                {currentTable.fields
                  .filter((field) => !(currentTable.auto && field[0] === currentTable.pk))
                  .map((field) => {
                    const [name, type, label, required, options] = field;

                    return (
                      <div className="form-group" key={name}>
                        <label htmlFor={name}>
                          {label}
                          {required && <span> *</span>}
                        </label>

                        {type === "select" ? (
                          <select
                            id={name}
                            value={form[name] ?? ""}
                            onChange={(event) => updateField(name, event.target.value)}
                            required={required}
                          >
                            <option value="">Select {label}</option>
                            {options.map((option) => (
                              <option value={option} key={option}>
                                {name === "paid_flag"
                                  ? option === "1" ? "Paid" : "Not Paid"
                                  : option}
                              </option>
                            ))}
                          </select>
                        ) : type === "ref" ? (
                          (records[options] || []).length > 0 ? (
                            <select
                              id={name}
                              value={form[name] ?? ""}
                              onChange={(event) => updateField(name, event.target.value)}
                              required={required}
                            >
                              <option value="">Select {label}</option>
                              {records[options].map((item) => {
                                const refTable = database[options];
                                const refId = item[refTable.pk];

                                return (
                                  <option value={refId} key={refId}>
                                    {getReferenceLabel(options, refId)} (ID: {refId})
                                  </option>
                                );
                              })}
                            </select>
                          ) : (
                            <input
                              id={name}
                              type="number"
                              placeholder={`Enter ${label} ID`}
                              value={form[name] ?? ""}
                              onChange={(event) => updateField(name, event.target.value)}
                              required={required}
                            />
                          )
                        ) : type === "textarea" ? (
                          <textarea
                            id={name}
                            rows="3"
                            placeholder={`Enter ${label.toLowerCase()}`}
                            value={form[name] ?? ""}
                            onChange={(event) => updateField(name, event.target.value)}
                            required={required}
                          />
                        ) : (
                          <input
                            id={name}
                            type={type}
                            step={type === "number" ? "any" : undefined}
                            min={type === "number" ? (["months", "max_people", "calories", "protein", "amount"].includes(name) ? "0.01" : "0") : undefined}
                            max={name === "discount" ? "100" : undefined}
                            placeholder={type === "number" ? `Enter ${label}` : undefined}
                            value={form[name] ?? ""}
                            onChange={(event) => updateField(name, event.target.value)}
                            required={required}
                          />
                        )}
                      </div>
                    );
                  })}
              </div>

              <div className="form-buttons">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  {editingRecord ? "Save Changes" : "Add Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;