import { Link } from 'react-router-dom'

function About() {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>📖 关于页面</h1>
      <p>这是一个使用 HashRouter 的 React 应用</p>
      <p>可以在 file:// 协议下正常工作！</p>
      <Link to="/" style={backStyle}>← 返回首页</Link>
    </div>
  )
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

export default About
