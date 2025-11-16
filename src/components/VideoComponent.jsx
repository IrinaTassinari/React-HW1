import videoFile from '../assets/question.MP4';


function VideoComponent(){
    return(
        <video
        width="640"
        height="360"
        controls
        // poster="/thumbnail.jpg" // можно добавить превью
      >
        <source src={videoFile} type="video/mp4" />
        Ваш браузер не поддерживает тег <code>video</code>.
      </video>

    )
 
}
export default VideoComponent