import { useState, useEffect } from 'react';
import { getEmployees, addEmployee } from '../api/employeeApi';
import { getDepartments } from '../api/departmentApi';

const emptyForm = {
  first_name: '', last_name: '', position: '', address: '',
  telephone: '', gender: '', hired_date: '', departement_code: '',
};

function Employee() {
  const [form, setForm] = useState(emptyForm);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const fetchAll = async () => {
    try {
      const [empRes, deptRes] = await Promise.all([getEmployees(), getDepartments()]);
      setEmployees(empRes.data);
      setDepartments(deptRes.data);
    } catch (_) {}
  };

  useEffect(() => { fetchAll(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage({ text: '', type: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const required = Object.values(form).every(Boolean);
    if (!required) {
      setMessage({ text: 'all fields are required', type: 'error' });
      return;
    }
    setLoading(true);
    try {
      await addEmployee(form);
      setMessage({ text: 'employee added successfully', type: 'success' });
      setForm(emptyForm);
      fetchAll();
    } catch (err) {
      setMessage({ text: err.response?.data?.message || 'failed to add employee', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">employee registration</h2>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { name: 'first_name', label: 'first name', type: 'text' },
            { name: 'last_name', label: 'last name', type: 'text' },
            { name: 'position', label: 'position', type: 'text' },
            { name: 'address', label: 'address', type: 'text' },
            { name: 'telephone', label: 'telephone', type: 'tel' },
            { name: 'hired_date', label: 'hired date', type: 'date' },
          ].map(({ name, label, type }) => (
            <div key={name}>
              <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
              <input
                name={name}
                type={type}
                value={form[name]}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          ))}

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">gender</label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">select gender</option>
              <option value="male">male</option>
              <option value="female">female</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">department</label>
            <select
              name="departement_code"
              value={form.departement_code}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">select department</option>
              {departments.map((d) => (
                <option key={d.departement_code} value={d.departement_code}>
                  {d.departement_name} ({d.departement_code})
                </option>
              ))}
            </select>
          </div>

          {message.text && (
            <p className={`sm:col-span-2 text-sm px-3 py-2 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
              {message.text}
            </p>
          )}

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
            >
              {loading ? 'saving...' : 'add employee'}
            </button>
          </div>
        </form>
      </div>

      {/* table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700">employees ({employees.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['#', 'name', 'position', 'telephone', 'gender', 'department', 'hired date'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {employees.map((e) => (
                <tr key={e.employee_number} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-500">{e.employee_number}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{e.first_name} {e.last_name}</td>
                  <td className="px-4 py-3 text-gray-600">{e.position}</td>
                  <td className="px-4 py-3 text-gray-600">{e.telephone}</td>
                  <td className="px-4 py-3 text-gray-600">{e.gender}</td>
                  <td className="px-4 py-3 text-gray-600">{e.departement_name}</td>
                  <td className="px-4 py-3 text-gray-600">{new Date(e.hired_date).toLocaleDateString()}</td>
                </tr>
              ))}
              {employees.length === 0 && (
                <tr><td colSpan={7} className="px-6 py-6 text-center text-gray-400 text-xs">no employees yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Employee;
