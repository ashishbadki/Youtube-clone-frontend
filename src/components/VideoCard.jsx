import React from "react";
import "./VideoCard.css";

function VideoCard({ image, channelImage, title, channelName, views, uploadTime, duration }) {
  return (
    <div className="video-card">
      <div className="thumbnail-container">
        <img src={image} alt="Video Thumbnail" className="thumbnail" />
        <span className="duration">{duration}</span>
      </div>

      <div className="video-info">
        <img src={channelImage} alt="Channel Logo" className="channel-logo" />
        <div className="text-info">
          <h3 className="video-title">{title}</h3>
          <p className="channel-name">{channelName}</p>
          <p className="video-stats">{views} • {uploadTime}</p>
        </div>
      </div>
    </div>
  );
}

export default VideoCard;
