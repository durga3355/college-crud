
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:3000';

function App() {
    const [activeTab, setActiveTab] = useState('student');

    const [students, setStudents] = useState([]);
    const [staff, setStaff] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [parents, setParents] = useState([]);

    const [search, setSearch] = useState('');
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const emptyForms = {
        student: { name: '' },
        staff: {
            name: '',
            age: '',
            email: '',
            department: ''
        },
        department: {
            departmentName: '',
            departmentCode: '',
            hod: ''
        },
        parent: {
            age: '',
            student: ''
        }
    };

    const [form, setForm] = useState(emptyForms.student);

    const titles = {
        student: 'Student Management',
        staff: 'Staff Management',
        department: 'Department Management',
        parent: 'Parent Management'
    };

    const fields = {
        student: ['name'],
        staff: ['name', 'age', 'email', 'department'],
        department: ['departmentName', 'departmentCode', 'hod'],
        parent: ['age', 'student']
    };

    const labels = {
        name: 'Name',
        age: 'Age',
        email: 'Email',
        department: 'Department',
        departmentName: 'Department Name',
        departmentCode: 'Department Code',
        hod: 'HOD',
        student: 'Student'
    };

    // HANDLE DIFFERENT API RESPONSE FORMATS
    const extractArray = (response, keys) => {
        const result = response.data;

        if (Array.isArray(result)) {
            return result;
        }

        if (Array.isArray(result?.data)) {
            return result.data;
        }

        for (const key of keys) {
            if (Array.isArray(result?.[key])) {
                return result[key];
            }
        }

        return [];
    };

    // GET ALL DATA
    const loadData = async () => {
        setLoading(true);

        try {
            const results = await Promise.allSettled([
                axios.get(`${API}/student`),
                axios.get(`${API}/staff`),
                axios.get(`${API}/department`),
                axios.get(`${API}/parent`)
            ]);

            if (results[0].status === 'fulfilled') {
                setStudents(
                    extractArray(results[0].value, [
                        'students',
                        'student'
                    ])
                );
            } else {
                console.log('Student GET Error:', results[0].reason);
            }

            if (results[1].status === 'fulfilled') {
                setStaff(
                    extractArray(results[1].value, [
                        'staff',
                        'staffs'
                    ])
                );
            } else {
                console.log('Staff GET Error:', results[1].reason);
            }

            if (results[2].status === 'fulfilled') {
                setDepartments(
                    extractArray(results[2].value, [
                        'departments',
                        'department'
                    ])
                );
            } else {
                console.log('Department GET Error:', results[2].reason);
            }

            if (results[3].status === 'fulfilled') {
                setParents(
                    extractArray(results[3].value, [
                        'parents',
                        'parent'
                    ])
                );
            } else {
                console.log('Parent GET Error:', results[3].reason);
            }

        } catch (error) {
            console.log('Loading Error:', error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const data = {
        student: students,
        staff: staff,
        department: departments,
        parent: parents
    };

    // INPUT CHANGE
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // ADD AND UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const url = `${API}/${activeTab}`;

            // Do not send empty department reference
            const payload = { ...form };

            if (activeTab === 'staff' && !payload.department) {
                delete payload.department;
            }

            if (editId) {
                await axios.put(`${url}/${editId}`, payload);
                setMessage('Record Updated Successfully!');
            } else {
                await axios.post(url, payload);
                setMessage('Record Added Successfully!');
            }

            setForm(emptyForms[activeTab]);
            setEditId(null);

            await loadData();

        } catch (error) {
            console.log(
                'Submit Error:',
                error.response?.data || error.message
            );

            setMessage(
                error.response?.data?.error ||
                error.response?.data?.message ||
                'Operation Failed!'
            );
        }
    };

    // EDIT
    const handleEdit = (item) => {
        const updatedForm = {};

        fields[activeTab].forEach((field) => {
            const value = item[field];

            if (value && typeof value === 'object' && value._id) {
                updatedForm[field] = value._id;
            } else {
                updatedForm[field] = value ?? '';
            }
        });

        setForm(updatedForm);
        setEditId(item._id);
        setMessage('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // DELETE
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete?')) {
            return;
        }

        try {
            await axios.delete(`${API}/${activeTab}/${id}`);

            setMessage('Record Deleted Successfully!');

            await loadData();

        } catch (error) {
            console.log(error.response?.data || error.message);

            setMessage(
                error.response?.data?.message ||
                'Delete Failed!'
            );
        }
    };

    // CANCEL EDIT
    const cancelEdit = () => {
        setEditId(null);
        setForm(emptyForms[activeTab]);
        setMessage('');
    };

    // CHANGE MODULE
    const changeTab = (tab) => {
        setActiveTab(tab);
        setForm(emptyForms[tab]);
        setEditId(null);
        setSearch('');
        setMessage('');
    };

    // DISPLAY RELATIONSHIP VALUES
    const getValue = (item, field) => {
        const value = item[field];

        if (field === 'department') {
            if (value && typeof value === 'object') {
                return value.departmentName || value._id;
            }

            return departments.find(
                d => d._id === value
            )?.departmentName || value || '-';
        }

        if (field === 'hod') {
            if (value && typeof value === 'object') {
                return value.name || value._id;
            }

            return staff.find(
                s => s._id === value
            )?.name || value || '-';
        }

        if (field === 'student') {
            if (value && typeof value === 'object') {
                return value.name || value._id;
            }

            return students.find(
                s => s._id === value
            )?.name || value || '-';
        }

        return value ?? '-';
    };

    // SEARCH
    const filteredData = data[activeTab].filter(item =>
        fields[activeTab].some(field =>
            String(getValue(item, field))
                .toLowerCase()
                .includes(search.toLowerCase())
        )
    );

    return (
        <div className="dashboard">

            {/* SIDEBAR */}
            <aside className="sidebar">

                <h2 className="logo">CMS</h2>

                <p className="side-label">MAIN MENU</p>

                {Object.keys(titles).map(tab => (
                    <button
                        key={tab}
                        className={`nav-btn ${
                            activeTab === tab ? 'active' : ''
                        }`}
                        onClick={() => changeTab(tab)}
                    >
                        {tab === 'student' && '🎓 '}
                        {tab === 'staff' && '👨‍🏫 '}
                        {tab === 'department' && '🏢 '}
                        {tab === 'parent' && '👪 '}

                        {titles[tab]}
                    </button>
                ))}

            </aside>

            {/* MAIN CONTENT */}
            <main className="main-content">

                <header className="topbar">

                    <div>
                        <h1>College Management System</h1>
                        <p>Manage your college records easily</p>
                    </div>

                    <span className="admin">
                        Admin Panel
                    </span>

                </header>

                {/* DASHBOARD CARDS */}
                <section className="summary">

                    <div className="summary-card">
                        <span>🎓 Students</span>
                        <h2>{students.length}</h2>
                    </div>

                    <div className="summary-card">
                        <span>👨‍🏫 Staff</span>
                        <h2>{staff.length}</h2>
                    </div>

                    <div className="summary-card">
                        <span>🏢 Departments</span>
                        <h2>{departments.length}</h2>
                    </div>

                    <div className="summary-card">
                        <span>👪 Parents</span>
                        <h2>{parents.length}</h2>
                    </div>

                </section>

                {/* ADD / UPDATE FORM */}
                <section className="content-card">

                    <h2>
                        {editId ? 'Update ' : 'Add '}
                        {titles[activeTab].replace(' Management', '')}
                    </h2>

                    <form
                        onSubmit={handleSubmit}
                        className="data-form"
                    >

                        {fields[activeTab].map(field => (

                            <div className="form-group" key={field}>

                                <label>{labels[field]}</label>

                                {/* STAFF DEPARTMENT DROPDOWN */}
                                {field === 'department' ? (

                                    <select
                                        name="department"
                                        value={form.department || ''}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Department (Optional)
                                        </option>

                                        {departments.map(d => (
                                            <option
                                                key={d._id}
                                                value={d._id}
                                            >
                                                {d.departmentName}
                                            </option>
                                        ))}
                                    </select>

                                ) : field === 'hod' ? (

                                    /* DEPARTMENT HOD DROPDOWN */
                                    <select
                                        name="hod"
                                        value={form.hod || ''}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">
                                            Select HOD
                                        </option>

                                        {staff.map(s => (
                                            <option
                                                key={s._id}
                                                value={s._id}
                                            >
                                                {s.name}
                                            </option>
                                        ))}
                                    </select>

                                ) : field === 'student' ? (

                                    /* PARENT STUDENT DROPDOWN */
                                    <select
                                        name="student"
                                        value={form.student || ''}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">
                                            Select Student
                                        </option>

                                        {students.map(s => (
                                            <option
                                                key={s._id}
                                                value={s._id}
                                            >
                                                {s.name}
                                            </option>
                                        ))}
                                    </select>

                                ) : (

                                    /* TEXT INPUT */
                                    <input
                                        type={
                                            field === 'age'
                                                ? 'number'
                                                : field === 'email'
                                                ? 'email'
                                                : 'text'
                                        }
                                        name={field}
                                        placeholder={`Enter ${labels[field]}`}
                                        value={form[field] || ''}
                                        onChange={handleChange}
                                        required
                                    />

                                )}

                            </div>

                        ))}

                        <div className="form-actions">

                            <button
                                type="submit"
                                className="primary-btn"
                            >
                                {editId ? 'Update Record' : 'Add Record'}
                            </button>

                            {editId && (
                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={cancelEdit}
                                >
                                    Cancel
                                </button>
                            )}

                        </div>

                    </form>

                    {message && (
                        <div className="message">
                            {message}
                        </div>
                    )}

                </section>

                {/* DATA TABLE */}
                <section className="content-card">

                    <div className="table-heading">

                        <h2>
                            {titles[activeTab]} List
                        </h2>

                        <div className="table-tools">

                            <input
                                className="search-box"
                                type="search"
                                placeholder="Search records..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />

                            <button
                                type="button"
                                className="primary-btn"
                                onClick={loadData}
                            >
                                {loading ? 'Loading...' : 'Refresh Data'}
                            </button>

                        </div>

                    </div>

                    <div className="table-container">

                        <table>

                            <thead>
                                <tr>

                                    {fields[activeTab].map(field => (
                                        <th key={field}>
                                            {labels[field]}
                                        </th>
                                    ))}

                                    <th>Actions</th>

                                </tr>
                            </thead>

                            <tbody>

                                {filteredData.map(item => (

                                    <tr key={item._id}>

                                        {fields[activeTab].map(field => (
                                            <td key={field}>
                                                {getValue(item, field)}
                                            </td>
                                        ))}

                                        <td className="actions">

                                            <button
                                                type="button"
                                                className="edit-btn"
                                                onClick={() => handleEdit(item)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                className="delete-btn"
                                                onClick={() => handleDelete(item._id)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                                {filteredData.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={
                                                fields[activeTab].length + 1
                                            }
                                            className="empty"
                                        >
                                            No Records Found
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default App;
