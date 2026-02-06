import { useState } from "react";
import type { FileSystemItem } from "../../types/interface";

const FileExplorer = ({data}: {data:FileSystemItem | FileSystemItem[]}) => {
  const [isOpen, setIsOpen] = useState(false);
  if (!data) return null;
  if (Array.isArray(data)) {
    return <>{data.map((item) => <FileExplorer key={item.name} data={item} />)}</>
  }
  if (data.type === "folder") {
    return <div style={{marginLeft: "25px"}}>
      <p onClick={() => setIsOpen(!isOpen)}><span>{isOpen ? "➖" : "➕"}</span>📂{data.name}</p>
      {data.children && isOpen ? <FileExplorer data={data?.children} /> : null}
    </div>
  }
  return (
    <div style={{marginLeft: "25px"}}>
      <p>📄{data.name}</p>
    </div>
  )
}

export default FileExplorer