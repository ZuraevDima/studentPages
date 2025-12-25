import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreateLessonMain.css';

export default function CreateLessonMain() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [duration, setDuration] = useState(0);
  const [videoFile, setVideoFile] = useState(null);
  const [imageFiles, setImageFiles] = useState([]);
  const [videoDuration, setVideoDuration] = useState(0);
  const [videoError, setVideoError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (videoDuration > 0) {
      setDuration(Math.ceil(videoDuration / 60));
    } else {
      const wordCount = content.trim().split(/\s+/).length;
      setDuration(Math.max(1, Math.ceil(wordCount / 200)));
    }
  }, [videoDuration, content]);

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setVideoError('Пожалуйста, загрузите видео файл');
      return;
    }

    setVideoError('');
    setVideoFile(file);
    
    const video = document.createElement('video');
    const videoURL = URL.createObjectURL(file);
    video.src = videoURL;

    video.onloadedmetadata = () => {
      setVideoDuration(video.duration);
      URL.revokeObjectURL(videoURL);
    };

    video.onerror = () => {
      setVideoError('Не удалось загрузить видео');
      setVideoFile(null);
    };
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files).slice(0, 5);
    setImageFiles(files);
  };

  const removeImage = (index) => {
    setImageFiles(imageFiles.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (videoError) return;

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('duration', duration);
    if (videoFile) formData.append('video', videoFile);
    imageFiles.forEach((file, i) => {
      formData.append(`images_${i}`, file);
    });

    console.log({
      title,
      content,
      duration,
      videoFile,
      imageFiles
    });

    navigate('/lessons');
  };

  return (
    <div className="create-lesson-container">
      <h1 className="create-lesson-title">Создание нового урока</h1>
      
      <form onSubmit={handleSubmit} className="lesson-form">
        <div className="form-group">
          <label>Название урока*</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Видео урока</label>
          <input
            type="file"
            accept="video/*"
            onChange={handleVideoUpload}
          />
          {videoError && <div className="error-message">{videoError}</div>}
          {videoFile && (
            <div className="video-preview">
              <video 
                src={URL.createObjectURL(videoFile)} 
                controls 
                style={{ maxWidth: '100%' }} 
              />
              <p>Длительность: {Math.ceil(videoDuration)} сек.</p>
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Изображения (максимум 5)</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
          />
          <div className="image-previews">
            {imageFiles.map((file, index) => (
              <div key={index} className="image-preview">
                <img 
                  src={URL.createObjectURL(file)} 
                  alt={`Preview ${index}`}
                />
                <button 
                  type="button" 
                  onClick={() => removeImage(index)}
                  className="remove-image"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Содержание урока*</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="8"
            required
          />
        </div>

        <div className="form-group">
          <label>Длительность урока</label>
          <input
            type="number"
            value={duration}
            readOnly
          />
          <span className="duration-hint">
            {videoFile 
              ? 'Рассчитано на основе видео' 
              : 'Рассчитано на основе текста (200 слов/мин)'}
          </span>
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/manageLessons')}>
            Отмена
          </button>
          <button type="submit">Сохранить урок</button>
        </div>
      </form>
    </div>
  );
}