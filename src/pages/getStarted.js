// src/pages/getStarted.js
import React, { useRef, useEffect, useState } from 'react';
import Header from '../components/Header';
import * as tf from '@tensorflow/tfjs';
import { HandLandmarker, FilesetResolver, DrawingUtils } from '@mediapipe/tasks-vision';
import '../styles/getStarted.css';

const LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
const STABILITY_THRESHOLD = 90; 

const GetStarted = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const animationFrameId = useRef(null);
  const streamRef = useRef(null);

  const [model, setModel] = useState(null);
  const [handLandmarker, setHandLandmarker] = useState(null);
  const [translation, setTranslation] = useState('Memuat model...');
  const [sentence, setSentence] = useState('');
  const [showLandmarks, setShowLandmarks] = useState(true);

  const stableLetterRef = useRef('');
  const stabilityCounterRef = useRef(0);

  useEffect(() => {
    const loadModels = async () => {
      try {
        const loadedModel = await tf.loadLayersModel('/model_js_final/model.json');
        setModel(loadedModel);

        const vision = await FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm");
        const landmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
            delegate: "GPU"
          },
          runningMode: "VIDEO",
          numHands: 1,
          minHandDetectionConfidence: 0.7,
        });
        setHandLandmarker(landmarker);
        setTranslation("Arahkan tangan ke kamera...");
      } catch (error) {
        console.error("Failed to load models:", error);
        setTranslation("Error loading models. Please refresh.");
      }
    };
    loadModels();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    
    if (model && handLandmarker && video) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const drawingUtils = new DrawingUtils(ctx);

      const enableWebcam = () => {
        navigator.mediaDevices.getUserMedia({ video: true })
          .then((stream) => {
            streamRef.current = stream;
            video.srcObject = stream;
            video.addEventListener('loadeddata', predictWebcam);
          });
      };

      const predictWebcam = () => {
        if (!video.srcObject || video.paused || video.ended) {
          animationFrameId.current = requestAnimationFrame(predictWebcam);
          return;
        }
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const handResults = handLandmarker.detectForVideo(video, performance.now());
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        if (handResults.landmarks && handResults.landmarks.length > 0) {
          if (showLandmarks) {
            for (const landmarks of handResults.landmarks) {
              drawingUtils.drawConnectors(landmarks, HandLandmarker.HAND_CONNECTIONS, { color: '#00FF00', lineWidth: 5 });
              drawingUtils.drawLandmarks(landmarks, { color: '#FF0000', lineWidth: 2 });
            }
          }
          tf.tidy(() => {
            const landmarks_flat = handResults.landmarks[0].flatMap(lm => [lm.x, lm.y, lm.z]);
            const inputTensor = tf.tensor2d([landmarks_flat], [1, 63]);
            const prediction = model.predict(inputTensor);
            const predictedIndex = prediction.as1D().argMax().dataSync()[0];
            const predictedLetter = LABELS[predictedIndex];
            setTranslation(predictedLetter);
            if (predictedLetter === stableLetterRef.current) {
              stabilityCounterRef.current += 1;
              if (stabilityCounterRef.current === STABILITY_THRESHOLD) {
                setSentence(prevSentence => prevSentence + predictedLetter);
                stabilityCounterRef.current = 0; 
                stableLetterRef.current = '';
              }
            } else {
              stabilityCounterRef.current = 1;
              stableLetterRef.current = predictedLetter;
            }
          });
        } else {
          setTranslation("...");
          stabilityCounterRef.current = 0;
          stableLetterRef.current = '';
        }
        animationFrameId.current = requestAnimationFrame(predictWebcam);
      };

      enableWebcam();
    }
    
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    };
  }, [model, handLandmarker, showLandmarks]);

  const toggleLandmarks = () => setShowLandmarks(prevShow => !prevShow);
  const addSpace = () => setSentence(prev => prev + ' ');
  const deleteLastChar = () => setSentence(prev => prev.slice(0, -1));

  return (
    <>
      <Header />
      <div className="get-started-page">
        <div className="content">
          <div className="webcam-container">
            <video ref={videoRef} className="webcam" autoPlay playsInline muted></video>
            <canvas ref={canvasRef} className="webcam-canvas"></canvas>
            <div className="live-translation-overlay">{translation}</div>
          </div>
          <div className="controls-container">
            <button onClick={toggleLandmarks} className="control-btn landmarks-btn">
              {showLandmarks ? '👁️ Sembunyikan Landmarks' : '👁️ Tampilkan Landmarks'}
            </button>
            <button onClick={addSpace} className="control-btn space-btn">
              Spasi
            </button>
            <button onClick={deleteLastChar} className="control-btn delete-btn">
              🗑️ Hapus
            </button>
          </div>
          <div className="translation-container">
            <div className="translation-result">{sentence || "Hasil Alih Bahasa Akan Tampil Disini..."}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GetStarted;
