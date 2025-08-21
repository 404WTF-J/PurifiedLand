import React,{memo} from 'react'
import type { FC , ReactNode} from 'react'

interface IProps {
   children?: ReactNode;
}

const shop: FC<IProps> = (props) => {
  return <div>商城</div>
}
export default memo(shop)