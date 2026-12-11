const API_URL = 'http://localhost:8080/api/employees'

export async function getEmployees(search = '') {
  const url = search ? `${API_URL}?search=${encodeURIComponent(search)}` : API_URL
  const response = await fetch(url)
  if (!response.ok) throw new Error('Could not load employees. Is the backend running?')
  return response.json()
}

export async function saveEmployee(employee, id = null) {
  const response = await fetch(id ? `${API_URL}/${id}` : API_URL, {
    method: id ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(employee)
  })
  const data = response.status === 204 ? null : await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || Object.values(data).join(', ') || 'Could not save employee')
  return data
}

export async function deleteEmployee(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
  if (!response.ok) throw new Error('Could not delete employee')
}
