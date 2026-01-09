import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Home() {
  const { user, logout } = useAuth();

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
        textAlign: 'center',
        color: 'white',
        maxWidth: '600px'
      }}>
        <div style={{
          fontSize: '64px',
          marginBottom: '20px'
        }}>
          🔐
        </div>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          marginBottom: '16px',
          textShadow: '0 2px 10px rgba(0,0,0,0.2)'
        }}>
          Secure Authentication
        </h1>
        <p style={{
          fontSize: '20px',
          marginBottom: '40px',
          opacity: 0.9
        }}>
          Production-grade JWT authentication system built with React and Node.js
        </p>

        {user ? (
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            padding: '20px',
            borderRadius: '12px',
            marginBottom: '30px',
            backdropFilter: 'blur(10px)'
          }}>
            <p style={{ marginBottom: '16px', fontSize: '18px' }}>
              Welcome back, <strong>{user.name}</strong>!
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/dashboard" style={{ textDecoration: 'none' }}>
                <button style={{
                  padding: '12px 24px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#667eea',
                  backgroundColor: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}>
                  Go to Dashboard
                </button>
              </Link>
              <button
                onClick={logout}
                style={{
                  padding: '12px 24px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: 'white',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  border: '2px solid white',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = 'white';
                  e.target.style.color = '#667eea';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                  e.target.style.color = 'white';
                }}>
                Logout
              </button>
            </div>
          </div>
        ) : (
          <div style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link to="/signup" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '16px 32px',
                fontSize: '18px',
                fontWeight: '600',
                color: '#667eea',
                backgroundColor: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
              }}>
                Get Started
              </button>
            </Link>

            <Link to="/login" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '16px 32px',
                fontSize: '18px',
                fontWeight: '600',
                color: 'white',
                backgroundColor: 'transparent',
                border: '2px solid white',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = 'white';
                e.target.style.color = '#667eea';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = 'white';
              }}>
                Login
              </button>
            </Link>
          </div>
        )}

        <div style={{
          marginTop: '60px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '24px',
          opacity: 0.9
        }}>
          <div>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🔒</div>
            <div style={{ fontSize: '14px', fontWeight: '600' }}>Secure</div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>JWT tokens</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>⚡</div>
            <div style={{ fontSize: '14px', fontWeight: '600' }}>Fast</div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Optimized</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🎨</div>
            <div style={{ fontSize: '14px', fontWeight: '600' }}>Modern</div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Clean UI</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;