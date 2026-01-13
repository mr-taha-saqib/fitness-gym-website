const fs = require('fs');
const initSqlJs = require('sql.js');
const path = require('path');

let db = null;
const DB_PATH = path.join(__dirname, 'gymlife.db');

// Initialize SQLite database
async function initDatabase() {
    try {
        const SQL = await initSqlJs();

        // Load existing database or create new one
        let buffer;
        if (fs.existsSync(DB_PATH)) {
            buffer = fs.readFileSync(DB_PATH);
            db = new SQL.Database(buffer);
            console.log('SQLite Database loaded from file');
        } else {
            db = new SQL.Database();
            console.log('New SQLite Database created');
        }

        // Create tables
        createTables();

        // Save database to file
        saveDatabase();

        return db;
    } catch (error) {
        console.error('Database initialization error:', error);
        throw error;
    }
}

// Create database tables
function createTables() {
    // Contacts table
    db.run(`
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            website TEXT,
            message TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // BMI records table
    db.run(`
        CREATE TABLE IF NOT EXISTS bmi_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            height REAL NOT NULL,
            weight REAL NOT NULL,
            age INTEGER NOT NULL,
            sex TEXT NOT NULL,
            bmi_value REAL NOT NULL,
            category TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Registrations table
    db.run(`
        CREATE TABLE IF NOT EXISTS registrations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            phone TEXT NOT NULL,
            membership_plan TEXT NOT NULL,
            password TEXT NOT NULL,
            is_active INTEGER DEFAULT 1,
            registered_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    console.log('Database tables created successfully');
}

// Save database to file
function saveDatabase() {
    if (db) {
        const data = db.export();
        const buffer = Buffer.from(data);
        fs.writeFileSync(DB_PATH, buffer);
    }
}

// Get database instance
function getDatabase() {
    return db;
}

// Contact operations
const contactDB = {
    create: (contact) => {
        const stmt = db.prepare(`
            INSERT INTO contacts (name, email, website, message)
            VALUES (?, ?, ?, ?)
        `);
        stmt.run([contact.name, contact.email, contact.website || '', contact.message]);
        stmt.free();
        saveDatabase();

        const lastId = db.exec("SELECT last_insert_rowid() as id")[0].values[0][0];
        return { id: lastId, ...contact };
    },

    findAll: () => {
        const result = db.exec("SELECT * FROM contacts ORDER BY created_at DESC");
        if (result.length === 0) return [];

        const columns = result[0].columns;
        const values = result[0].values;

        return values.map(row => {
            const obj = {};
            columns.forEach((col, i) => {
                obj[col] = row[i];
            });
            return obj;
        });
    },

    findById: (id) => {
        const stmt = db.prepare("SELECT * FROM contacts WHERE id = ?");
        stmt.bind([id]);

        const hasRow = stmt.step();
        if (!hasRow) {
            stmt.free();
            return null;
        }

        const row = stmt.getAsObject();
        stmt.free();
        return row;
    },

    delete: (id) => {
        const stmt = db.prepare("DELETE FROM contacts WHERE id = ?");
        stmt.run([id]);
        stmt.free();
        saveDatabase();
        return true;
    }
};

// BMI operations
const bmiDB = {
    create: (bmi) => {
        const stmt = db.prepare(`
            INSERT INTO bmi_records (height, weight, age, sex, bmi_value, category)
            VALUES (?, ?, ?, ?, ?, ?)
        `);
        stmt.run([bmi.height, bmi.weight, bmi.age, bmi.sex, bmi.bmiValue, bmi.category]);
        stmt.free();
        saveDatabase();

        const lastId = db.exec("SELECT last_insert_rowid() as id")[0].values[0][0];
        return { id: lastId, ...bmi };
    },

    findAll: () => {
        const result = db.exec("SELECT * FROM bmi_records ORDER BY created_at DESC");
        if (result.length === 0) return [];

        const columns = result[0].columns;
        const values = result[0].values;

        return values.map(row => {
            const obj = {};
            columns.forEach((col, i) => {
                obj[col] = row[i];
            });
            return obj;
        });
    },

    getStats: () => {
        const result = db.exec(`
            SELECT category, COUNT(*) as count, AVG(bmi_value) as avgBMI
            FROM bmi_records
            GROUP BY category
        `);

        if (result.length === 0) return [];

        const columns = result[0].columns;
        const values = result[0].values;

        return values.map(row => {
            const obj = {};
            columns.forEach((col, i) => {
                obj[col] = row[i];
            });
            return obj;
        });
    }
};

// Registration operations
const registrationDB = {
    create: (registration) => {
        const stmt = db.prepare(`
            INSERT INTO registrations (full_name, email, phone, membership_plan, password)
            VALUES (?, ?, ?, ?, ?)
        `);
        stmt.run([
            registration.fullName,
            registration.email,
            registration.phone,
            registration.membershipPlan,
            registration.password
        ]);
        stmt.free();
        saveDatabase();

        const lastId = db.exec("SELECT last_insert_rowid() as id")[0].values[0][0];
        return { id: lastId, ...registration };
    },

    findByEmail: (email) => {
        const stmt = db.prepare("SELECT * FROM registrations WHERE email = ?");
        stmt.bind([email.toLowerCase()]);

        const hasRow = stmt.step();
        if (!hasRow) {
            stmt.free();
            return null;
        }

        const row = stmt.getAsObject();
        stmt.free();
        return row;
    },

    findById: (id) => {
        const stmt = db.prepare("SELECT * FROM registrations WHERE id = ?");
        stmt.bind([id]);

        const hasRow = stmt.step();
        if (!hasRow) {
            stmt.free();
            return null;
        }

        const row = stmt.getAsObject();
        stmt.free();
        return row;
    },

    findAll: () => {
        const result = db.exec("SELECT id, full_name, email, phone, membership_plan, is_active, registered_at FROM registrations ORDER BY registered_at DESC");
        if (result.length === 0) return [];

        const columns = result[0].columns;
        const values = result[0].values;

        return values.map(row => {
            const obj = {};
            columns.forEach((col, i) => {
                obj[col] = row[i];
            });
            return obj;
        });
    },

    update: (id, updateData) => {
        const fields = [];
        const values = [];

        if (updateData.fullName) {
            fields.push('full_name = ?');
            values.push(updateData.fullName);
        }
        if (updateData.phone) {
            fields.push('phone = ?');
            values.push(updateData.phone);
        }
        if (updateData.membershipPlan) {
            fields.push('membership_plan = ?');
            values.push(updateData.membershipPlan);
        }
        if (typeof updateData.isActive !== 'undefined') {
            fields.push('is_active = ?');
            values.push(updateData.isActive ? 1 : 0);
        }

        values.push(id);

        const stmt = db.prepare(`UPDATE registrations SET ${fields.join(', ')} WHERE id = ?`);
        stmt.run(values);
        stmt.free();
        saveDatabase();

        return registrationDB.findById(id);
    },

    delete: (id) => {
        const stmt = db.prepare("DELETE FROM registrations WHERE id = ?");
        stmt.run([id]);
        stmt.free();
        saveDatabase();
        return true;
    },

    getStats: () => {
        const totalResult = db.exec("SELECT COUNT(*) as total FROM registrations");
        const activeResult = db.exec("SELECT COUNT(*) as active FROM registrations WHERE is_active = 1");
        const planResult = db.exec(`
            SELECT membership_plan as _id, COUNT(*) as count
            FROM registrations
            GROUP BY membership_plan
        `);

        const total = totalResult[0].values[0][0];
        const active = activeResult[0].values[0][0];

        let planStats = [];
        if (planResult.length > 0) {
            const columns = planResult[0].columns;
            const values = planResult[0].values;
            planStats = values.map(row => ({
                _id: row[0],
                count: row[1]
            }));
        }

        return {
            totalMembers: total,
            activeMembers: active,
            inactiveMembers: total - active,
            planDistribution: planStats
        };
    }
};

module.exports = {
    initDatabase,
    getDatabase,
    saveDatabase,
    contactDB,
    bmiDB,
    registrationDB
};
