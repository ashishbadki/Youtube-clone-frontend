import React from "react";
import VideoCard from "./VideoCard";
import "./VideoGrid.css";

const VIDEOS = [
  {
    title: "Learn React in 30 Minutes || React Tutorial for Beginners",
    channelName: "Code Academy",
    views: "1.2M views",
    uploadTime: "2 weeks ago",
    image: "thumbnail.avif",
    channelImage: "channelLogo.jpeg",
    duration: "12:45"
  },
  {
    title: "Master Tailwind CSS in 1 Hour || Frontend Simplified",
    channelName: "Frontend Dev",
    views: "750K views",
    uploadTime: "1 month ago",
    image: "thumbnail.avif",
    channelImage: "channelLogo.jpeg",
    duration: "8:22"
  },
  {
    title: "JavaScript Crash Course || Full Tutorial",
    channelName: "Tech Simplified",
    views: "2.3M views",
    uploadTime: "3 months ago",
    image: "thumbnail.avif",
    channelImage: "channelLogo.jpeg",
    duration: "15:09"
  },
  {
    title: "React Hooks Explained || useEffect + useState Deep Dive",
    channelName: "Code Academy",
    views: "1M views",
    uploadTime: "1 week ago",
    image: "thumbnail.avif",
    channelImage: "channelLogo.jpeg",
    duration: "9:35"
  },
  {
    title: "Tailwind Animations for Beginners",
    channelName: "Code with Ashish",
    views: "480K views",
    uploadTime: "5 days ago",
    image: "thumbnail.avif",
    channelImage: "channelLogo.jpeg",
    duration: "7:10"
  },
  {
    title: "JavaScript Crash Course || Full Tutorial",
    channelName: "Tech Simplified",
    views: "2.3M views",
    uploadTime: "3 months ago",
    image: "thumbnail.avif",
    channelImage: "channelLogo.jpeg",
    duration: "15:09"
  },
  {
    title: "JavaScript Crash Course || Full Tutorial",
    channelName: "Tech Simplified",
    views: "2.3M views",
    uploadTime: "3 months ago",
    image: "thumbnail.avif",
    channelImage: "channelLogo.jpeg",
    duration: "15:09"
  },
  {
    title: "JavaScript Crash Course || Full Tutorial",
    channelName: "Tech Simplified",
    views: "2.3M views",
    uploadTime: "3 months ago",
    image: "thumbnail.avif",
    channelImage: "channelLogo.jpeg",
    duration: "15:09"
  },
  {
    title: "JavaScript Crash Course || Full Tutorial",
    channelName: "Tech Simplified",
    views: "2.3M views",
    uploadTime: "3 months ago",
    image: "thumbnail.avif",
    channelImage: "channelLogo.jpeg",
    duration: "15:09"
  },
];

function VideoGrid() {
  return (
    <div className="video-grid">
      {VIDEOS.map((video, index) => (
        <VideoCard
          key={index}
          {...video}
        />
      ))}
    </div>
  );
}

export default VideoGrid;
