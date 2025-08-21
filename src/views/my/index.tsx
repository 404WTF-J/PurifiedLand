import React,{memo} from 'react'
import type { FC , ReactNode} from 'react'

interface IProps {
   children?: ReactNode;
}

const my: FC<IProps> = (props) => {
  return <div>my</div>
}
export default memo(my)