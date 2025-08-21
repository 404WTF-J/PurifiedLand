import React,{memo} from 'react'
import type { FC , ReactNode} from 'react'
interface IProps {
   children?: ReactNode;
}

const download: FC<IProps> = (props) => {
  return <div>download</div>
}
export default memo(download)