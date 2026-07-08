import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getModels } from '../api/client';
import AdminUploadForm from '../components/AdminUploadForm';
import AdminModelTable from '../components/AdminModelTable';

export default function AdminDashboard() {
  const [models, setModels] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) {
      navigate('/admin');
      return;
    }
    getModels().then(setModels);
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  }

  return (
    <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout}>Log Out</button>
      </div>

      <AdminUploadForm onUploaded={(newModel) => setModels((prev) => [newModel, ...prev])} />

      <h3>Manage Models</h3>
      <AdminModelTable models={models} onChange={setModels} />
    </div>
  );
}
