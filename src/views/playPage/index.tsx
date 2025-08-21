import React, { memo, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import type { FC, ReactNode } from "react";
import {
  getSongDetailList,
  getSongDetail,
  getSongLyric,
  getSongCover,
} from "@/servive/PlayApi/index";
import PlayContorl from "@/components/playCom/playContarol";

import "./index.less";
interface IProps {
  children?: ReactNode;
}

const PlayPage: FC<IProps> = (props) => {
  const location = useLocation();
  /*
  显示在url上的歌曲名
  const params = new URLSearchParams(location.search);
  const name = params.get("name");
  url ： eg： http://localhost:3000/#/Playpage?name=周杰伦
  */
  const { name } = location.state || {};
  //此方式不会讲参数显示在url上是从获取url上的歌曲名

  const [getData, setGetData] = useState<any>([]);
  const [pageNum, setPageNum] = useState(1); //分页
  const [hasMore, setHasMore] = useState(true);
  //存放所有歌曲url
  const [AllsongUrl, setAllSongUrl] = useState<any>([]); //歌曲详情
  //获取歌曲列表
  const getSearchDatafn = (name: string, pageNum: number) => {
    // console.log(name, pageNum, "name  pageNum");
    if (name) {
      getSongDetailList(name, pageNum)
        .then((res) => {
          const data = res.data;
          console.log(data, "data");
          setAllSongUrl(data)
          console.log('全部歌曲',AllsongUrl)
          if (Array.isArray(data)) {
            if (data.length === 0) {
              setHasMore(false);
            } else {
              setGetData((prev) => [...prev, ...data]);
              console.log("累计的全部歌曲列表",getData);
              setHasMore(true);
            }
          }
          setPageNum(pageNum);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      console.log("没有name");
    }
  };  

  //addPagenum点击加载更多传入新的pageNum
  const addPagenum = () => {
    if (hasMore) {
      getSearchDatafn(name, pageNum + 1);
    }
  };

  const [songUrl, setSongUrl] = useState<any>([]);
  const [songLyrics, setSongLyrics] = useState<any>([]);
  const [songPics, setPics] = useState<any>([]);
  // 当前播放歌曲的状态
  const [currentSongIndex, setCurrentSongIndex] = useState<number>(-1); // -1表示没有正在播放的歌曲
  const [currentSong, setCurrentSong] = useState<any>(null); // 当前播放的歌曲详情
  // 播放状态
  const [isPlayingState, setIsPlayingState] = useState(false);
  //点击歌曲获取歌曲详情
  interface LyricLine {
    time: number;
    text: string;
  }

  const detailSongFn = async (
    id: number | string,
    lyricId: number | string,
    picId: number | string,
    index: number //歌曲索引
  ) => {
    try {
      // 重置歌词和封面状态
      setLyrics([]);
      setCurrentTime(0);
      setCurrentLyricIndex(0);
      
      // 设置当前播放歌曲和索引
      setCurrentSong(getData.find((item: any) => item.id === id));
      setCurrentSongIndex(index);

      const [songUrl, songLyrics, songPics] = await Promise.all([
        getSongDetail(id),
        getSongLyric(lyricId),
        getSongCover(picId),
      ]);

      setSongUrl(songUrl.data);
      setPics(songPics.data);
      console.log("父组件歌曲详情", songUrl);

      // 安全处理歌词数据
      if (songLyrics?.data?.lyric) {
        setSongLyrics(songLyrics.data);
        const lsc = parseLyric(songLyrics.data.lyric);
        console.log("父组件中解析后的歌词", lsc);
        setLyrics(lsc);
        // 使用解析后的歌词...
      } else {
        console.warn("No lyrics available");
        setSongLyrics({ lyric: "" }); // 设置默认值
      }
      // 设置当前播放歌曲和索引
      setCurrentSong(getData.find((item: any) => item.id === id));
      setCurrentSongIndex(index);
    } catch (err) {
      console.error("Error fetching song details:", err);
      // 设置默认值或显示错误信息
      setSongLyrics({ lyric: "" });
    }
  };

  // 解析歌词函数（独立纯函数，不依赖外部result变量）
  function parseLyric(lyricText: string): LyricLine[] {
    if (!lyricText) return [];

    const result: LyricLine[] = [];
    const lines = lyricText.split("\n");

    for (const line of lines) {
      const parts = line.split("]");
      if (parts.length < 2 || !parts[0]) continue; // 跳过无效行

      const timeStr = parts[0].substring(1); // 去掉开头的'['
      const text = parts[1] || ""; // 处理无歌词内容的情况

      result.push({
        time: parseTime(timeStr),
        text: text.trim(), // 去除前后空格
      });
    }
    return result;
  }

  // 时间解析函数（增强健壮性）
  function parseTime(timeStr: string): number {
    if (!timeStr) return 0;
    const [minutes, seconds] = timeStr.split(":").map(Number);
    return minutes * 60 + (isNaN(seconds) ? 0 : seconds);
  }

  console.assert(parseTime("01:30") === 90, "时间解析应正确");
  console.assert(
    parseLyric("[00:00.00]歌词内容").length === 1,
    "应解析出1行歌词"
  );

  //歌词滚动处理
  // 当前歌曲url
  const [lyrics, setLyrics] = useState<LyricLine[]>([]); // 解析后的歌词数组
  const [currentTime, setCurrentTime] = useState<number>(0); // 当前播放时间
  const [currentLyricIndex, setCurrentLyricIndex] = useState<number>(0); // 当前歌词索引

  if (songLyrics?.data?.lyric) {
    setCurrentTime(0);
    setCurrentLyricIndex(0);
  }
  
  const containerRef = useRef<HTMLDivElement>(null);

  // 每个 li 的固定高度（单位 px），需和 CSS lineHeight 保持一致
  const liHeight = 40;

  useEffect(() => {
    if (containerRef.current) {
      // 计算滚动距离，使当前高亮歌词滚动到容器中间
      // 容器高度的一半 - liHeight的一半 = 高亮歌词应该滚动到的位置
      const containerHeight = containerRef.current.clientHeight;
      const scrollTop = liHeight * currentLyricIndex - containerHeight / 2 + liHeight / 2;

      // 保证 scrollTop 不小于 0
      containerRef.current.scrollTo({
        top: scrollTop > 0 ? scrollTop : 0,
        behavior: "smooth", // 平滑滚动

      });
    }
  }, [currentLyricIndex]);
  

  useEffect(() => {
    if (lyrics.length === 0) return;

    let index = lyrics.length - 1;
    for (let i = 0; i < lyrics.length; i++) {
      if (currentTime < lyrics[i].time) {
        index = i - 1;
        break;
      }
    }
    if (index < 0) index = 0;
    setCurrentLyricIndex(index);
  }, [currentTime, lyrics]);

  useEffect(() => {
    getSearchDatafn(name, 1);
  }, [name]);

  if (getData === null)
    return (
      <div className="loadingbox">
        <div className="loading">加载中...</div>
      </div>
    );

  return (
    <div className="cover-img">
      <div className="Play-header">
        <h1>
          音乐让人沉醉，旋律奏出动人心弦、音乐让人共鸣，歌声唱出世间百态、音乐让人放空，节奏打出心灵鼓点。
        </h1>
      </div>
      <div className="Play-container">
        <div className="Play-container-songslist">
          <div className="showlistbox">
            <div className="list-head">
              <span className="music-album">专辑</span>
              <span className="music-singer">歌手</span>
              <span className="music-song">歌曲</span>
            </div>
            {getData.map((item: any, index: number) => {
              return (
                <div className="list-item" key={index} data-name={item.id}>
                  <span
                    className="list-num leftdistence"
                    data-pic={item.pic_id}
                  >
                    {index + 1}
                  </span>
                  <span className="list-album">{item.album}</span>
                  <span
                    className="list-singer leftdistence"
                    data-lysic={item.lysic_id}
                    onClick={() =>
                      detailSongFn(item.id, item.lyric_id, item.pic_id, index)
                    }
                  >
                    {item.name}
                  </span>
                  <span
                    className="list-song leftdistence"
                    data-name={item.artist[0]}
                    onClick={() => getSearchDatafn(item.artist[0], 1)}
                  >
                    {item.artist[0]}
                  </span>
                  <div className="bofang-menu">
                    <span
                      className="list-icon icon-play"
                      data-function="play"
                      title="点击播放"
                    ></span>
                    <span
                      className="list-icon icon-download"
                      data-function="download"
                      title="点击下载"
                    ></span>
                  </div>
                </div>
              );
            })}
            {hasMore ? (
              <div className="morebtn" onClick={addPagenum}>
                点击加载更多...
              </div>
            ) : (
              <div className="morebtn nomore">暂无数据...</div>
            )}
          </div>
          <div className="Play-container-lyrics">
            <div className="Cover">
              <div className="showsongimg">
                <img
                  src={
                    songPics.url
                      ? songPics.url
                      : "https://music.gdstudio.xyz/images/player_cover.png"
                  }
                  alt=""
                  className="lyricsimg"
                />
              </div>
              <div className="coversvg"></div>
            </div>
            <div className="lyricsbox"  ref={containerRef}>
              <ul className="lyrics" >
                {lyrics.map((item: any, index: number) => {
                  return (
                    <li
                      key={index}
                      style={{
                        height: `${liHeight}px`,
                        lineHeight: `${liHeight}px`,
                        fontSize: "16px",
                        color: index === currentLyricIndex ? "#c2c3c3" : "black",
                        textAlign: "center",
                        userSelect: "none", 
                        wordBreak: "keep-all",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",         
                      }}
                    >
                      {item.text}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <PlayContorl
        AllSongList={getData}
        initialIndex={currentSongIndex} 
        onTimeUpdate={(time: number) => setCurrentTime(time)}
        onSongChange={(index: number) => {
          // 当子组件切换歌曲时，更新当前歌曲信息
          if (index >= 0 && index < getData.length) {
            const song = getData[index];
            detailSongFn(song.id, song.lyric_id, song.pic_id, index);
          }
        }}
        onPlayStateChange={(isPlaying: boolean) => {
          // 同步播放状态到父组件
          setIsPlayingState(isPlaying);
        }}
      />
    </div>
  );
};
export default memo(PlayPage);
