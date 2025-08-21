import React, { useEffect, useState, memo } from "react";
import { useNavigate } from "react-router-dom";
import type { FC, ReactNode } from "react";
import "./index.less";
import { Carousel } from "antd";


import {
  getRecommendimgList,
  getHotRecommendList,
  getNewAlbumList,
  getNewMusicList,
} from "@/servive/recommendApi";

interface IProps {
  children?: ReactNode;
}


const Recommend: FC<IProps> = (props) => {
  const navigate = useNavigate();

  // 用状态管理图片和targetId
  const [swiperData, setSwiperData] = useState<string[]>([]);
  const [typeTitles, setTypeTitle ] = useState<String[]>([]);
  //设置索引根据索引拿到swiper的第几个img 进行父盒子的背景图设置
  const [currentIndex, setCurrentIndex] = useState(0);

  //请求推荐列表轮播图数据
  const getRecommendListFn = () => {
    getRecommendimgList().then((res) => {
      console.log(res.data.banners, "推荐列表轮播图数据37");
      const banners = res.data.banners;
      const images = banners.map((item) => item.imageUrl);
      const typeTitle = banners.map((item) => item.typeTitle);
      setSwiperData(images);
      setTypeTitle(typeTitle);
    });
  };

  const [hotreimg, setHotreimg] = useState<string[]>([]);
  const [hotreTargetId, setHotreTargetId] = useState<number[]>([]);
  const [hotname, setHotname] = useState<string[]>([]);
  const [playCount, setPlayCount] = useState<number[]>([]);
  //请求热门推荐歌单数据
  const getHotRecommendListFn = () => {
    getHotRecommendList().then((res) => {
      console.log(res.data.result, "热门推荐歌单数据53");
      const hotreimg = res.data.result.map((item) => item.picUrl);
      const hotname = res.data.result.map((item) => item.name);
      const hotreTargetId = res.data.result.map((item) => item.id);
      const playCount = res.data.result.map((item) => item.playCount);
      setHotreimg(hotreimg);
      setHotname(hotname);
      setHotreTargetId(hotreTargetId);
      setPlayCount(playCount);
    });
  };

  const [newAlbumimg, setNewAlbumimg] = useState<string[]>([]);
  const [newAlbumname, setNewAlbumname] = useState<string[]>([]);
  const [newAlbumartistname, setNewAlbumartist] = useState<string[]>([]);
  //请求新碟上架数据
  const getNewAlbumListFn = () => {
    getNewAlbumList().then((res) => {
      console.log(res.data, "新碟上架数据72");
      const newAlbums = res.data.albums;
      const newAlbumimg = newAlbums.map((item) => item.blurPicUrl);
      const newAlbumname = newAlbums.map((item) => item.name);
      const newAlbumartistname = newAlbums.map((item) => item.artist.name);
      setNewAlbumimg(newAlbumimg);
      setNewAlbumname(newAlbumname);
      setNewAlbumartist(newAlbumartistname);
    });
  };

  const [newsongsname, setNewsongsname] = useState<string[]>([]);
  const [biaosheng, setbiaosheng] = useState<string[]>([]);
  const [yuanchuang, setyuanchuang] = useState<string[]>([]);
  //请求新歌推荐数据
  const getNewMusicListFn = () => {
    getNewMusicList().then((res) => {
      console.log(res.data, "新歌推荐数据86");
      const newsongs = res.data.result;
      const newsongsname = newsongs.slice(0,10 ).map((item) => item.name);
      const biaosheng = newsongs.slice(10,20 ).map((item) => item.name);
      const yuanchuang = newsongs.slice(20,30 ).map((item) => item.name);
      setNewsongsname(newsongsname);
      setbiaosheng(biaosheng);  
      setyuanchuang(yuanchuang);
    });
  };


  useEffect(() => {
    getRecommendListFn();
    getHotRecommendListFn();
    getNewAlbumListFn();
    getNewMusicListFn();
    // getbillsongsListFn();
  }, []);

  // 轮播图切换回调
  const onCarouselChange = (current: number) => {
    setCurrentIndex(current);
  };

  // 点击元素跳转歌单详情页
  const handleClickItem = (name: string) => {
    // navigate(`/Playpage?name=${encodeURIComponent(name)}`);
    navigate('/Playpage',{state:{name}});
  }

  return (
    <div className="recommendBox">
      <div
        className="blurbox"
        style={{
          backgroundImage: `url(${swiperData[currentIndex] || ""})`,
          backgroundSize: "cover",
          filter: "blur(50px)",
          backgroundPosition: "center",
          transition: "background-image 0.5s ease-in-out",
        }}
      ></div>
      <div className="recommendSwiperbox">
        <Carousel
          autoplay={{ dotDuration: true }}
          autoplaySpeed={4000}
          afterChange={onCarouselChange}
        >
          {swiperData.map((item, index) => {
            return (
              <div className="contentStyle" key={index}>
                <div className="swiperBox">
                  <a href="/#" onClick= {(e)=> {e.preventDefault(); handleClickItem(String(typeTitles[index]))}} data-name={typeTitles[index]}>
                    <img
                      key={index}
                      src={item}
                      alt="mode"
                      className="recommendSwiperimg"
                    />
                  </a>
                </div>
              </div>
            );
          })}
        </Carousel>
        {/* 推荐歌单 */}
        <div className="recommendSongspage">
          {/* 热门推荐歌单 */}
          <div className="HotRecommendBox">
            {/* 热门推荐歌单标题 */}
            <div className="HotRecommendTitle">
              <div className="HotRecomTitleftBox">
                <div className="circle"></div>
                <h3 className="Hoth3">热门推荐</h3>
                <div className="HottitleLeft">
                  <a href="/#" onClick= {(e)=> {e.preventDefault(); handleClickItem("华语")}}>华语</a>
                  <span className="line">|</span>
                  <a href="/#" onClick= {(e)=> {e.preventDefault(); handleClickItem("流行")}}>流行</a>
                  <span className="line">|</span>
                  <a href="/#" onClick= {(e)=> {e.preventDefault(); handleClickItem("摇滚")}}>摇滚</a>
                  <span className="line">|</span>
                  <a href="/#" onClick= {(e)=> {e.preventDefault(); handleClickItem("民谣")}}>民谣</a>
                  <span className="line">|</span>
                  <a href="/#" onClick= {(e)=> {e.preventDefault(); handleClickItem("电子")}}>电子</a>
                </div>
              </div>
              <div className="HottitleRight">
                <a href="#/discover/playlist/">更多</a>
                <span className="iconfont icon-right"></span>
              </div>
            </div>
            {/* 热门推荐歌单内容 */}
            <div className="HotRecommendContent">
              {/* 热门推荐歌单内容列表 */}
              <ul className="HotRecommendContentList">
                {hotreimg.map((item, index) => {
                  return (
                    <li className="HotRecommendContentItem" key={index}>
                      <div className="HotRecContimgBox">
                        <img
                          className="HotRecContimgBoximg"
                          src={item}
                          key={index}
                          alt={hotname[index]}
                        ></img>
                        <a
                          href='/#'
                          title={hotname[index]}
                          className="Hota"
                          onClick= {(e)=> {e.preventDefault(); handleClickItem(String(hotname[index]))}}
                        ></a>
                      </div>
                      <p className="Hotdec">{hotname[index]}</p>
                      <div className="HotCoverbox">
                        <div className="HotCoverleft">
                          <span className="iconfont">🎧</span>
                          <span className="HotPlayCount">
                            {" "}
                            {Math.floor(
                              playCount[index] /
                                Math.pow(
                                  10,
                                  Math.max(
                                    0,
                                    String(playCount[index]).length - 4
                                  )
                                )
                            )}
                            万
                          </span>
                        </div>
                        <div className="HotRecomstartbtn">▶️</div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          {/* 新碟上架 */}
          <div className="newAlbumBox">
            {/* 新碟上架标题 */}
            <div className="newAlbumTitle">
              <div className="newAlbumTitleLeft">
                <div className="circle"></div>
                <h3 className="newAlbumH3 Hoth3">新碟上架</h3>
              </div>
              <div className="newAlbumTitleRight">
                <a href="#/discover/album/">更多</a>
                <span className="iconfont icon-right"></span>
              </div>
            </div>
            {/* 新碟上架内容 */}
            <div className="newAlbumContent">
              <ul className="newAlbumContentListbox">
                {newAlbumimg.map((item, index) => {
                  return (
                    <li className="newAlbumContentItem" key={index} onClick= {()=> handleClickItem(String(newAlbumartistname[index]))}>
                      <div className="newAlbumContentItemBox">
                        <img
                          src={item}
                          alt=""
                          className="nweAlbumimg"
                          key={index}
                        />
                        <span className="spriteIcon"> </span>
                      </div>
                      <div className="newAlbumdecbox">
                        <p className="newAblumsongsname">
                          {newAlbumname[index]}
                        </p>
                        <p className="newAblumsingersname">
                          {newAlbumartistname[index]}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          {/* 榜单 */}
          <div className="billBox">
            {/* 榜单标题 */}
            <div className="billTitle">
              <div className="billTitleLeft">
                <div className="circle"></div>
                <h3 className="billH3 Hoth3">榜单</h3>
              </div>
              <div className="billTitleRight">
                <a href="#/discover/toplist/">更多</a>
                <span className="iconfont icon-right"></span>
              </div>
            </div>
            {/* 榜单内容 */}
            <div className="billContent">
              <div className="billContentItem">
                <div className="billimgtop">
                  <img
                    src="https://p3.music.126.net/5guhqPBTcIrrhLBotgaT6w==/109951170048511751.jpg?param=100y100://p4.music.126.net/rIi7Qzy2i2Y_1QD7cd0MYA==/109951170048506929.jpg?param=100y100"
                    alt=""
                    className="billimg"
                  />
                </div>
                <ul className="billsongslistbox">
                  {newsongsname.map((item, index) => {
                    return (
                      <li
                        className="billsongsItems"
                        data-name={item}
                        key={index}
                        onClick= {()=> handleClickItem(item)}
                      >
                        <div className="textwrapper">{item}</div>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="billContentItem">
                <div className="billimgtop">
                  <img
                    src="	https://p4.music.126.net/rIi7Qzy2i2Y_1QD7cd0MYA==/109951170048506929.jpg?param=100y100"
                    alt=""
                    className="billimg"
                  />
                </div>
                <ul className="billsongslistbox">
                  {biaosheng.map((item, index) => {
                    return (
                      <li
                        className="billsongsItems"
                        data-name={item}
                        key={index}
                        onClick= {()=> handleClickItem(item)}
                      >
                        <div className="textwrapper">{item}</div>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="billContentItem">
                <div className="billimgtop">
                  <img
                    src="https://p3.music.126.net/BaP9nrocNTL3gGThysv4eQ==/109951170091896587.jpg?param=100y100"
                    alt=""
                    className="billimg"
                  />
                </div>
                <ul className="billsongslistbox">
                  {yuanchuang.map((item, index) => {
                    return (
                      <li
                        className="billsongsItems"
                        data-name={item}
                        key={index}
                        onClick= {()=> handleClickItem(item)}
                      >
                        <div className="textwrapper">{item}</div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default memo(Recommend);
