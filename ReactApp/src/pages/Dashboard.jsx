import { Link } from 'react-router-dom'
import { useAppState } from '../context/AppContext'

function Dashboard() {
  const { count, setCount } = useAppState()

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>📊 仪表盘</h1>
      <div style={{ margin: '20px 0' }}>
        <p>计数器: {count}</p>
        <button 
          onClick={() => setCount(c => c + 1)}
          style={buttonStyle}
        >
          点击 +1
        </button>
        <button 
          onClick={() => setCount(0)}
          style={{ ...buttonStyle, background: '#888', marginLeft: '10px' }}
        >
          重置
        </button>
      </div>
      <Link to="/" style={backStyle}>← 返回首页</Link>
    </div>
  )
}

const buttonStyle = {
  padding: '10px 20px',
  background: '#646cff',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '16px'
}

const backStyle = {
  display: 'inline-block',
  marginTop: '20px',
  padding: '10px 20px',
  background: '#333',
  color: 'white',
  borderRadius: '8px',
  textDecoration: 'none'
}

export default Dashboard
