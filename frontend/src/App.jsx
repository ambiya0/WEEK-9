
import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/persons'

function App() {
  const [persons, setPersons] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    salary: ''
  })

  async function fetchPersons() {
    try {
      setError('')
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Could not load employee records')
      }

      const data = await response.json()
      setPersons(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPersons()
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          age: Number(form.age),
          gender: form.gender,
          salary: Number(form.salary)
        })
      })

      if (!response.ok) {
        throw new Error('Could not add employee')
      }

      setForm({ name: '', age: '', gender: '', salary: '' })
      await fetchPersons()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="container">
      <h1>Employee Management System</h1>
      <p className="subtitle">Manage your employee records</p>

      <section className="form-section">
        <h2>Add New Employee</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Employee name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="age"
            type="number"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            required
          />

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input
            name="salary"
            type="number"
            placeholder="Salary"
            value={form.salary}
            onChange={handleChange}
            required
          />

          <button type="submit">Add Employee</button>
        </form>
      </section>

      <section className="table-section">
        <h2>Employee Records</h2>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p>Loading employees...</p>
        ) : persons.length === 0 ? (
          <p>No employee records found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Salary</th>
              </tr>
            </thead>

            <tbody>
              {persons.map((person) => (
                <tr key={person._id}>
                  <td>{person.name}</td>
                  <td>{person.age}</td>
                  <td>{person.gender}</td>
                  <td>{person.salary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  )
}

export default App
