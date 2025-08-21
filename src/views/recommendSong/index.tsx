import React,{memo} from 'react'
import type { FC , ReactNode} from 'react'

interface IProps {
   children?: ReactNode;
}

const recommendSong: FC<IProps> = (props) => {
  return <div>recommendSong</div>
}
export default memo(recommendSong)