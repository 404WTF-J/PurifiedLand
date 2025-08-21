import React, { useState, useEffect, useRef } from 'react';
import { getSongDetail } from "@/servive/PlayApi/index";
import { message } from 'ant-design-vue';
import './playContarol.less';

const AudioPlayer = ({ AllSongList, initialIndex = 0,onTimeUpdate, onSongChange, onPlayStateChange }) => {
  // 引用audio实例
  const audioRef = useRef(null);
  // 播放状态
  const [isPlaying, setIsPlaying] = useState(false);
  // 当前播放时间
  const [currentTime, setCurrentTime] = useState(0);
  // 音频总时长
  const [duration, setDuration] = useState(0);
  // 音量控制
  const [volume, setVolume] = useState(0.7);
  // 当前播放索引
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  // 循环模式: 'none' | 'one' | 'all'
  const [loopMode, setLoopMode] = useState('none');
  // 当前歌曲url
  const [currentAudioUrl, setCurrentAudioUrl] = useState('');
  // 下一首歌曲url
  const [nextAudioUrl, setNextAudioUrl] = useState('');

  // 获取歌曲url
  const getSongDetailUrl = async (id) => {
    console.log(id,'当前id');
    try {
      console.log('正在获取歌曲URL，ID:', id);
      const res = await getSongDetail([id]);
      console.log('获取到歌曲URLplayContarol',res);
      if (res && res.data && res.data.url) {
        const songUrl = res.data.url;
        console.log('获取到歌曲url', songUrl);
        return songUrl;
        }
        return null;
      } catch (error) {
        message.error('获取歌曲url失败');
        console.log('获取歌曲url失败');
      return null;
    }
  }; 



  // 初始化音频
  // useEffect(() => {
  //   console.log(AllSongList,'AllSongList所有歌曲');
  //   const ids = AllSongList.map(item => item.id);
  //   console.log(ids,'ids所有歌曲idmap');
    
  //   getSongDetailUrl(ids);
  //   console.log('22Audio src:',audioList,'audioList');
  //   // console.log(audioList,'24');
  //   // console.log(duration,'duration');
  //   if (!audioList || audioList.length === 0) return;
    
  //   audioRef.current = new Audio(audioList);
  //   // 音频加载完成时获取总时长
  //   const handleLoadedMetadata = () => {
  //     setDuration(audioRef.current.duration);
  //   };
    
  //   // 更新当前播放时间
  //   const handleTimeUpdate = () => {
  //     setCurrentTime(audioRef.current.currentTime);
  //     onTimeUpdate(audioRef.current.currentTime)
  //   };
    
  //   // 音频结束时处理逻辑
  //   const handleEnded = () => {
  //     if (loopMode === 'one') {
  //       audioRef.current.currentTime = 0;
  //       audioRef.current.play();
  //     } else {
  //       handleNext();
  //     }
  //   };

  //   // 添加事件监听
  //   audioRef.current.addEventListener('loadedmetadata', handleLoadedMetadata);
  //   audioRef.current.addEventListener('timeupdate', handleTimeUpdate);
  //   audioRef.current.addEventListener('ended', handleEnded);

  //   // 清理函数
  //   return () => {
  //     if (audioRef.current) {
  //       audioRef.current.removeEventListener('loadedmetadata', handleLoadedMetadata);
  //       audioRef.current.removeEventListener('timeupdate', handleTimeUpdate);
  //       audioRef.current.removeEventListener('ended', handleEnded);
  //       audioRef.current.pause();
  //       audioRef.current = null;
  //     }
  //   };
  // }, [currentIndex, audioList, loopMode]);


    //初始化当前歌曲URL和欲加载下一首
    useEffect(() => {
      const initCurrentSong = async () => {
        if (!AllSongList || AllSongList.length === 0 || currentIndex < 0 || currentIndex >= AllSongList.length) return;
        
        const currentSong = AllSongList[currentIndex];
        const url = await getSongDetailUrl(currentSong.id);
        if (url) {
          setCurrentAudioUrl(url);
        }
        
        // 预加载下一首歌曲
        const nextIndex = (currentIndex + 1) % AllSongList.length;
        const nextSong = AllSongList[nextIndex];
        const nextUrl = await getSongDetailUrl(nextSong.id);
        setNextAudioUrl(nextUrl);
      };
      
      initCurrentSong();
    }, [currentIndex, AllSongList]);


    // 当URL加载完成后，初始化音频
    useEffect(() => {
      if (!currentAudioUrl) return;
      
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
      
      audioRef.current = new Audio(currentAudioUrl);
      
      // 音频加载完成时获取总时长
      const handleLoadedMetadata = () => {
        setDuration(audioRef.current.duration);
      };
      
      // 更新当前播放时间
      const handleTimeUpdate = () => {
        setCurrentTime(audioRef.current.currentTime);
        onTimeUpdate(audioRef.current.currentTime);
      };
      
      // 音频结束时处理逻辑
      const handleEnded = () => {
        if (loopMode === 'one') {
          audioRef.current.currentTime = 0;
          audioRef.current.play();
        } else {
          handleNext();
        }
      };
      
      // 添加事件监听
      audioRef.current.addEventListener('loadedmetadata', handleLoadedMetadata);
      audioRef.current.addEventListener('timeupdate', handleTimeUpdate);
      audioRef.current.addEventListener('ended', handleEnded);
      
      // 如果之前是播放状态，自动播放
      if (isPlaying) {
        audioRef.current.play().catch(error => {
          console.error('播放失败:', error);
          message.error('播放失败，请稍后重试');
        });
      }
      
      // 清理函数
      return () => {
        if (audioRef.current) {
          audioRef.current.removeEventListener('loadedmetadata', handleLoadedMetadata);
          audioRef.current.removeEventListener('timeupdate', handleTimeUpdate);
          audioRef.current.removeEventListener('ended', handleEnded);
          audioRef.current.pause();
          audioRef.current.src = '';
          audioRef.current = null;
        }
      };
    }, [currentAudioUrl, isPlaying, loopMode]);

    // 添加 useEffect 监听 initialIndex 变化
    useEffect(() => {
      setCurrentIndex(initialIndex);
    }, [initialIndex]);

    // 添加useEffect监听initialIndex变化
    useEffect(() => {
      // 只有当initialIndex确实变化且不等于当前索引时，才切换歌曲
      if (initialIndex !== currentIndex && initialIndex >= 0 && initialIndex < AllSongList.length) {
        changeTrack(initialIndex);
      }
    }, [initialIndex]);

  // 播放/暂停控制
  const togglePlayPause = () => {
    console.log('67audio src:', audioRef.current.src);
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(error=>{
        console.log(error,'error73')
        message.error('播放失败，请稍后重试');
      });;
    }
    const neePlayingState = !isPlaying;
    setIsPlaying(!isPlaying);
    // 通知父组件播放状态变化
    if (onPlayStateChange) {
      onPlayStateChange(neePlayingState);
    }
  };

  // 修改上一首和下一首函数
  const handlePrevious = () => {
    if (!AllSongList || AllSongList.length === 0) return;
    const newIndex = (currentIndex - 1 + AllSongList.length) % AllSongList.length;
    changeTrack(newIndex);
  };

  // 下一首
  const handleNext = () => {
    if (!AllSongList || AllSongList.length === 0) return;
    if (loopMode === 'all' && currentIndex === AllSongList.length - 1) {
      changeTrack(0);
    } else {
      const newIndex = (currentIndex + 1) % AllSongList.length;
      changeTrack(newIndex);
    }
  };

  // 修改切换歌曲函数，使用懒加载
  const changeTrack = (newIndex) => {
    if (!AllSongList || newIndex < 0 || newIndex >= AllSongList.length) return;
    setCurrentIndex(newIndex);
    setCurrentTime(0);
    setIsPlaying(true); // 自动开始播放新歌曲
    // 通知父组件歌曲变化
    if (onSongChange) {
      onSongChange(newIndex);
    }
  };

  // 上一首
  // const handlePrevious = () => {
  //   if (!audioList || audioList.length === 0) return;
    
  //   const newIndex = (currentIndex - 1 + audioList.length) % audioList.length;
  //   changeTrack(newIndex);
  // };

  // 下一首
  // const handleNext = () => {
  //   if (!audioList || audioList.length === 0) return;
    
  //   if (loopMode === 'all' && currentIndex === audioList.length - 1) {
  //     changeTrack(0);
  //   } else {
  //     const newIndex = (currentIndex + 1) % audioList.length;
  //     changeTrack(newIndex);
  //   }
  // };

  // 切换歌曲
  // const changeTrack = (newIndex) => {
  //   if (!audioList || newIndex < 0 || newIndex >= audioList.length) return;
    
  //   if (audioRef.current) {
  //     audioRef.current.pause();
  //   }
    
  //   setCurrentIndex(newIndex);
  //   setCurrentTime(0);
    
  //   // 如果之前是播放状态，自动播放新歌曲
  //   if (isPlaying) {
  //     setTimeout(() => {
  //       if (audioRef.current) {
  //         audioRef.current.play();
  //       }
  //     }, 0);
  //   }
  // };

  // 切换循环模式
  const toggleLoopMode = () => {
    const modes = ['none', 'one', 'all'];
    const currentModeIndex = modes.indexOf(loopMode);
    const nextMode = modes[(currentModeIndex + 1) % modes.length];
    setLoopMode(nextMode);
    
    if (audioRef.current) {
      audioRef.current.loop = nextMode === 'one';
    }
  };

  // 进度条控制
  const handleSeek = (e) => {
    if (!audioRef.current) return;
    const newTime = e.target.value;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // 音量控制
  const handleVolumeChange = (e) => {
    if (!audioRef.current) return;
    const newVolume = e.target.value;
    audioRef.current.volume = newVolume;
    setVolume(newVolume);
  };

  // 格式化时间显示 (秒 -> 分:秒)
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="audio-player">
      {/* 上一首按钮 */}
      <button onClick={handlePrevious} className="control-button" title="上一首">
        ⏮
      </button>
      
      {/* 播放/暂停按钮 */}
      <button onClick={togglePlayPause} className="play-button" title={isPlaying ? '暂停' : '播放'}>
        {isPlaying ? '❚❚' : '▶'}
      </button>
      
      {/* 下一首按钮 */}
      <button onClick={handleNext} className="control-button" title="下一首">
        ⏭
      </button>
      
      {/* 循环模式按钮 */}
      <button 
        onClick={toggleLoopMode} 
        className="control-button" 
        title={`循环模式: ${loopMode === 'none' ? '关闭' : loopMode === 'one' ? '单曲循环' : '列表循环'}`}
      >
        {loopMode === 'none' ? '🔁' : loopMode === 'one' ? '🔂' : '🔁'}
      </button>
      
      {/* 进度条 */}
      <div className="progress-container">
        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className="progress-bar"
        />
        <div className="time-display">
          <span>{formatTime(currentTime)}</span>
          <span>/</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
      
      {/* 音量控制 */}
      <div className="volume-control">
        <span>🔊</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={handleVolumeChange}
          className="volume-bar"
        />
      </div>
      
      {/* 当前播放信息 */}
      <div className="track-info">
        {AllSongList && AllSongList.length > 0 && `正在播放: ${currentIndex + 1}/${AllSongList.length}`}
      </div>
    </div>
  );
};

export default AudioPlayer;