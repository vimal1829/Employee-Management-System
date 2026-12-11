import { useEffect, useMemo, useState } from 'react'
import { deleteEmployee, getEmployees, saveEmployee } from './api'

const emptyForm = { name: '', email: '', phone: '', department: 'Engineering', designation: '', salary: '', status: 'Active' }

export default function App() {
  const [employees, setEmployees] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function loadEmployees(term = search) {
    try { setError(''); setEmployees(await getEmployees(term)) }
    catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { loadEmployees('') }, [])

  const departments = useMemo(() => ['Engineering', 'Human Resources', 'Finance', 'Sales', 'Marketing', 'Operations'], [])
  const activeCount = employees.filter(e => e.status === 'Active').length

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    try {
      const payload = { ...form, salary: Number(form.salary) }
      await saveEmployee(payload, editingId)
      setForm(emptyForm); setEditingId(null)
      await loadEmployees()
    } catch (e) { setError(e.message) }
  }

  function editEmployee(employee) {
    setEditingId(employee.id)
    setForm({ ...employee, salary: String(employee.salary) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function removeEmployee(id) {
    if (!window.confirm('Are you sure you want to delete this employee?')) return
    try { await deleteEmployee(id); await loadEmployees() }
    catch (e) { setError(e.message) }
  }

  function cancelEdit() { setEditingId(null); setForm(emptyForm) }

  return (
    <main className="container">
      <header className="topbar">
        <div><p className="eyebrow">PEOPLE OPERATIONS</p><h1>Employee Management</h1><p className="subtitle">Manage your team in one simple workspace.</p></div>
        <div className="brand-mark">EMS</div>
      </header>

      <section className="stats">
        <article className="stat-card"><span>Total employees</span><strong>{employees.length}</strong></article>
        <article className="stat-card"><span>Active employees</span><strong>{activeCount}</strong></article>
        <article className="stat-card"><span>Departments</span><strong>{new Set(employees.map(e => e.department)).size}</strong></article>
      </section>

      {error && <div className="alert">{error}</div>}

      <section className="panel">
        <div className="section-heading"><div><p className="eyebrow">EMPLOYEE DETAILS</p><h2>{editingId ? 'Update employee' : 'Add a new employee'}</h2></div></div>
        <form className="employee-form" onSubmit={handleSubmit}>
          <label>Full name<input name="name" value={form.name} onChange={updateField} placeholder="e.g. Priya Kumar" required maxLength="100" /></label>
          <label>Email address<input type="email" name="email" value={form.email} onChange={updateField} placeholder="name@company.com" required /></label>
          <label>Phone number<input name="phone" value={form.phone} onChange={updateField} placeholder="Phone number" required /></label>
          <label>Department<select name="department" value={form.department} onChange={updateField}>{departments.map(d => <option key={d}>{d}</option>)}</select></label>
          <label>Designation<input name="designation" value={form.designation} onChange={updateField} placeholder="e.g. Software Engineer" required /></label>
          <label>Monthly salary (₹)<input type="number" min="0" step="0.01" name="salary" value={form.salary} onChange={updateField} placeholder="35000" required /></label>
          <label>Status<select name="status" value={form.status} onChange={updateField}><option>Active</option><option>Inactive</option></select></label>
          <div className="form-actions"><button className="primary" type="submit">{editingId ? 'Save changes' : 'Add employee'}</button>{editingId && <button className="secondary" type="button" onClick={cancelEdit}>Cancel</button>}</div>
        </form>
      </section>

      <section className="panel">
        <div className="list-heading"><div><p className="eyebrow">TEAM DIRECTORY</p><h2>All employees</h2></div><input className="search" value={search} onChange={e => { setSearch(e.target.value); loadEmployees(e.target.value) }} placeholder="Search name, email or department..." /></div>
        {loading ? <p className="empty">Loading employees...</p> : employees.length === 0 ? <p className="empty">No employees found. Add your first employee above.</p> : (
          <div className="table-wrap"><table><thead><tr><th>Employee</th><th>Department</th><th>Designation</th><th>Salary</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>{employees.map(e => <tr key={e.id}><td><strong>{e.name}</strong><small>{e.email}</small></td><td>{e.department}</td><td>{e.designation}</td><td>₹{Number(e.salary).toLocaleString('en-IN')}</td><td><span className={`badge ${e.status === 'Active' ? 'active' : 'inactive'}`}>{e.status}</span></td><td className="actions"><button onClick={() => editEmployee(e)}>Edit</button><button className="delete" onClick={() => removeEmployee(e.id)}>Delete</button></td></tr>)}</tbody>
          </table></div>
        )}
      </section>
      <footer>Employee Management System · Built with React, Spring Boot and MySQL</footer>
    </main>
  )
}
