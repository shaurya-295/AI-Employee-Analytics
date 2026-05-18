import { useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import EmployeeCard from '../components/EmployeeCard';
import EmployeeForm from '../components/EmployeeForm';
import SearchFilter from '../components/SearchFilter';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { Plus, Users, AlertTriangle } from 'lucide-react';

const EmployeesPage = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchEmployees = useCallback(async (filters = {}) => {
    setLoading(true);
    try {
      const hasFilters = Object.values(filters).some((v) => v !== '' && v !== undefined);
      let res;
      if (hasFilters) {
        const params = new URLSearchParams(filters).toString();
        res = await api.get(`/employees/search?${params}`);
      } else {
        res = await api.get('/employees');
      }
      setEmployees(res.data.employees || []);
    } catch (err) {
      toast.error('Failed to load employees');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/employees/${id}`);
      toast.success('Employee removed');
      setConfirmDelete(null);
      fetchEmployees();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleEdit = (emp) => {
    setEditEmployee(emp);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditEmployee(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditEmployee(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-surface-text">Employee Management</h1>
          <p className="text-surface-muted text-sm mt-1">
            {employees.length} employee{employees.length !== 1 ? 's' : ''} in the system
          </p>
        </div>
        <button onClick={handleAddNew} className="btn-primary">
          <Plus className="w-4 h-4" />
          Add Employee
        </button>
      </div>

      {/* Search & Filter */}
      <SearchFilter onFilter={fetchEmployees} />

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center py-24">
          <LoadingSpinner size="xl" text="Loading employees..." />
        </div>
      ) : employees.length === 0 ? (
        <div className="text-center py-24 glass-card-static">
          <Users className="w-16 h-16 text-surface-muted mx-auto mb-4" />
          <h3 className="font-display font-semibold text-surface-muted text-xl mb-2">No Employees Found</h3>
          <p className="text-surface-muted text-sm mb-6">Add your first employee to get started with performance analytics.</p>
          <button onClick={handleAddNew} className="btn-primary mx-auto">
            <Plus className="w-4 h-4" /> Add First Employee
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {employees.map((emp) => (
            <EmployeeCard
              key={emp._id}
              employee={emp}
              onEdit={handleEdit}
              onDelete={(id) => setConfirmDelete(id)}
            />
          ))}
        </div>
      )}

      {/* Employee Form Modal */}
      {showForm && (
        <EmployeeForm
          employee={editEmployee}
          onClose={handleFormClose}
          onSuccess={() => fetchEmployees()}
        />
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="modal-overlay">
          <div className="glass-card-static p-8 w-full max-w-sm text-center animate-scale-in">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: 'rgba(244,63,94,0.15)', border: '1px solid rgba(244,63,94,0.3)' }}>
              <AlertTriangle className="w-7 h-7 text-red-400" />
            </div>
            <h3 className="font-display font-bold text-surface-text text-xl mb-2">Delete Employee?</h3>
            <p className="text-surface-muted text-sm mb-6">This action cannot be undone. The employee record will be permanently removed.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={() => handleDelete(confirmDelete)} className="btn-danger flex-1 justify-center">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeesPage;
