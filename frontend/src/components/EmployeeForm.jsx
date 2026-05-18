import { useState } from 'react';
import toast from 'react-hot-toast';
import { X, User, Mail, Building2, Code2, BarChart3, Briefcase, Plus } from 'lucide-react';
import api from '../services/api';
import LoadingSpinner from './LoadingSpinner';

const DEPARTMENTS = ['Development', 'Testing', 'Design', 'Marketing', 'HR', 'Finance', 'Operations', 'Sales'];

const EmployeeForm = ({ employee, onClose, onSuccess }) => {
  const isEdit = !!employee;
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: employee?.name || '',
    email: employee?.email || '',
    department: employee?.department || 'Development',
    skills: employee?.skills?.join(', ') || '',
    performanceScore: employee?.performanceScore ?? '',
    experience: employee?.experience ?? '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.department || form.performanceScore === '') {
      toast.error('Please fill in all required fields');
      return;
    }

    const score = Number(form.performanceScore);
    if (score < 0 || score > 100) {
      toast.error('Performance score must be between 0 and 100');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        department: form.department,
        skills: form.skills,
        performanceScore: score,
        experience: Number(form.experience) || 0,
      };

      if (isEdit) {
        await api.put(`/employees/${employee._id}`, payload);
        toast.success('Employee updated successfully!');
      } else {
        await api.post('/employees', payload);
        toast.success('Employee added successfully!');
      }

      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'e.g. Aman Verma', icon: User, required: true },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'e.g. aman@company.com', icon: Mail, required: true },
  ];

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        {/* Header */}
        <div
          className="flex items-center justify-between p-6 pb-4"
          style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #14b8a6, #ea580c)' }}
            >
              <Plus className="w-5 h-5 text-surface-text" />
            </div>
            <div>
              <h2 className="font-display font-bold text-surface-text text-lg">
                {isEdit ? 'Edit Employee' : 'Add New Employee'}
              </h2>
              <p className="text-xs text-surface-muted">Fill in the employee details below</p>
            </div>
          </div>
          <button onClick={onClose} className="btn-ghost p-2">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Name & Email */}
          {fields.map(({ name, label, type, placeholder, icon: Icon, required }) => (
            <div key={name}>
              <label className="input-label flex items-center gap-1.5">
                <Icon className="w-3 h-3" />
                {label} {required && <span className="text-red-400">*</span>}
              </label>
              <input
                type={type}
                name={name}
                value={form[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className="input-field"
                required={required}
              />
            </div>
          ))}

          {/* Department */}
          <div>
            <label className="input-label flex items-center gap-1.5">
              <Building2 className="w-3 h-3" />
              Department <span className="text-red-400">*</span>
            </label>
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              className="input-field"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d} style={{ background: '#ffffff' }}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Skills */}
          <div>
            <label className="input-label flex items-center gap-1.5">
              <Code2 className="w-3 h-3" />
              Skills
              <span className="text-surface-muted font-normal normal-case text-[10px] ml-1">(comma-separated)</span>
            </label>
            <input
              type="text"
              name="skills"
              value={form.skills}
              onChange={handleChange}
              placeholder="e.g. React, Node.js, MongoDB, Docker"
              className="input-field"
            />
            {form.skills && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.skills.split(',').map((s, i) => s.trim() && (
                  <span key={i} className="skill-chip">{s.trim()}</span>
                ))}
              </div>
            )}
          </div>

          {/* Score & Experience */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="input-label flex items-center gap-1.5">
                <BarChart3 className="w-3 h-3" />
                Performance Score <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                name="performanceScore"
                value={form.performanceScore}
                onChange={handleChange}
                placeholder="0–100"
                min="0"
                max="100"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="input-label flex items-center gap-1.5">
                <Briefcase className="w-3 h-3" />
                Experience (yrs)
              </label>
              <input
                type="number"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                placeholder="e.g. 3"
                min="0"
                className="input-field"
              />
            </div>
          </div>

          {/* Actions */}
          <div
            className="flex gap-3 pt-4"
            style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}
          >
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
              {loading ? (
                <LoadingSpinner size="sm" />
              ) : isEdit ? (
                'Update Employee'
              ) : (
                'Add Employee'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
