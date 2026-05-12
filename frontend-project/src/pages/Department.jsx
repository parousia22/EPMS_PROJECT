import { useState, useEffect } from 'react';
import { getDepartments, addDepartment } from '../api/departmentApi';

const emptyForm = { departement_code: '', departement_name: '', gross_salary: '' };

function Department() {
  const [form, setForm] = useState(emptyForm);
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const fetchDepartments = async () => {
    try {
      const res = await getDepartments();
      setDepartments(res.data);
    } catch (_) {}
  };

  useEffect(() => { fetchDepartments(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage({ text: '', type: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.departement_code || !form.departement_name || !form.gross_salary) {
      setMessage({ text: 'all fields are required', type: 'error' });
      return;
    }
    setLoading(true);
    try {
      await addDepartment(form);
      setMessage({ text: 'department added successfully', type: 'success' });
      setForm(emptyForm);
      fetchDepartments();
    } catch (err) {
      setMessage({ text: err.response?.data?.message || 'failed to add department', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">department registration</h2>

      {/* form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">department code</label>
            <input
              name="departement_code"
              value={form.departement_code}
              onChange={handleChange}
              placeholder="e.g. cw"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">department name</label>
            <input
              name="departement_name"
              value={form.departement_name}
              onChange={handleChange}
              placeholder="e.g. carwash"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">gross salary (rwf)</label>
            <input
              name="gross_salary"
              type="number"
              value={form.gross_salary}
              onChange={handleChange}
              placeholder="e.g. 300000"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {message.text && (
            <p className={`sm:col-span-3 text-sm px-3 py-2 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
              {message.text}
            </p>
          )}

          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
            >
              {loading ? 'saving...' : 'add department'}
            </button>
          </div>
        </form>
      </div>

      {/* table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700">departments ({departments.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['code', 'name', 'gross salary (rwf)'].map((h) => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {departments.map((d) => (
                <tr key={d.departement_code} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3 font-medium text-gray-800">{d.departement_code}</td>
                  <td className="px-6 py-3 text-gray-600">{d.departement_name}</td>
                  <td className="px-6 py-3 text-gray-600">{Number(d.gross_salary).toLocaleString()}</td>
                </tr>
              ))}
              {departments.length === 0 && (
                <tr><td colSpan={3} className="px-6 py-6 text-center text-gray-400 text-xs">no departments yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Department;
