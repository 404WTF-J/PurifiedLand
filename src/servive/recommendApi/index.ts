import {api1, api2} from '@/utils/request'

// 获取推荐歌单图片
export const getRecommendimgList = () => api1.get('/banner?type=0');

// 获取热门推荐歌单数据
export const getHotRecommendList = () => api1.get('/personalized?limit=10');

//获取新碟上架数据
export const getNewAlbumList = () => api1.get('/album/newest');

// 获取推荐新音乐数据
export const getNewMusicList = () => api1.get('/personalized/newsong?limit=30');

// 获取榜单数据
export const getbillsongsList = () => api1.get('/toplist');