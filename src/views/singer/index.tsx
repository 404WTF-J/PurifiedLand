import React,{memo} from 'react'
import type { FC , ReactNode} from 'react'

interface IProps {
   children?: ReactNode;
}

const singer: FC<IProps> = (props) => {
  return <div>音乐人</div>
}
export default memo(singer)