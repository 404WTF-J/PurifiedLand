import React,{memo} from 'react'
import type { FC , ReactNode} from 'react'
interface IProps {
   children?: ReactNode;
}

const focus: FC<IProps> = (props) => {
  return <div>focus</div>
}
export default memo(focus)