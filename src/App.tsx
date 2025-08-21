import React,{Suspense} from 'react';
import {useRoutes,Link,useNavigate} from 'react-router-dom'
import './assets/css/index.less'
import './assets/css/navcss/index.less'
import './assets/css/reset.less'
import routes from './router'

function App() {
  const navigate = useNavigate();

  const btnRef = React.useRef(null)

  const [inputValue,setInputValue]=React.useState('')

  const handleChange = (e:any)=>{
    setInputValue(e.target.value)
    // console.log(e.target.value)
  }
  const handleKeyDown = (e:any)=>{
    if(e.keyCode === 13 && e.target.value!==''){
      searchKey(e.target.value)
    }
  }
  const searchKey = (name:string) => {
    if(name===''){
      alert('请输入搜索内容')
      return
    }
    // navigate(`/Playpage?name=${encodeURIComponent(name)}`);
    navigate('/Playpage',{state:{name}});
  }
  return (
    <div className="App">
      <div className="bigbox">
        <div className="navbox">
        <div className="nav">
          <h1 className="logo" />
            <div className="biaoti">
              <Link to='/discover'><em>发现音乐</em></Link>
              <Link to='/my'><em>我的音乐</em></Link>
              <Link to='/focus'><em>我的关注</em></Link>
              <Link to='/shop'><em>商城</em></Link>
              <Link to='/singer'><em>音乐人</em></Link>
              <Link to='/recommendSong'><em>云推歌</em></Link>
              <Link to='/download'><em>下载客户端</em></Link>
                <div className="inputbox">
                  <input type="text" className='inputtext' placeholder="音乐/视频/电台/用户" value={inputValue} 
                  onChange={(e)=>handleChange(e)}
                  onKeyDown={(e)=>{handleKeyDown(e)}}
                  />
                </div>
                <div>
                  <span className='inputbtn' id='searchbtn' ref={btnRef} onClick={()=>searchKey(inputValue)}>搜索</span>
                </div>
                <div>
                  <span className='login'>登录</span>
                </div>
            </div>
        </div>
      </div>
      </div>
      
      {/* 利用suspense包裹路由出口 只重新加载当前组件 无需全部加载 */}
      <Suspense fallback='loading...'>
         <div className="secondNavBox">
          <div className="secondNav">{useRoutes(routes)}</div>
          </div>
      </Suspense>
     
    </div>
  )
}

export default App;
