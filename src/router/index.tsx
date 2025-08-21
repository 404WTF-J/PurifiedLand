import React,{lazy} from "react";
import { RouteObject,Navigate } from "react-router-dom";

// import Discover from '@/views/discover/index'
// import Focus from "@/views/focus";
// import Download from "@/views/download";
// import My from "@/views/my";

//路由懒加载方式  这样打包时就不会打包到一起
const Discover = lazy(()=>import ('@/views/discover/index'))
const Recommend = lazy(()=>import ('@/views/discover/c-views/recommend'))
const Ranking = lazy(()=>import ('@/views/discover/c-views/ranking'))
const Songs = lazy(()=>import ('@/views/discover/c-views/songs'))
const Djradio = lazy(()=>import ('@/views/discover/c-views/djradio'))
const Artist = lazy(()=>import ('@/views/discover/c-views/artist'))
const Album = lazy(()=>import ('@/views/discover/c-views/album'))

const Focus = lazy(()=>import ('@/views/focus'))
const Download = lazy(()=>import ('@/views/download'))
const My = lazy(()=>import ('@/views/my'))
const RecommendSong = lazy(()=>import ('@/views/recommendSong'))
const Shop = lazy(()=>import ('@/views/shop'))
const Singer = lazy(()=>import ('@/views/singer'))

const PlayPage = lazy(()=>import ('@/views/playPage'))

const routes:RouteObject[] = [
    {
        path: '/',
        element: <Navigate to='/discover' />, // 默认显示
    },
    {
        path:'/playPage',
        element: <PlayPage />,
    },
    {
        path: '/discover',
        element: <Discover />,
        children:[
            {
                path: '/discover',
                element: <Navigate to='/discover/recommend' />,
            },
            {
                path: '/discover/recommend',
                element: <Recommend />,
            }, 
            {
                path: '/discover/ranking',
                element: <Ranking />,
            },
            {
                path: '/discover/songs',
                element: <Songs/>,
            },
            {
                path: '/discover/djradio',
                element: <Djradio/>,
            },
            {
                path: '/discover/artist',
                element: <Artist/>,
            },
            {
                path: '/discover/album',
                element: <Album/>,
            },
        ]
    },
    {
        path: '/focus',
        element: <Focus />,
    },
    {
        path: '/download',
        element: <Download />,
    },
    {
        path: '/my',
        element: <My />,
    },
    {
        path:'/recommendSong',
        element: <RecommendSong />,
    },
    {
        path:'/shop',
        element: <Shop />,
    },
    {
        path:'/singer',
        element: <Singer />,
    }
]
export default routes;