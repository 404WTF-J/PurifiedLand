import { api2 } from '@/utils/request'

interface Item {
    lyric_id: number;
    pic_id: number;
    // 其他字段...
  }

// 获取歌曲列表详情
export const getSongDetailList = (name: string,page?: number) =>{
    const parmas = page?`&pages=${page}`:'';
    return api2.get<Item>(`?types=search&name=${name}&source=netease&count=20&${parmas}`);
}
// 获取歌曲详情
export const getSongDetail = (id: string | number) => api2.get(`?types=url&source=netease&id=${id}`)
// 获取歌曲歌词
export const getSongLyric = (id: string | number) => api2.get(`?types=lyric&source=netease&id=${id}`)
// 获取歌曲封面
export const getSongCover = (id: string | number) => api2.get(`?types=pic&source=netease&id=${id}`)
