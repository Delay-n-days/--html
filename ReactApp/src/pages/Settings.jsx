import { Link } from 'react-router-dom'
import { useAppState } from '../context/AppContext'

function Settings() {
  const { theme, setTheme, notifications, setNotifications } = useAppState()

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>⚙️ 设置</h1>
      
      <div style={{ margin: '20px 0', textAlign: 'left', maxWidth: '300px', marginLeft: 'auto', marginRight: 'auto' }}>
        <div style={{ marginBottom: '15px' }}>
          <label>
            主题：
            <select 
              value={theme} 
              onChange={e => setTheme(e.target.value)}
              style={selectStyle}
            >
              <option value="light">浅色</option>
              <option value="dark">深色</option>
              <option value="auto">跟随系统</option>
            </select>
          </label>
        </div>
        
        <div>
          <label>
            <input 
              type="checkbox" 
              checked={notifications}
              onChange={e => setNotifications(e.target.checked)}
            />
            {' '}启用通知
          </label>
        </div>
      </div>

      <p style={{ color: '#888', fontSize: '14px' }}>
        当前设置：主题={theme}, 通知={notifications ? '开' : '关'}
      </p>
      
      <Link to="/" style={backStyle}>← 返回首页</Link>
    </div>
  )
}

const selectStyle = {
  marginLeft: '10px',
  padding: '5px 10px',
  borderRadius: '4px',
  border: '1px solid #ccc'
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

export default Settings
