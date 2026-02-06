import './App.css';
import FileExplorer from './components/FileExplorer/FileExplorer';
import data from "../data.json";
import type { FileSystemItem } from './types/interface';

function App() {
  return (
      <div className='auto'>
      <FileExplorer data={data as FileSystemItem} />
      </div>
  )
}

export default App
