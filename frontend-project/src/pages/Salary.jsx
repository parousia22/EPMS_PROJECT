import { useState, useEffect } from 'react';
import { getSalaries, addSalary, updateSalary, deleteSalary } from '../api/salaryApi';
import { getEmployees } from '../api/employeeApi';
import { getDepartments } from '../api/departmentApi';

const emptyForm = {
  gross_salary: '', total_deduction: '', month: '',
  employee_number: '', departement_code: '',
};

const MONTHS = [
  'january','february','march','april','may','june',
  'july','august','september','october','november','december',
];

function Salary() {
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const fetchAll = async () => {
    try {
      const [salRes, empRes, deptRes] = await Promise.all([
        getSalaries(), getEmployees(), getDepartments(),
      ]);
      setSalaries(salRes.data);
      setEmployees(empRes.data);
      setDepartments(deptRes.data);
    } catch (_) {}
  };

  useEffect(() => { fetchAll(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage({ text: '', type: '' });
  };

  const calcNet = () => {
    const g = parseFloat(form.gross_salary) || 0;
    const d = parseFloat(form.total_deduction) || 0;
    return g - d;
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
      if (editId) {
        await updateSalary(editId, form);
        setMessage({ text: 'salary updated successfully', type: 'success' });
        setEditId(null);
      } else {
        await addSalary(form);
        setMessage({ text: 'salary record added successfully', type: 'success' });
      }
      setForm(emptyForm);
      fetchAll();
    } catch (err) {
      setMessage({ text: err.response?.data?.message || 'operation failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (s) => {
    setEditId(s.salary_id);
    setForm({
      gross_salary: s.gross_salary,
      total_deduction: s.total_deduction,
      month: s.month,
      employee_number: s.employee_number,
      departement_code: s.departement_code,
    });
    setMessage({ text: '', type: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!confirm('delete this salary record?')) return;
    try {
      await deleteSalary(id);
      setMessage({ text: 'salary record deleted', type: 'success' });
      fetchAll();
    } catch (err) {
      setMessage({ text: err.response?.data?.message || 'delete failed', type: 'error' });
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setForm(emptyForm);
    setMessage({ text: '', type: '' });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">
        {editId ? 'edit salary record' : 'salary registration'}
      </h2>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">employee</label>
            <select
              name="employee_number"
              value={form.employee_number}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">select employee</option>
              {employees.map((e) => (
                <option key={e.employee_number} value={e.employee_number}>
                  {e.first_name} {e.last_name} (#{e.employee_number})
                </option>
              ))}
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
                  {d.departement_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">gross salary (rwf)</label>
            <input
              name="gross_salary"
              type="number"
              value={form.gross_salary}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">total deduction (rwf)</label>
            <input
              name="total_deduction"
              type="number"
              value={form.total_deduction}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">month</label>
            <select
              name="month"
              value={form.month}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">select month</option>
              {MONTHS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2 w-full">
              <span className="text-xs text-green-600 font-medium">net salary</span>
              <p className="text-lg font-bold text-green-700">
                {calcNet().toLocaleString()} rwf
              </p>
            </div>
          </div>

          {message.text && (
            <p className={`sm:col-span-2 text-sm px-3 py-2 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
              {message.text}
            </p>
          )}

          <div className="sm:col-span-2 flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
            >
              {loading ? 'saving...' : editId ? 'update salary' : 'add salary'}
            </button>
            {editId && (
              <button
                type="button"
                onClick={handleCancel}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium px-5 py-2 rounded-lg transition-colors"
              >
                cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700">salary records ({salaries.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['employee', 'department', 'gross (rwf)', 'deduction (rwf)', 'net (rwf)', 'month', 'actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {salaries.map((s) => (
                <tr key={s.salary_id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-800">{s.first_name} {s.last_name}</td>
                  <td className="px-4 py-3 text-gray-600">{s.departement_name}</td>
                  <td className="px-4 py-3 text-gray-600">{Number(s.gross_salary).toLocaleString()}</td>
                  <td className="px-4 py-3 text-red-500">{Number(s.total_deduction).toLocaleString()}</td>
                  <td className="px-4 py-3 font-semibold text-green-700">{Number(s.net_salary).toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-600 capitalize">{s.month}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <button
                      onClick={() => handleEdit(s)}
                      className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-1 rounded-md transition-colors"
                    >
                      edit
                    </button>
                    <button
                      onClick={() => handleDelete(s.salary_id)}
                      className="text-xs bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1 rounded-md transition-colors"
                    >
                      delete
                    </button>
                  </td>
                </tr>
              ))}
              {salaries.length === 0 && (
                <tr><td colSpan={7} className="px-6 py-6 text-center text-gray-400 text-xs">no salary records yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Salary;
