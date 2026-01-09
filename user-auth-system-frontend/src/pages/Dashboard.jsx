import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '600px',
        width: '100%'
      }}>
        {/* Profile Card */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '30px',
            paddingBottom: '20px',
            borderBottom: '2px solid #e2e8f0'
          }}>
            <h1 style={{
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#1a202c',
              margin: 0
            }}>
              Profile
            </h1>
            <button
              onClick={handleLogout}
              style={{
                padding: '10px 20px',
                backgroundColor: '#e53e3e',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = '#c53030';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = '#e53e3e';
              }}
            >
              Logout
            </button>
          </div>

          <div style={{ display: 'grid', gap: '20px' }}>
            <div>
              <div style={{
                fontSize: '12px',
                fontWeight: '600',
                color: '#718096',
                marginBottom: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>Name</div>
              <div style={{
                fontSize: '18px',
                color: '#1a202c',
                fontWeight: '500'
              }}>{user?.name}</div>
            </div>

            <div>
              <div style={{
                fontSize: '12px',
                fontWeight: '600',
                color: '#718096',
                marginBottom: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>Email</div>
              <div style={{
                fontSize: '18px',
                color: '#1a202c',
                fontWeight: '500'
              }}>{user?.email}</div>
            </div>

            <div>
              <div style={{
                fontSize: '12px',
                fontWeight: '600',
                color: '#718096',
                marginBottom: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>Role</div>
              <span style={{
                backgroundColor: '#667eea',
                color: 'white',
                padding: '6px 14px',
                borderRadius: '12px',
                fontSize: '13px',
                fontWeight: '600',
                textTransform: 'uppercase',
                display: 'inline-block'
              }}>
                {user?.role}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;