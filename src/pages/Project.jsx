import GridLayout from 'react-grid-layout';
import '../Style/project.css';

export default function project() {
  const layout_Config = [
    { i: 'Pending', x: 0, y: 0, w: 2, h: 2, static: true },
    { i: 'To-Do', x: 2, y: 3, w: 2, h: 2, static: true },
    { i: 'Doing', x: 0, y: 6, w: 2, h: 2, static: true },
    { i: 'Completed', x: 0, y: 9, w: 2, h: 2, static: true },
    { i: 'dashboard', x: 0, y: 0, w: 2, h: 3, static: false },
    { i: 'main', x: 2, y: 0, w: 4, h: 3, static: false },
    { i: 'rightboard', x: 6, y: 0, w: 2, h: 10, static: false }
  ]

  return (
    <div className='Project-Container'>
      <GridLayout className="example-layout" layout={layout_Config} cols={12} rowHeight={30} width={1200}>
        <div className="Pending" key="Pending" style={{ background: '#ff4d4f' }}>
          <h1>Pending</h1>
        </div>
        <div className="To-Do" key="To-Do" style={{ background: '#ff4d41' }}>
          <h1>To Do</h1>
        </div>
        <div className="Doing" key="Doing" style={{ background: '#ff4d4f' }}>
          <h1>Doing</h1>
        </div>
        <div className="Completed" key="Completed" style={{ background: '#ff4d4f' }}>
          <h1>Completed</h1>
        </div>
        <div className="dashboard" key="dashboard" style={{ background: '#ff4d4f' }}>
          <h1>DashBoard</h1>
        </div>
        <div className="main" key="main" style={{ background: '#73d13d' }}>
          <h1>main-content</h1>
        </div>
        <div className="rightboard" key="rightboard" style={{ background: '#40a9ff' }}>
          <h1>rightboard</h1>
        </div>
      </GridLayout>
    </div>
  );
}