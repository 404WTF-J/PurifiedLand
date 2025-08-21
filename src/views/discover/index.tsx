import React,{memo,Suspense} from 'react'
import type { FC , ReactNode} from 'react'
import { Outlet,Link } from 'react-router-dom'
import '@/assets/discovercss/index.less'
interface IProps {
   children?: ReactNode;
}

const discover: FC<IProps> = (props) => {
  return (
    <div className="discoverChild-box">
      <div className="discoverChild">
        <Link to="/discover/recommend">推荐</Link>
        <Link to="/discover/ranking">排行榜</Link>
        <Link to="/discover/songs">歌单</Link>
        <Link to="/discover/djradio">主播电台</Link>
        <Link to="/discover/artist">歌手</Link>
        <Link to="/discover/album">新碟上架</Link>
      </div>
      {/* Suspense 组件是用于延迟加载组件 */}
      <Suspense>
        {/* Outlet 组件是 React Router v6 的新功能，
        它允许你在父路由的组件中嵌套显示子路由的内容 */}
        <div className="conetentbox">
          <Outlet />
        </div>
      </Suspense>
    </div>
  )
}
export default memo(discover)